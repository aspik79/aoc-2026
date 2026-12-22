"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const fs = require("node:fs");
const filePath = '08/input.txt';
const content = fs.readFileSync(filePath, 'utf-8');
const lines = content.split(/\r?\n/);
const parts = lines.map(l => l.split(' ').slice(1));
const seed = parts[0][0];
const pstart = parseInt(parts[1][1]);
const plen = parseInt(parts[2][1]);
let candidate = seed;
let n = 1;
while (candidate.length < pstart + plen) {
    const append = candidate.slice(n - 1, 2 * n - 1).split('');
    append.reverse();
    candidate += append.join('');
    ++n;
    console.log(append);
    console.log(candidate);
}
let li = 0;
let nums = [];
console.log(candidate.slice(pstart - 1, pstart + plen - 1));
for (let i in candidate.split('')) {
    if (candidate[i] === seed[0]) {
        const delta = parseInt(i) - li;
        console.log(delta);
        li = parseInt(i);
        nums.push(delta);
    }
}
console.log(nums);
candidate = seed;
let window = candidate;
n = 1;
let pstart2 = 0 + pstart;
while (candidate.length < pstart2 + plen) {
    const append = candidate.slice(0, n).split('');
    append.reverse();
    candidate = candidate.slice(n) + append.join('');
    window += append.join('');
    if (window.length > 3 * plen) {
        window = window.slice(append.length);
        pstart2 -= append.length;
    }
    ++n;
    if (n % 1000 === 0) {
        console.log(window.length);
        console.log(pstart2);
    }
}
console.log(window.slice(pstart2 - 1, pstart2 + plen - 1));
//# sourceMappingURL=index.js.map