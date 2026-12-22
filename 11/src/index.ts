import fs = require("node:fs");

const filePath: string = '11/input.txt';
const content: string = fs.readFileSync(filePath, 'utf-8');
const lines: string[] = content.split(/\r?\n/);

function myPredicate(line: string, v: number): boolean {
    const tokens: string[] = line.split(' ');
    let accept = false;
    if (tokens.length == 9) {
        const threshold: number = parseInt(tokens[8]!);
        if (tokens[7] === '<' && v < threshold) {
            accept = true;
        }

        if (tokens[7] === '>' && v > threshold) {
            accept = true;
        }
    }

    return tokens.length == 5 || accept;
}

function operation(line: string, v: number): number {
    const tokens: string[] = line.split(' ');

    if (tokens.length == 5 || myPredicate(line, v)) {
        if (tokens[2] === 'acc') {
            const value: number = parseInt(tokens[4]!);

            if (tokens[3] === '+') {
                v += value;
            }
            
            if (tokens[3] === '-') {
                v -= value;
            }
        }

        if (tokens[4] === 'acc') {
            const value: number = parseInt(tokens[2]!);

            if (tokens[3] === '+') {
                v = value + v;
            }
            
            if (tokens[3] === '-') {
                v = value - v;
            }
        }
    }

    return v;
}

function reverseOp(line: string, v: number): number {
    const tokens: string[] = line.split(' ');

    let result: number = v;
    if (tokens[2] === 'acc') {
        const value: number = parseInt(tokens[4]!);

        if (tokens[3] === '+') {
            result = v -value;
        }
        
        if (tokens[3] === '-') {
            result += value;
        }
    }

    if (tokens[4] === 'acc') {
        const value: number = parseInt(tokens[2]!);

        if (tokens[3] === '+') {
            result = value - v;
        }
        
        if (tokens[3] === '-') {
            result = value - v;
        }
    }

    return result;;
}

let v: number = 2026;

for (const line of lines) {
    const tokens: string[] = line.split(' ');
    console.log(`Processing line: ${line}`);

    let accept = false;
    accept = myPredicate(line, v);
    v = operation(line, v);
    continue;
    if (tokens.length == 9) {
        const threshold: number = parseInt(tokens[8]!);
        if (tokens[7] === '<' && v < threshold) {
            console.log(`Accepting because ${v} < ${threshold}`);
            accept = true;
        }

        if (tokens[7] === '>' && v > threshold) {
            console.log(`Accepting because ${v} > ${threshold}`);
            accept = true;
        }
    }

    if (tokens.length == 5 || accept) {
        if (tokens[2] === 'acc') {
            const value: number = parseInt(tokens[4]!);

            if (tokens[3] === '+') {
                v += value;
            }
            
            if (tokens[3] === '-') {
                v -= value;
            }
        }

        if (tokens[4] === 'acc') {
            const value: number = parseInt(tokens[2]!);

            if (tokens[3] === '+') {
                v = value + v;
            }
            
            if (tokens[3] === '-') {
                v = value - v;
            }
        }
    }

    console.log(`Value of v after processing line: ${v}`);
}

console.log(`Final value of v: ${v}`);

let c = 0;
let values: number[] = [2026];
for (const line of lines.reverse()) {
    const tokens: string[] = line.split(' ');
    //console.log(`Processing line: ${line}`);

    const nextValues: number[] = [];
    for (const value of values) {
        let nxt = reverseOp(line, value);

        if (!myPredicate(line, value) && nextValues.indexOf(value) === -1) {
            nextValues.push(value);
        }

        if (myPredicate(line, nxt)) {
            if (nextValues.indexOf(nxt) === -1) {
                nextValues.push(nxt);
            }
        }
    }

    values = Array.from(nextValues);

    console.log(`${++c}: ${values.length}`);
    //console.log(`Values after processing line: ${values}`);
}

values.sort();
console.log(`Final values array: ${values}`);
console.log(values.length);