import fs = require("node:fs");

const filePath: string = '02/input.txt';
let content: string = fs.readFileSync(filePath, 'utf8');
const pattern = "roygbv";
const length: number = pattern.length;
//content = "vvvvvv";

let distance: number = 0;

let lastIndex: number = 0;
for (const char of content) {
    const i = pattern.indexOf(char);
    const added = i == lastIndex ? length :(i - lastIndex + length) % length;

    console.log(added);
    console.log(char);
    distance += added;
    lastIndex = i;
}

console.log(distance); 

console.log(content.length * 6 - 5);