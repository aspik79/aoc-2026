"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const fs = require("node:fs");
const filePath = '02/input.txt';
let content = fs.readFileSync(filePath, 'utf8');
const pattern = "roygbv";
const length = pattern.length;
//content = "vvvvvv";
let distance = 0;
let lastIndex = 0;
for (const char of content) {
    const i = pattern.indexOf(char);
    const added = i == lastIndex ? length : (i - lastIndex + length) % length;
    console.log(added);
    console.log(char);
    distance += added;
    lastIndex = i;
}
console.log(distance);
console.log(content.length * 6 - 5);
//# sourceMappingURL=index.js.map