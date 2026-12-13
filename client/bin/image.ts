import { mkdir } from "node:fs/promises";
import path from "node:path";
import sharp, { type AvailableFormatInfo } from "sharp";
import { renderCard } from "./ogp";

type ImageConverterOptions = {
  width?: number;
  height?: number;
};

class ImageConverter {
  src: string;
  dst: string;

  format: AvailableFormatInfo;
  opts: ImageConverterOptions;

  constructor(
    src: string,
    dst: string,
    format: AvailableFormatInfo,
    opts: ImageConverterOptions,
  ) {
    this.src = src;
    this.dst = dst;
    this.format = format;
    this.opts = opts;
  }

  async run() {
    await mkdir(this.dst, { recursive: true });

    const glob = new Bun.Glob("*");
    for await (const src of glob.scan(this.src)) {
      const ext = path.extname(src);
      const name = path.basename(src, ext);
      const dst = `${this.dst}/${name}.${this.format.id}`;

      await sharp(`${this.src}/${src}`)
        .toFormat(this.format)
        .resize(this.opts)
        .toFile(dst);
    }
  }
}

// 元画像 (`images/`) はリポジトリルート直下に置いておく (生成物の static/ とは別ライフサイクル)。
// このスクリプトは client ワークスペースから実行されるため、相対パスは ../images/ を指す。
const thumbConv = new ImageConverter(
  "../images/",
  "static/thumbnails/",
  sharp.format.webp,
  {
    width: 160,
    height: 320,
  },
);
const imageConv = new ImageConverter(
  "../images/",
  "static/images/",
  sharp.format.webp,
  {},
);

async function buildCards() {
  await mkdir("static/ogp", { recursive: true });
  for await (const src of new Bun.Glob("*.png").scan("../images")) {
    const name = path.basename(src, ".png");
    const card = await renderCard(`../images/${src}`);
    await card.toFile(`static/ogp/${name}.webp`);
  }
}

await Promise.all([thumbConv.run(), imageConv.run(), buildCards()]);
