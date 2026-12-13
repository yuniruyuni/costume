import sharp from "sharp";

export const cardWidth = 1200;
export const cardHeight = 630;

export async function renderCard(source: string) {
  // 透過余白を除き、2:1 に中央クロップされても上下に余白を残す。
  const margin = 32;
  const { data, info } = await sharp(source)
    .trim({ background: "#00000000", threshold: 0, lineArt: true })
    .resize(cardWidth - margin * 2, cardHeight - margin * 2, {
      fit: "inside",
    })
    .png()
    .toBuffer({ resolveWithObject: true });

  return sharp({
    create: {
      width: cardWidth,
      height: cardHeight,
      channels: 3,
      background: "#f5effc",
    },
  })
    .composite([
      {
        input: data,
        left: Math.round((cardWidth - info.width) / 2),
        top: Math.round((cardHeight - info.height) / 2),
      },
    ])
    .webp({ quality: 90 });
}
