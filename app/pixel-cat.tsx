import type { CSSProperties } from "react";
import styles from "./construction.module.css";

const halfFace = [
  "..oo.....",
  "..oco....",
  "..oeho...",
  "..oeeho..",
  "..ocechoo",
  ".occcchcc",
  ".occccccc",
  "occcccccb",
  "occccccbw",
  "occcccbww",
  "ochccbwvn",
  "ochhcbwwm",
  ".occcbbww",
  "..occbwww",
  "...oooooo",
];

const colors: Record<string, string> = {
  o: "#1b1a19",
  c: "var(--cat-coat)",
  h: "var(--cat-highlight)",
  e: "#b6a084",
  b: "var(--cat-blaze)",
  w: "var(--cat-muzzle)",
  v: "var(--cat-whisker)",
  n: "#bc8c73",
  m: "#292725",
  g: "var(--cat-eyes)",
  p: "#171615",
};

function drawSprite(rows: string[], offsetX = 0, offsetY = 0): CSSProperties {
  const pixels = rows.flatMap((row, y) =>
    [...(row + [...row].reverse().join(""))].flatMap((pixel, x) =>
      pixel === "." ? [] : [`${x + offsetX}em ${y + offsetY}em ${colors[pixel]}`],
    ),
  );
  return { "--sprite-pixels": pixels.join(",") } as CSSProperties;
}

const face = drawSprite(halfFace);
const openEyes = drawSprite([".ggg..", ".gpg.."], 3, 7);
const closedEyes = drawSprite([".ggg.."], 3, 8);

export default function PixelCat({
  coat,
  className,
}: {
  coat: "black" | "grey" | "tuxedo";
  className: string;
}) {
  return (
    <span className={`${styles.pixelCat} ${className}`} data-coat={coat} aria-hidden="true">
      <span className={styles.sprite}>
        <span className={styles.pixelLayer} style={face} />
        <span className={`${styles.pixelLayer} ${styles.openEyes}`} style={openEyes} />
        <span className={`${styles.pixelLayer} ${styles.closedEyes}`} style={closedEyes} />
      </span>
    </span>
  );
}
