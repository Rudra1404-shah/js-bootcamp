const fs = require('node:fs');

const content = fs.readFileSync("rudra.txt","utf-8")

fs.writeFileSync("copy.txt","I am Creating new file through FS Command",'utf-8');
fs.appendFileSync("copy.txt","Appending additional Comments to the Copy Files","utf-8");

console.log(content);

fs.unlinkSync("copy.txt")