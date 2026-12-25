import f from "node:fs";

const i = process.env.MAKEFUN_INPUT_DIR || "/input";
const o = process.env.MAKEFUN_OUTPUT_DIR || "/output";

const n = f.readdirSync(i).find((x) => x.endsWith(".in"))!;
const c = f.readFileSync(`${i}/${n}`, "utf8");

const r = c ? c.replace(/\n$/, "").split("\n").map((l) => [...l].reverse().join("")).join("\n") + "\n" : "";

f.mkdirSync(o, { recursive: true });
f.writeFileSync(`${o}/${n.slice(0, -2)}out`, r);
