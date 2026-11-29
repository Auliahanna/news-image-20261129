import { copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const programDir = dirname(fileURLToPath(import.meta.url));
const sourceImage = join(programDir, "entry.png");
const outputDir = process.env.MAKEFUN_OUTPUT_DIR
  ? resolve(process.env.MAKEFUN_OUTPUT_DIR)
  : "/output";
const outputImage = join(outputDir, "entry.png");

if (!existsSync(sourceImage)) {
  throw new Error(`Missing shipped image: ${sourceImage}`);
}

const pngSignature = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
const sourceHeader = readFileSync(sourceImage).subarray(0, pngSignature.length);
const hasPngSignature = pngSignature.every(
  (byte, index) => sourceHeader[index] === byte,
);

if (!hasPngSignature) {
  throw new Error(`Shipped image is not a PNG: ${sourceImage}`);
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(sourceImage, outputImage);

console.log(`Wrote ${outputImage}`);
