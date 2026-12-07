import fs from "node:fs";
import url from "node:url";
import path, { relative } from "node:path";


const __filename = url.fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


let input = fs.readFileSync(`${__dirname}/7input.txt`, 'utf-8');
// let input = `
// A is at 10606,13707
// B is +17,-161 from A
// C is -91,+60 from D
// E is at 10379,13888
// G is +0,-0 from H
// SHOVEL is between F and C
// F is at 9960,13817
// D is between E and B
// `; 
console.time("Time");

input = input.trim();

let target = "SHOVEL";


const instructions = {};
input.split("\n").filter(Boolean).forEach(line => {
    const [mainId, ...rest] = line.split(" ");
    //rest can be array split by space
    // 0  1  2
    // is at 10379,13888
    
    // 0  1       2 3   4
    // is between E and B

    // 0  1     2    3
    // is +0,-0 from H
    const instruction = {
        mainId,
        x:undefined, y:undefined,
        between: false,
        betweenA: undefined, betweenB: undefined,
        relativeTo: undefined, relativeX: undefined, relativeY: undefined,
    };
    if (Object.hasOwn(instructions, mainId)) {
        console.info("mulitple possibilities for", mainId)
    }
    if (rest.join(" ").startsWith("is at")) {
        let [x, y] = rest[2].split(",").map(Number);
        Object.assign(instruction, {x, y});
    } else if (rest.join(" ").startsWith("is between")) {
        instruction.between = true;
        instruction.betweenA = rest[2];
        instruction.betweenB = rest[4];
    } else {
        const [relativeX, relativeY] = rest[1].split(",").map(Number);
        Object.assign(instruction, {relativeX, relativeY});
        instruction.relativeTo = rest[3];
    }

    instructions[mainId] = instruction;
});

const locate = (target) => {
    const instruction = instructions[target];
    if (!instruction) {
        console.warn("could not find", target);
        return [-999999, -999999]
    }
    if (instruction.x !== undefined) {
        return [instruction.x, instruction.y];
    }
    if (instruction.relativeTo !== undefined) {
        const [x, y] = locate(instruction.relativeTo);
        instruction.x = instruction.relativeX + x;
        instruction.y = instruction.relativeY + y;
        return locate(target);
    } else if (true) { // between
        const [x1, y1] = locate(instruction.betweenA);
        const [x2, y2] = locate(instruction.betweenB);
        const x = (x1 + x2) / 2;
        const y = (y1 + y2) / 2;
        Object.assign(instruction, {x, y});
        return locate(target);
    }
    return instruction;
};


const format = (location) => {
    const [x, y] = location;
    if (x) {
        return `${x},${y}`;
    }
    return location;
};

const shovelLocation = format(locate(target));
const xLocation = format(locate("X"));

console.timeEnd("Time");
console.log(shovelLocation);
console.log(xLocation);
// console.log(locate("B"));
