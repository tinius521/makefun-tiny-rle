import { readdirSync, readFileSync, writeFileSync } from "fs";
const env = process.env;
const inDir = env.MAKEFUN_INPUT_DIR || "/input";
const outDir = env.MAKEFUN_OUTPUT_DIR || "/output";
const file = readdirSync(inDir)[0];
const lines = readFileSync(inDir + "/" + file, "utf8").split("\n");
const t = +lines[0];
const out = [];
for (let k = 1; k <= t; k++) {
  out.push(lines[k].replace(/(.)\1*/g, (m, c) => m.length + c));
}
const outFile = outDir + "/" + file.slice(0, -3) + ".out";
writeFileSync(outFile, out.join("\n") + "\n");
