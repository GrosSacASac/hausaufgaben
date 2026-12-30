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
lines = lines.map(line => {
    return line.split(" ").filter(Boolean).map(Number);
});
// console.log(lines);
let total = 0;
operators.forEach((operator, i) => {
    let subtotal = 0;
    if (operator === "*") {
        subtotal = 1;
    }
    lines.forEach(line => {
        const number= line[i];
        // numbers.forEach(number => {
            // console.log(number);

            subtotal = eval(`${subtotal} ${operator} ${number}`)
        // })
    })
    total += subtotal;
});

console.log(total);