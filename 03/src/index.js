"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const fs = require("node:fs");
const filePath = '03/input.txt';
const content = fs.readFileSync(filePath, 'utf-8');
const lines = content.split(/\r?\n/);
const rc = lines.length;
const cc = lines[0].length;
let count1 = 0;
for (let r1 = 0; r1 < rc; ++r1) {
    for (let c1 = 0; c1 < cc; ++c1) {
        if (lines[r1][c1] === '#') {
            for (let c2 = c1 + 1; c2 < cc; ++c2) {
                if (lines[r1][c2] === '#') {
                    const r2 = r1 + c2 - c1;
                    if (r2 < rc && lines[r2][c1] === '#' && lines[r2][c2] === '#') {
                        //console.log(`Found '#' at [${r1}][${c1}], [${r1}][${c2}], [${r2}][${c1}], [${r2}][${c2}]`);
                        ++count1;
                    }
                }
            }
        }
    }
}
console.log(count1);
let count2 = 0;
for (let r1 = 0; r1 < rc; ++r1) {
    for (let c1 = 0; c1 < cc; ++c1) {
        if (lines[r1][c1] === '#') {
            for (let c2 = c1; c2 < cc; ++c2) {
                for (let r2 = r1; r2 < rc; ++r2) {
                    if (lines[r2][c2] === '#' && (c2 !== c1 || r2 !== r1)) {
                        const c3 = c1 - r2 + r1;
                        const r3 = r1 + c2 - c1;
                        if (c3 >= 0 && r3 >= r1 && r3 < rc && lines[r3][c3] === '#') {
                            const c4 = c3 + c2 - c1;
                            const r4 = r3 + r2 - r1;
                            const deepest = r1 <= r4 && r2 <= r4 && r3 <= r4;
                            const lefty = c1 < c2 || c1 < c3 || c1 < c4;
                            if (deepest && lefty && c4 < cc && r4 < rc && lines[r4][c4] === '#') {
                                //console.log(`Found '#' at [${r1}][${c1}], [${r2}][${c2}], [${r3}][${c3}], [${r4}][${c4}]`);
                                ++count2;
                            }
                        }
                    }
                }
            }
        }
    }
}
console.log(count2);
//# sourceMappingURL=index.js.map