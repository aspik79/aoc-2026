import fs = require("node:fs");

const filePath: string = '06/input.txt';
const content: string = fs.readFileSync(filePath, 'utf-8');
const lines: string[] = content.split(/\r?\n/);

let connections : Map<string, string[]> = new Map();
for (let line of lines) {
    const [from, targetText] = line.split('-');
    if (!connections.has(from!)) {
        connections.set(from!, []);
    }

    const targets = targetText!.split(',');
    for (const target of targets) {
        if (!connections.has(target)) {
            connections.set(target, []);
        }

        connections.get(target)!.push(from!);
        connections.get(from!)!.push(target!);
    }
}

let remaining = new Set<string>(connections.keys());
let grid: Set<string> = new Set();

function reduce(input: Set<string>, corners: string[], edgeNodes: string[]) : Set<string>{
    let result = new Set(input);

    for (const node of input) {
        let neighbourCount = 0;
        for (const neighbor of connections.get(node)!) {
            if (input.has(neighbor)) {
                ++neighbourCount;
            }
        }

        if (neighbourCount == 2) {
            corners.push(node);
        }

        if (neighbourCount == 3) {
            edgeNodes.push(node);
        }

        if (neighbourCount < 4) {
            result.delete(node);
        }
    }

    return result;
}

let allCorners: string[][] = [];
let allEdgeNodes: string[][] = [];

while (remaining.size > 1) {
    let corners: string[] = [];
    let edgeNodes: string[] = [];
    remaining = reduce(remaining, corners, edgeNodes);

    if (corners.concat(edgeNodes).filter(c => c === '1' || c === '2' || c === '3').length > 0 && grid.size === 0) {
        console.log("Grid node found after " + allCorners.length + " steps");
        grid = new Set<string>(remaining);
    }

    allCorners.push(corners);
    allEdgeNodes.push(edgeNodes);
    console.log(remaining.size + " remaining");
}

console.log(Array.from(remaining));
//console.log(Array.from(grid)); 

let seen: string[] = [];
let finalGrid: string[][] = [];
const startCorners: string[] = allCorners[0]!;
const startEdgeNodes: string[] = allEdgeNodes[0]!;
let borderNodes: Set<string> = new Set<string>(allEdgeNodes[0]!.concat(allCorners[0]!));

const startCorner: string = allCorners[0]![0]!;
let current: string = startCorner;
let coord1: number[] = [];
let coord2: number[] = [];
let coord3: number[] = [];
let coord2026: number[] = [];

let frameIndex : number = 0;
let direction : number = 0;
let currentLine: string[] = [];
let location: number[] = [0, 0];

let foundCount = 0;

let queue : string[] = [];

let candidates: string[] = [];
do {
    queue.push(current);
    let nc = connections.get(current);
    let next: string = '';
    candidates = connections.get(current)!.filter(c => !queue.includes(c) && borderNodes.has(c));

    if (candidates.length > 0) {
        next = candidates[0]!;
    }

    if (allCorners[frameIndex]!.includes(current)) {
        console.log('Corner found:', current, location, direction);
        ++direction;
    }

    current = next;
}
while (candidates.length > 0);

//console.log('Queue:', queue);
direction = 0;

current = queue.shift()!;
seen.push(current);
location = [0, 0];
let turned: boolean = false;
do {
    current = queue.shift()!;
    seen.push(current);

    switch (direction) {
        case 0:
            ++location[0]!;
            break;
        case 1:
            ++location[1]!;
            break;
        case 2:
            --location[0]!;
            break;
        case 3:
            --location[1]!;
            break;
    }

    let nc = connections.get(current)!.filter(c => !seen.includes(c) && !queue.includes(c));
    if (nc.length > 0) {
        queue.push(nc[0]!);
    }
    else {
        if (turned) {
            turned = false;
        }
        else {
            direction = (direction + 1) % 4;
            turned = true;
        }
    }
    //console.log('Current:', current, 'Location:', location, 'Direction:', direction);

    switch (current) {
        case '1' :
            location = [47, 30];
            coord1 = location.slice(0);
            console.log('Found coord1 at', location);
            ++foundCount;
            break;
        case '2' :
            coord2 = location.slice(0);
            console.log('Found coord2 at', location);
            ++foundCount;
            break;
        case '3' :
            coord3 = location.slice(0);
            console.log('Found coord3 at', location);
            ++foundCount;
            break;
        case '2026' :
            coord2026 = location.slice(0);
            console.log('Found coord2026 at', location);
            ++foundCount;
            break;
    }
}
while (foundCount < 4);

const c1 = [47, 30];
const c2 = [29, 59];
const c3 = [56, 35];

const d12 = [c1[0]! - c2[0]!, c1[1]! - c2[1]!];
const d23 = [c2[0]! - c3[0]!, c2[1]! - c3[1]!];
const d31 = [c3[0]! - c1[0]!, c3[1]! - c1[1]!];

const dr12 = [coord1[0]! - coord2[0]!, coord1[1]! - coord2[1]!];
const dr23 = [coord2[0]! - coord3[0]!, coord2[1]! - coord3[1]!];
const dr31 = [coord3[0]! - coord1[0]!, coord3[1]! - coord1[1]!];

console.log(coord1, coord2, coord3);