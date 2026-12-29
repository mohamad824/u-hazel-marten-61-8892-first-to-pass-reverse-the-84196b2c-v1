const fs = require("fs");
const path = require("path");

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

// Only LF (0x0A) ends a line. CR, VT, FF, U+0085, U+2028, U+2029 are
// ordinary bytes that stay inside their line. Work on raw Buffer bytes only.
const entries = fs.readdirSync(inputDir);
const inFiles = entries.filter(function (f) {
  return f.endsWith(".in");
});
if (inFiles.length === 0) {
  process.exit(1);
}
inFiles.sort();
const inName = inFiles[0];
const base = inName.slice(0, -3);

const data = fs.readFileSync(path.join(inputDir, inName));
const n = data.length;

// Single scan: collect the start offset of every line.
const starts = [0];
for (let i = data.indexOf(0x0a); i !== -1; i = data.indexOf(0x0a, i + 1)) {
  starts.push(i + 1);
}
let m = starts.length;
if (m > 0 && starts[m - 1] === n) {
  m--; // a trailing LF terminates the last line, it is not an extra empty line
}

const outLen =
  n + (m > 0 && n > 0 && data[n - 1] !== 0x0a ? 1 : 0);
const out = Buffer.alloc(outLen);
let pos = 0;
for (let k = m - 1; k >= 0; k--) {
  const start = starts[k];
  const end = k + 1 < m ? starts[k + 1] : n;
  data.copy(out, pos, start, end);
  pos += end - start;
  if (k === m - 1 && data[n - 1] !== 0x0a) {
    out[pos++] = 0x0a; // last input line had no LF: append one in output
  }
}

fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, base + ".out"), out);
process.exit(0);
