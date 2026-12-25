#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, "..");
const srcPath = path.join(repoRoot, "src", "dutymeter-widget.js");
const distDir = path.join(repoRoot, "dist");
const distPath = path.join(distDir, "dutymeter-widget.min.js");

const src = fs.readFileSync(srcPath, "utf8");

// Safe zero-dependency minifier that preserves string literals verbatim
function minifyJs(code) {
  let out = "";
  let i = 0;
  const n = code.length;
  let prev = "";

  const isIdent = (c) => /[A-Za-z0-9_$]/.test(c);

  while (i < n) {
    const ch = code[i];
    const next = code[i + 1];

    // String literals (single, double, or backtick template literals)
    if (ch === '"' || ch === "'" || ch === "`") {
      const quote = ch;
      let str = ch;
      i++;
      while (i < n) {
        const c = code[i];
        str += c;
        i++;
        if (c === "\\") {
          if (i < n) {
            str += code[i];
            i++;
          }
        } else if (c === quote) {
          break;
        }
      }
      out += str;
      prev = quote;
      continue;
    }

    // Regex literal inside .replace(/.../)
    if (ch === "/" && next !== "/" && next !== "*" && (prev === "(" || prev === "," || prev === "=" || prev === ":" || prev === "!" || prev === "?")) {
      let rx = ch;
      i++;
      let inClass = false;
      while (i < n) {
        const c = code[i];
        rx += c;
        i++;
        if (c === "\\") {
          if (i < n) {
            rx += code[i];
            i++;
          }
        } else if (c === "[") {
          inClass = true;
        } else if (c === "]") {
          inClass = false;
        } else if (c === "/" && !inClass) {
          break;
        }
      }
      while (i < n && /[a-z]/.test(code[i])) {
        rx += code[i++];
      }
      out += rx;
      prev = "/";
      continue;
    }

    // Single-line comment
    if (ch === "/" && next === "/") {
      i += 2;
      while (i < n && code[i] !== "\n") i++;
      continue;
    }

    // Multi-line comment (strip except optional tiny banner handled separately)
    if (ch === "/" && next === "*") {
      i += 2;
      while (i < n && !(code[i] === "*" && code[i + 1] === "/")) i++;
      i += 2;
      continue;
    }

    // Whitespace collapsing
    if (/\s/.test(ch)) {
      let sawNewline = ch === "\n";
      while (i < n && /\s/.test(code[i])) {
        if (code[i] === "\n") sawNewline = true;
        i++;
      }
      const after = code[i] || "";
      if (isIdent(prev) && isIdent(after)) {
        out += " ";
      } else if ((prev === "+" && after === "+") || (prev === "-" && after === "-")) {
        out += " ";
      } else if (sawNewline && (prev === ")" || prev === "]" || prev === '"' || prev === "'" || isIdent(prev)) && (after === "var" || after === "return")) {
        out += "\n";
      }
      continue;
    }

    out += ch;
    prev = ch;
    i++;
  }
  return out;
}

const banner = "/*! DutyMeter Widget v1.1.0 | MIT | https://dutymeter.com/ */\n";
const minified = banner + minifyJs(src) + "\n";

fs.mkdirSync(distDir, { recursive: true });
fs.writeFileSync(distPath, minified, "utf8");

const bytes = Buffer.byteLength(minified, "utf8");
console.log(`Built ${path.relative(repoRoot, distPath)}: ${bytes} bytes (${(bytes / 1024).toFixed(2)} KB)`);
if (bytes > 8192) {
  console.error(`ERROR: Bundle size ${bytes} bytes exceeds 8192 bytes (8 KB) limit!`);
  process.exit(1);
}
