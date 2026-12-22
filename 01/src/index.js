"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const fs = require("node:fs");
const filePath = '01/input.txt';
const content = fs.readFileSync(filePath, 'utf16le');
const lines = content.split(/\r?\n/);
let m = new Map();
for (const line of lines) {
    const i = parseInt(line);
    m.set(i, (m.get(i) ?? 0) + 1);
}
const v = Array.from(m.entries());
v.sort((a, b) => b[1] - a[1]);
console.log(v[0][0]);
console.log(v[1][0]);
console.log(v[2][0]);
console.log(v[0][0] * v[1][0] * v[2][0]);
v.sort((a, b) => a[1] - b[1]);
console.log(v[0][0]);
console.log(v[1][0]);
console.log(v[2][0]);
console.log(v[0][0] * v[1][0] * v[2][0]);
//# sourceMappingURL=index.js.map