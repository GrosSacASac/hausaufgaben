import input from "./6input.txt" with { type: "text" };

// const input = ``;

let lines = input.trim().split("\n");

const operators = lines.at(-1).split(" ").filter(Boolean);
lines = lines.splice(lines.length-2, 1);

console.log(operators);
let total = 0;
operators.forEach((operator, i) => {
    let subtotal = 0;
    if (operator === "*") {
        subtotal = 1;
    }
    lines.forEach(line => {
        const number = line[i] // todo
    })
});
