"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const fs = require("node:fs");
const filePath = '09/input.txt';
const content = fs.readFileSync(filePath, 'utf-8');
const lines = content.split(/\r?\n/);
const grid = lines.map(line => line.split(''));
console.log(grid[0]);
let modified = false;
let added = [];
do {
    modified = false;
    for (let y = 0; y < grid.length; y++) {
        for (let x = 0; x < grid[y].length; x++) {
            const connectors = [false, false, false, false];
            const blockers = [false, false, false, false];
            // Example modification logic
            if (grid[y][x] === '.') {
                const above = y > 0 ? grid[y - 1][x] : '#';
                const right = x < grid[y].length - 1 ? grid[y][x + 1] : '#';
                const below = y < grid.length - 1 ? grid[y + 1][x] : '#';
                const left = x > 0 ? grid[y][x - 1] : '#';
                if (['F', '7', '|'].includes(above)) {
                    connectors[0] = true;
                }
                if (['#', '-', 'L', 'J'].includes(above)) {
                    blockers[0] = true;
                }
                if (['-', '7', 'J'].includes(right)) {
                    connectors[1] = true;
                }
                if (['#', '|', 'L', 'F'].includes(right)) {
                    blockers[1] = true;
                }
                if (['|', 'J', 'L'].includes(below)) {
                    connectors[2] = true;
                }
                if (['#', '-', '7', 'F'].includes(below)) {
                    blockers[2] = true;
                }
                if (['-', 'F', 'L'].includes(left)) {
                    connectors[3] = true;
                }
                if (['#', '|', 'J', '7'].includes(left)) {
                    blockers[3] = true;
                }
                let cc = connectors.filter(c => c).length;
                let bc = blockers.filter(b => b).length;
                if (cc + bc >= 3 || bc == 2 || cc == 2) {
                    let symbol = '.';
                    if ((bc == 2 && above == '.' || connectors[0]) && (bc == 2 && right == '.' || connectors[1]))
                        symbol = 'L';
                    if ((bc == 2 && right == '.' || connectors[1]) && (bc == 2 && below == '.' || connectors[2]))
                        symbol = 'F';
                    if ((bc == 2 && below == '.' || connectors[2]) && (bc == 2 && left == '.' || connectors[3]))
                        symbol = '7';
                    if ((bc == 2 && left == '.' || connectors[3]) && (bc == 2 && above == '.' || connectors[0]))
                        symbol = 'J';
                    if ((bc == 2 && above == '.' || connectors[0]) && (bc == 2 && below == '.' || connectors[2]))
                        symbol = '|';
                    if ((bc == 2 && right == '.' || connectors[1]) && (bc == 2 && left == '.' || connectors[3]))
                        symbol = '-';
                    if (symbol === '.') {
                        throw symbol;
                    }
                    modified = true;
                    added.push([x, y, symbol]);
                    grid[y][x] = symbol;
                }
            }
            if (connectors.filter(c => c).length === 2) {
            }
        }
    }
} while (modified);
console.log(added.length);
for (let i = 0; i < grid.length; i++) {
    console.log(grid[i].join(''));
}
const cost = new Map();
cost.set('|', 2);
cost.set('-', 3);
cost.set('F', 5);
cost.set('7', 7);
cost.set('L', 11);
cost.set('J', 13);
let totalCost = 0;
for (let y = 0; y < grid.length; y++) {
    for (let x = 0; x < grid[y].length; x++) {
        const symbol = grid[y][x];
        if (symbol !== '.') {
            const factor = 1 + y + 1000 * x;
            const added = (cost.get(symbol) ?? 0) * factor;
            totalCost += added;
        }
    }
}
// for (const [x, y, symbol] of added) {
//     const factor = 1 + y + 1000 * x;
//     const added =(cost.get(symbol) ?? 0) * factor; 
//     //console.log(`Added cost for symbol ${symbol} at (${x}, ${y}): ${added} (factor ${factor})`);
//     totalCost += added;}
console.log(totalCost);
//# sourceMappingURL=index.js.map