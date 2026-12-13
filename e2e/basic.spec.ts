import { expect, test } from "@playwright/test";

test("トップページが開く", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/ゆにコス/);
});

test("各コスチュームのページが開く (SSG)", async ({ page }) => {
  await page.goto("/alice_in_dream_garden");
  await expect(page).toHaveTitle(/ゆにコス: /);
});

test.describe("共有カード", () => {
  test.use({ javaScriptEnabled: false });

  for (const id of ["fanyue", "alice_in_dream_garden"]) {
    test(`${id} の静的HTMLと配信画像が一致する`, async ({ page }) => {
      await page.goto(`/${id}`);
      const origin = "https://costume.yuniruyuni.net";
      const image = new URL(
        (await page
          .locator('meta[property="og:image"]')
          .getAttribute("content")) ?? "",
      );
      expect(image.origin).toBe(origin);
      expect(image.pathname).toBe(`/ogp/${id}.webp`);
      expect(image.searchParams.get("v")).toBeTruthy();
      for (const [property, value] of Object.entries({
        "og:url": `${origin}/${id}`,
        "og:image:type": "image/webp",
        "og:image:width": "1200",
        "og:image:height": "630",
      })) {
        await expect(
          page.locator(`meta[property="${property}"]`),
        ).toHaveAttribute("content", value);
      }
      await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute(
        "content",
        "summary_large_image",
      );
      await expect(page.locator('meta[name="twitter:image"]')).toHaveAttribute(
        "content",
        image.href,
      );

      // 外部URLへアクセスせず、同じパスをテストサーバーから取得する。
      const response = await page.goto(image.pathname + image.search);
      expect(response?.headers()["content-type"]).toContain("image/webp");
      await expect(page.locator("img")).toHaveJSProperty("naturalWidth", 1200);
      await expect(page.locator("img")).toHaveJSProperty("naturalHeight", 630);
    });
  }
});
