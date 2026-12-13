import sharp from "sharp";

export const cardWidth = 1200;
export const cardHeight = 630;

export async function renderCard(source: string) {
  // 四隅のリボンと上下のステッチの内側に全景を収める。
  const marginX = 168;
  const marginY = 48;
  const { data, info } = await sharp(source)
    .trim({ background: "#00000000", threshold: 0, lineArt: true })
    .resize(cardWidth - marginX * 2, cardHeight - marginY * 2, {
      fit: "inside",
    })
    .png()
    .toBuffer({ resolveWithObject: true });

  return sharp(`${import.meta.dir}/ogp-frame.svg`)
    .composite([
      {
        input: data,
        left: Math.round((cardWidth - info.width) / 2),
        top: Math.round((cardHeight - info.height) / 2),
      },
    ])
    .webp({ quality: 90 });
}
