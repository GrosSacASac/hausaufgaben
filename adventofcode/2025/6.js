import input from "./6input.txt" with { type: "text" };


// const input = `
// 123 328  51 64 
//  45 64  387 23 
//   6 98  215 314
// *   +   *   +  
// `;

let lines = input.trim().split("\n");

const operators = lines.at(-1).split(" ").filter(Boolean);
lines.pop(); // removes last
const linesA = lines.map(line => {
    return line.split(" ").filter(Boolean).map(Number);
});

const columns= [];
let columnGroup = [];
for (let i = 0; i < lines[0].length; i++) {
    let numberString = ``;
    lines.map(line => {
        if (line[i] !== " ") {
            numberString = `${numberString}${line[i]}`;
        }
    });
    if (numberString) {
        columnGroup.push(Number(numberString))
    } else {
        columns.push(columnGroup);
        columnGroup = [];
    }
    
}
columns.push(columnGroup);
// console.log(columns);

let total = 0;
let totalb = 0;
operators.forEach((operator, i) => {
    let subtotal = 0;
    if (operator === "*") {
        subtotal = 1;
    }
    linesA.forEach(line => {
        const number= line[i];
        subtotal = eval(`${subtotal} ${operator} ${number}`);
    })
    total += subtotal;
});

columns.forEach((columnGroup, i) => {
    let subtotal = 0;
    const operator = operators[i];
    if (operator === "*") {
        subtotal = 1;
    }
    columnGroup.forEach(number => {
        subtotal = eval(`${subtotal} ${operator} ${Number(number)}`)
    })
        
    totalb += subtotal;
});

console.log({total,totalb});
