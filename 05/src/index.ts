import fs = require("node:fs");

const filePath: string = '05/input.txt';
let content: string = fs.readFileSync(filePath, 'utf-8');
//content = '[9] [*9] [/2] [1->9] [oct] [bksp]';
const tokens: string[] = content.split(' ');

function append(template: string, appendix: string) : string {
  return (template === '0' ? '' : template) + appendix;
}

function multiply(template: string, factor: string) : string {
    return (parseInt(template) * parseInt(factor)).toString();
}

function divide(template: string, divisor: string) : string {
    return Math.floor(parseInt(template) / parseInt(divisor)).toString();
}

function replace(template: string, toReplace: string, replacement: string) : string {
    return template.replaceAll(toReplace, replacement);
}

function toOctal(template: string) : string {
    let remain = parseInt(template);
    let result = remain == 0 ? '0' : '';
    while ( remain > 0) {
        result = (remain % 8).toString() + result;
        remain = Math.floor(remain / 8);
    }

    return result;
}

function backspace(template: string) : string {
    return template.length <= 1 ? '0' : template.slice(0, template.length - 1);
}

function process(source: Set<string>) : Set<string> {
    let result = new Set<string>();
    for (let s of source) {
        for (let t of tokens) {
            result.add(operate(t, s));
        }
    }

    return result;
}

function operate(token: string, value: string) : string {
    let next: string = '';
    if (token === '[bksp]') {
        next = backspace(value);
    }
    else if (token === '[oct]') {
        next = toOctal(value);
    }
    else if (token.indexOf('->') > 0) {
        const parts = token.slice(1, token.length - 1).split('->');
        next = replace(value, parts[0]!, parts[1]!);
    }
    else if (token[1] === '*') {
        next = multiply(value, token.slice(2, token.length - 1));
    }
    else if (token[1] === '/') {
        next = divide(value, token.slice(2, token.length - 1));
    }
    else {
        next = append(value, token.slice(1, token.length - 1));
    }

    if (next == 'NaN' || next == '')
    {
        console.log(value + " - " + token);
    }

    return next.length <= 4 ? next : value;
}

let value = '0';

let i0 = new Set<string>(['0']);
let i1 = i0.union(process(i0));
let i2 = i1.union(process(i1));
let i3 = i2.union(process(i2));

const arr: string[] = Array.from(i3.values());
const arr1 : number[] = arr.map(x => parseInt(x));
arr1.sort();
for (let s of arr1)
{
//    console.log(s);
}

const sum = arr.reduce((p, c) => p + parseInt(c), 0);
console.log(sum);

let iall = new Set<string>(['0']);
let inext = new Set<string>(['0']);

do {
    iall = iall.union(inext);
    inext = iall.union(process(iall));
}
while (iall.size != inext.size);

console.log(inext.size);

const sum2 = Array.from(iall.values()).reduce((p, c) => p + parseInt(c), 0);
console.log(sum2);
