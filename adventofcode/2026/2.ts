import fs from "node:fs";
import url from "node:url";
import path from "node:path";


const __filename = url.fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


const input = fs.readFileSync(`${__dirname}/2input.txt`, 'utf-8');
// const input = "roygbvroygbvroygbv";
//rryybb
//rgbvvv
console.time("Time");

const pattern  = `roygbv`;
const computeDistance = function (input: string) {
    let currentPosition = 0;
    let currentColor = 'r';
    let total = 0;
    Array.from(input).forEach(color => {
        if (!pattern.includes(color)) {
            return;
        }
        // console.log(currentColor, total);
        if (currentColor === color) {
            total += pattern.length;
            return;
        }
        
        const destination = pattern.indexOf(color);
        if (destination < currentPosition) {
            currentPosition -= pattern.length;
        }
        total += (destination - currentPosition);
        currentPosition = destination;
        currentColor = color;
    
    });
    return total;
};


let total = computeDistance(input);


// pattern is not good enough we have to maximize the distance
// after r (6) go to v (5) then to v (6) then to b (5)
// basically reverse order (to force a loop around the patter)
//  after r (starting point)
const patternForMaxDistance  = `rvbgyo`; // original pattern roygbv
const orderedInput = Array.from(input).sort((a, b) => {
    return  patternForMaxDistance.indexOf(a) - patternForMaxDistance.indexOf(b);
}).join("");
// console.log(orderedInput);
let totalb = computeDistance(orderedInput);




console.timeEnd("Time");
console.log({total, totalb});
