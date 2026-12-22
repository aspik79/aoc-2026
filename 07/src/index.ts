import fs = require("node:fs");

const filePath: string = '07/input.txt';
const content: string = fs.readFileSync(filePath, 'utf-8');
const lines: string[] = content.split(/\r?\n/);

let map: Map<string, string[]> = new Map();
for (const line of lines) {
    const [key, ...values] = line.split(' ');
    if (!map.has(key!)) {
        map.set(key!, []);
    }

    map.get(key!)?.push(...values.slice(1));
}

function parseCoordinates(coord: string): number[] {
    return coord.split(',').map(c => parseInt(c));
}

function getFromMap(key: string): string[] {
    if (!map.has(key)) {
        console.log(`Key not found: ${key}`);
        return [];
    }

    return map.get(key)!;
}

function operate(operation: string[], d: number) : number[] {
    let result: number[] = [];
    console.log(d + ": " + operation + ' = ? ');
    switch (operation.length) {
        case 2:
            // at loc
            result = parseCoordinates(operation[1]!);
            break;
        case 3:
            // d from x
            result = operate(getFromMap(operation[2]!)!, d + 1);
            const shift = parseCoordinates(operation[0]!);
            result[0]! += shift[0]!;
            result[1]! += shift[1]!;
            break;
        case 4:
            // between x and y
            const x = operate(getFromMap(operation[1]!)!, d + 1);
            const y = operate(getFromMap(operation[3]!)!, d + 1);
            result[0]! = (x[0]! + y[0]!) / 2;
            result[1]! = (x[1]! + y[1]!) / 2;
            break;
    }

    console.log(d + ": " + operation + ' => ' + result);
    return result;
}

console.log(operate(map.get('SHOVEL')!, 0));

console.log(operate(map.get('KPHPQC')!, 0));
