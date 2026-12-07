import fs from "node:fs";
import url from "node:url";
import path, { relative } from "node:path";


const __filename = url.fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


// let input = fs.readFileSync(`${__dirname}/7input.txt`, 'utf-8');
// let input = `
// X is at 10606,13707
// B is +17,-161 from X
// C is -91,+60 from D
// E is at 10379,13888
// G is +0,-0 from H
// SHOVEL is between F and C
// F is at 9960,13817
// D is between E and B
// `;
let input = `
A is at 0,0
D is at 2,0

A is between B and X
D is between B and SHOVEL
X is between D and SHOVEL
`;
console.time("Time");

input = input.trim();

let target = "SHOVEL";


const instructions = {};
type Instruction = {
        mainId?: string,
        x?:number, y?:number,
        between?: boolean,
        betweenA?: string, betweenB?: string,
        after ?: string, vectorStart ?: string,
        relativeTo?: string, relativeX?: number, relativeY?: number,
    }
const addInstruction = (id, instruction) => {
    const toAdd: Instruction = Object.assign({}, instruction);

    if (Object.hasOwn(instructions, id)) {
        // console.info("mulitple possibilities for", mainId)
        Object.assign(instructions[id], toAdd);
    } else {
        instructions[id] = toAdd;
    }

};

input.split("\n").filter(Boolean).forEach(line => {
    const [mainId, ...rest] = line.split(" ");
    //rest can be array split by space
    // 0  1  2
    // is at 10379,13888
    
    // 0  1       2 3   4
    // is between E and B

    // 0  1     2    3
    // is +0,-0 from H
    const instruction: Instruction = {
        mainId,
    };
    if (rest.join(" ").startsWith("is at")) {
        const [x, y] = rest[2].split(",").map(Number);
        Object.assign(instruction, {x, y});
    } else if (rest.join(" ").startsWith("is between")) {
        instruction.between = true;
        instruction.betweenA = rest[2];
        instruction.betweenB = rest[4];
        // if a is between b and c
        // then c is at a + Vector(ab)
        // and b is at a + Vector(ca)
        // and Vector(ab) is Negative Vector(ca)
        const instructionRelativeA: Instruction = {
            mainId: instruction.betweenA,
            after: mainId,
            vectorStart: instruction.betweenB,  
        };
        const instructionRelativeB: Instruction = {
            mainId: instruction.betweenB,
            after: mainId,
            vectorStart: instruction.betweenA,  
        };

        addInstruction(instruction.betweenA, instructionRelativeA);
        addInstruction(instruction.betweenB, instructionRelativeB);
    } else {
        const [relativeX, relativeY] = rest[1].split(",").map(Number);
        Object.assign(instruction, {relativeX, relativeY});
        instruction.relativeTo = rest[3];
        // reverse is also true;
        const instructionRelative: Instruction = {
            mainId: instruction.relativeTo,
            relativeTo: mainId,
            relativeX: -relativeX, relativeY: -relativeY,
        };

        addInstruction(instruction.relativeTo, instructionRelative);
    }

    addInstruction(mainId, instruction);
});



const locate = (target, visited=[]) => {
    const instruction = instructions[target];
    if (!instruction) {
        console.warn("could not find", target);
        return [undefined, undefined];
    }
    if (instruction.x !== undefined) {
        return [instruction.x, instruction.y];
    }
    if (instruction.relativeTo !== undefined && !visited.includes(instruction.relativeTo)) {
        const [x, y] = locate(instruction.relativeTo, visited.concat(target));
        if (x !== undefined) {
            instruction.x = instruction.relativeX + x;
            instruction.y = instruction.relativeY + y;
            return locate(target);
        }
    }
    if (instruction.between) { // between
        const [x1, y1] = locate(instruction.betweenA);
        const [x2, y2] = locate(instruction.betweenB);
        if (x1 !== undefined && x2 !== undefined) {
            const x = (x1 + x2) / 2;
            const y = (y1 + y2) / 2;
            Object.assign(instruction, {x, y});
            return locate(target);
        }
    }
    console.warn("could not find adequate info for", target);
    return [undefined, undefined];
    // return instruction;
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
console.log(target);
console.log(shovelLocation);
console.log("X");
console.log(xLocation);
console.log(instructions);
