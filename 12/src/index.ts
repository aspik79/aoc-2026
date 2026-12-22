import fs = require("node:fs");

const filePath: string = '03/input.txt';
const content: string = fs.readFileSync(filePath, 'utf-8');
const lines: string[] = content.split(/\r?\n/);
