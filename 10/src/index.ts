import fs = require("node:fs");

const filePath: string = '10/input.txt';
const content: string = fs.readFileSync(filePath, 'utf-8');
const regions: string[] = content.split(/\r?\n\r?\n/);
const lines: string[] = content.split(/\r?\n/);

//console.log(regions);

function walkRegion(region: string): number {
    const steps: number[] = [];
    const maze: string[][] = [];
    const startLocations: [number, number][] = [];
    const endLocations: [number, number][] = [];

    let row: number = 0;
    for (const line of region.split(/\r?\n/)) {
        maze.push(line.split(''));

        const robotIndex = line.indexOf('@');
        if (robotIndex !== -1) {
            for (let i in line.split('')) {
                if (line[i] === '@') {
                    startLocations.push([row, parseInt(i)]);
                }
            }
        }
        const shelterIndex = line.indexOf('S');
        if (shelterIndex !== -1) {
            for (let i in line.split('')) {
                if (line[i] === 'S') {
                    endLocations.push([row, parseInt(i)]);
                }
            }
        }

        ++row;
    }

    for (const start of startLocations) {
        const seen: [number, number][] = [];
        const queue: [number, number, number][] = [[start[0], start[1], 0]];
        while (queue.length > 0 && !endLocations.some(([er, ec]) => er === queue[0]![0] && ec === queue[0]![1])) {
            const [r, c, s] = queue.shift()!;

            const directions = [
                [1, 0],
                [-1, 0],
                [0, 1],
                [0, -1]
            ];
            
            for (const [dr, dc] of directions) {
                const nr = r + dr!;
                const nc = c + dc!;
                if (nr >= 0 && nr < maze.length && nc >= 0 && nc < maze[0]!.length && maze[nr]![nc]! !== '#' && !seen.some(([sr, sc]) => sr === nr && sc === nc)) {
                    queue.push([nr, nc, s + 1]);
                    seen.push([nr, nc]);
                }
            }
        }

        steps.push(queue[0]![2]);
    }

    return steps.reduce((a, b) => a + b, 0);
}

const results: number[] = [];
for (const region of regions) {
    
    results.push(walkRegion(region));
}

console.log(results);
console.log(results.reduce((a, b) => a * b, 1));
