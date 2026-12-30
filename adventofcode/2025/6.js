// import input from "./6input.txt" with { type: "text" };
// const size = 3;

const size = 3;
const input = `
123 328  51 64 
 45 64  387 23 
  6 98  215 314
*   +   *   +  
`;

let lines = input.trim().split("\n");

const operators = lines.at(-1).split(" ").filter(Boolean);
lines.pop(); // removes last
const digitForColumn = [];
const linesA = lines.map(line => {
    return line.split(" ").filter(Boolean).map(Number);
});
const linesB = lines.map(line => {
    const numberStrings = [];
    let numberString = ``;
    let hasNumbers = false;
    let hasEnded = false;
    
    Array.from(line).forEach(c => {
        if (numberString.length < size) {
            numberString = `${numberString}${c}`;
        } else {
            numberStrings.push(numberString);
            numberString = ``;

        }
        return;
        if (c === " ") {
            if (!hasNumbers) {
                numberString = `${numberString}${c}`;
            } else {
                hasEnded = true
                numberString = `${numberString}${c}`;

            }
        } else {
            if (hasEnded) {
                Array.from(numberString).slice(0, -1).join("");
                numberStrings.push(numberString);

                numberString = ``;
                hasNumbers = false;
                hasEnded = false;

            }
            hasNumbers = true;
            numberString = `${numberString}${c}`;
        }
    });
    numberStrings.push(numberString);
    numberStrings.forEach((numberString, i) => {
        const {length} = numberString;
        if (digitForColumn.length - 1 < i) {
            digitForColumn.push(size)
        } else {
            // digitForColumn[i] = Math.max(digitForColumn[i], length);
        }
    });
    return numberStrings;
});
console.log(digitForColumn);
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
operators.forEach((operator, i) => {
    let subtotal = 0;
    if (operator === "*") {
        subtotal = 1;
    }
    const columnSize = digitForColumn[i];
    for (let subColumn = 0; subColumn < columnSize; subColumn++) {
        let verticalNumber = ``;
        linesB.forEach(line => {
            const asString = line[i];
            if (asString[columnSize - subColumn - 1] !== " ") {
                const digit= asString[columnSize - subColumn - 1];
                verticalNumber = `${verticalNumber}${digit}`;
            }
            
        });
        console.log(verticalNumber)
        subtotal = eval(`${subtotal} ${operator} ${Number(verticalNumber)}`)
        
    }
    
    totalb += subtotal;
});

console.log(total);
console.log({totalb});