/**
 * 要求ごとに SERVER スパンを 1 本張る。
 *
 * yuniview はこのスパンを数えて要求数・失敗率・所要を出す。これが無いと、
 * 静的ファイルしか返さないこのサーバは要求が 0 件に見える。
 *
 * 経路は当たった型 (静的配信と SPA fallback は /*、他は /api/usage/visit
 * など) を残し、実際のパスや問い合わせ文字列は残さない。静的配信の `/*` は
 * 任意のパスを受けるので、実際の値を残すと誰でも好きな文字列をスパンに
 * 書き込めてしまう。本文・cookie・ヘッダもスパンには載せない。
 *
 * 他の middleware より先に登録すること。後ろに置くと、それより外側で
 * 決まった応答 (圧縮や例外からの 500) がスパンに反映されない。
 */
import { SpanKind, SpanStatusCode, trace } from "@opentelemetry/api";
import type { MiddlewareHandler } from "hono";

/**
 * 張らない経路。
 *
 * 健康確認はホストから数秒ごとに来る。数えると本物の要求数がこれに埋もれる。
 * 落ちていれば経路側とホスト側の監視に出るので、ここで張る必要が無い。
 */
const SKIP = new Set(["/health"]);

export function requestTrace(): MiddlewareHandler {
  const tracer = trace.getTracer("http");

  return async (c, next) => {
    if (SKIP.has(c.req.path)) return next();

    // 名前は経路が決まってから updateName で入れる。仮の名前に実際のパスを
    // 使うと、伏せたい値がスパンに残る。
    return tracer.startActiveSpan(
      c.req.method,
      { kind: SpanKind.SERVER },
      async (span) => {
        try {
          await next();
        } finally {
          // next() の後で読むこと。前では経路がまだ決まっておらず、この
          // middleware 自身の登録パス (/*) が返る。
          const route = c.req.routePath;
          const status = c.res.status;
          span.updateName(`${c.req.method} ${route}`);
          span.setAttributes({
            "http.request.method": c.req.method,
            "http.route": route,
            "http.response.status_code": status,
          });
          // 5xx だけ失敗にする。4xx は呼ぶ側の誤りで、こちらの異常ではない。
          if (status >= 500) span.setStatus({ code: SpanStatusCode.ERROR });
          span.end();
        }
      },
    );
  };
}
