import { beforeAll, beforeEach, describe, expect, test } from "bun:test";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { context, SpanKind, SpanStatusCode, trace } from "@opentelemetry/api";
import { AsyncLocalStorageContextManager } from "@opentelemetry/context-async-hooks";
import {
  InMemorySpanExporter,
  SimpleSpanProcessor,
  TracerProvider,
} from "@opentelemetry/sdk-trace";
import { Hono } from "hono";
import { requestTrace } from "./request-trace";

const exporter = new InMemorySpanExporter();

beforeAll(() => {
  context.setGlobalContextManager(
    new AsyncLocalStorageContextManager().enable(),
  );
  trace.setGlobalTracerProvider(
    new TracerProvider({
      spanProcessors: [new SimpleSpanProcessor({ exporter })],
    }),
  );
});

beforeEach(() => exporter.reset());

describe("要求のスパン", () => {
  // yuniview はこの SERVER スパンを要求として数える。無ければ要求 0 件に見える。
  test("SERVER スパンに方法・経路・状態が載る", async () => {
    const app = new Hono();
    app.use(requestTrace());
    app.get("/x", (c) => c.text("ok"));
    await app.request("/x");

    const spans = exporter.getFinishedSpans();
    expect(spans).toHaveLength(1);
    expect(spans[0].kind).toBe(SpanKind.SERVER);
    expect(spans[0].name).toBe("GET /x");
    expect(spans[0].attributes).toEqual({
      "http.request.method": "GET",
      "http.route": "/x",
      "http.response.status_code": 200,
    });
    expect(spans[0].status.code).toBe(SpanStatusCode.UNSET);
  });

  // 4xx は呼ぶ側の誤り。こちらの異常ではないので失敗にしない。
  test("5xx だけを失敗にする", async () => {
    const app = new Hono();
    app.use(requestTrace());
    app.get("/a", (c) => c.text("nope", 404));
    app.get("/b", () => {
      throw new Error("boom");
    });
    await app.request("/a");
    await app.request("/b");

    const [a, b] = exporter.getFinishedSpans();
    expect(a.attributes["http.response.status_code"]).toBe(404);
    expect(a.status.code).toBe(SpanStatusCode.UNSET);
    expect(b.attributes["http.response.status_code"]).toBe(500);
    expect(b.status.code).toBe(SpanStatusCode.ERROR);
  });

  // 健康確認を数えると本物の要求数が埋もれる。
  test("健康確認は張らない", async () => {
    const app = new Hono();
    app.use(requestTrace());
    app.get("/health", (c) => c.json({ status: "ok" }));
    await app.request("/health");
    expect(exporter.getFinishedSpans()).toHaveLength(0);
  });
});

// 本物のアプリで、静的ファイルも SPA fallback も数えられること。
// 経路は型で残し、実際のパスや問い合わせ文字列はスパンのどこにも残さない。
describe("createApp", () => {
  test("静的ファイルと fallback に SERVER スパンが張られる", async () => {
    const dir = mkdtempSync(join(tmpdir(), "costume-static-"));
    writeFileSync(join(dir, "index.html"), "<!doctype html>");
    writeFileSync(join(dir, "a.txt"), "a");
    process.env.STATIC_DIR = dir;
    const { createApp } = await import(`../index?static=${Date.now()}`);
    const app: Hono = createApp();

    expect((await app.request("/a.txt?token=SECRET")).status).toBe(200);
    expect((await app.request("/no-such-costume")).status).toBe(200);

    const spans = exporter.getFinishedSpans();
    expect(spans).toHaveLength(2);
    for (const span of spans) {
      expect(span.kind).toBe(SpanKind.SERVER);
      expect(span.attributes["http.request.method"]).toBe("GET");
      expect(span.attributes["http.response.status_code"]).toBe(200);
      const dumped = JSON.stringify([span.name, span.attributes]);
      expect(dumped).not.toContain("SECRET");
      expect(dumped).not.toContain("a.txt");
      expect(dumped).not.toContain("no-such-costume");
    }
    // 静的配信も SPA fallback (`*`) も、Hono 上は同じ型 `/*` になる。
    expect(spans.map((s) => s.attributes["http.route"])).toEqual(["/*", "/*"]);
  });
});
