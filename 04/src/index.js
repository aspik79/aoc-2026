"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const fs = require("node:fs");
const filePath = '04/input.txt';
const content = fs.readFileSync(filePath, 'utf-8');
const lines = content.split(/\r?\n/);
const maxLineLength = lines.reduce((max, line) => Math.max(max, line.length), 0);
const chars = ['r', 'o', 'y', 'g', 'b', 'v'];
let patterns = [];
function addPatterns(pattern) {
    let result = 0;
    let match = false;
    if (pattern.length < maxLineLength) {
        for (let i = 0; i < chars.length; i++) {
            let nextPattern = pattern + chars[i];
            patterns.push(nextPattern);
            addPatterns(nextPattern);
        }
    }
}
addPatterns('');
patterns.sort((a, b) => a.length - b.length);
console.log(patterns.length);
function matchesPattern(line, pattern) {
    let candidate = '';
    while (candidate.length < line.length) {
        candidate += pattern;
        if (matches(line, candidate)) {
            return true;
        }
    }
    return false;
}
function matches(line, candidate) {
    if (candidate.length > 2 * line.length) {
        return false;
    }
    if (candidate.length > line.length) {
        candidate = candidate.slice(0, line.length);
    }
    if (candidate.length === line.length) {
        for (let i = 0; i < line.length; i++) {
            if (line[i] != '?' && candidate[i] != '?' && line[i] != candidate[i]) {
                return false;
            }
        }
        return true;
    }
    return false; // Return false if candidate length is not equal to line length
}
function miniMatch(line) {
    for (let i of patterns) {
        if (matchesPattern(line, i)) {
            return i.length;
        }
    }
    return -1; // Return -1 if no matching pattern is found
}
let count1 = 0;
for (let line of lines) {
    count1 += miniMatch(line);
}
console.log(count1);
const joined = lines.join('');
const jl = joined.length;
let count2 = 0;
let index = 0;
let pattern = '';
while (count2 == 0) {
    pattern += joined[index++];
    let refinedPattern = pattern;
    let allMatch = true;
    for (let pi = index; pi < jl; pi += index) {
        const subp = joined.slice(pi, pi + index).padEnd(index, '?');
        if (!matches(subp, refinedPattern)) {
            allMatch = false;
            break;
        }
        for (let i = 0; i < subp.length; i++) {
            if (refinedPattern[i] == '?' && subp[i] != '?') {
                refinedPattern = refinedPattern.slice(0, i) + subp[i] + refinedPattern.slice(i + 1);
            }
            if (refinedPattern[i] != subp[i] && subp[i] != '?') {
                allMatch = false;
            }
        }
    }
    console.log(pattern.length);
    if (allMatch) {
        count2 = refinedPattern.length;
    }
}
console.log("Pattern length: " + count2);
//# sourceMappingURL=index.js.map