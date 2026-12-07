// import fs from "node:fs";
// import url from "node:url";
// import path from "node:path";


// const __filename = url.fileURLToPath(import.meta.url);
// const __dirname = path.dirname(__filename);


// let input = fs.readFileSync(`${__dirname}/7input.txt`, 'utf-8');
// base example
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
// input that forces to use logic from is between
// let input = `
// A is at 0,0
// D is at 2,0
// SHOVEL is at 10,10

// A is between SHOVEL and X
// `;
// hard input forces to use relative
// let input = `
// A is at 0,0
// B is at 20,00

// A is +170,-160 from X
// X is +99,-99 from SHOVEL
// `;
// hard input simplified ( X A SHOVEL  SHOVEL is 5,5 from A) 
// let input = `
// A is at 0,0
// A is between SHOVEL and X
// SHOVEL is 10,10 from X
// `;
// // hard input simplified 2
let input = `
A is at 0,0
D is at 2,0
X is at 6,0 THIS LINE IS NOT NEEDED TO SOLVE

A is between B and X
D is between B and SHOVEL
X is between D and SHOVEL
`;
console.time("Time");

input = input.trim();

let target = "SHOVEL";


const instructions = {};
// type relativeData = {otherId: string, relativeX?: number, relativeY?: number}
// type Instruction = {
//         mainId?: string,
//         x?:number, y?:number,
//         between?: boolean,
//         betweenA?: string, betweenB?: string,
//         after ?: string, vectorStart ?: string,
//         relativeTo?: Array<relativeData>,
//     }
const addInstruction = (id, instruction) => {
    const toAdd/* : Instruction */ = Object.assign({}, instruction);

    if (Object.hasOwn(instructions, id)) {
        if (Object.hasOwn(instructions[id], "relativeTo") && Object.hasOwn(toAdd, "relativeTo")) {
            toAdd.relativeTo = toAdd.relativeTo.concat(instructions[id].relativeTo);
        }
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
    const instruction/* : Instruction */ = {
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
        const instructionRelativeA/* : Instruction */ = {
            mainId: instruction.betweenA,
            after: mainId,
            vectorStart: instruction.betweenB,  
        };
        const instructionRelativeB/* : Instruction */ = {
            mainId: instruction.betweenB,
            after: mainId,
            vectorStart: instruction.betweenA,  
        };

        addInstruction(instruction.betweenA, instructionRelativeA);
        addInstruction(instruction.betweenB, instructionRelativeB);
    } else {
        const [relativeX, relativeY] = rest[1].split(",").map(Number);
        const relativeToData = {otherId: rest[3], relativeX, relativeY};
        instruction.relativeTo = [relativeToData];
        // reverse is also true;
        const relativeToDataReverse = {otherId: mainId, relativeX: -relativeX, relativeY: -relativeY};
        const instructionRelative/* : Instruction */ = {
            mainId: rest[3],
            relativeTo: [relativeToDataReverse],
        };

        addInstruction(rest[3], instructionRelative);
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
    if (instruction.relativeTo !== undefined) {
        for (let i = 0; i < instruction.relativeTo.length; i+=1) {
            const relativeData = instruction.relativeTo[i];
            const {otherId, relativeX, relativeY} = relativeData;
            if (!visited.includes(otherId)) {
                const [x, y] = locate(otherId, visited.concat(target));
                if (x !== undefined) {
                    instruction.x = relativeX + x;
                    instruction.y = relativeY + y;
                    return locate(target);
                }
            }
        }
    }
    if (instruction.between && !visited.includes(instruction.betweenA) && !visited.includes(instruction.betweenB)) { // between
        const [x1, y1] = locate(instruction.betweenA, visited.concat(target));
        const [x2, y2] = locate(instruction.betweenB, visited.concat(target));
        if (x1 !== undefined && x2 !== undefined) {
            const x = (x1 + x2) / 2;
            const y = (y1 + y2) / 2;
            Object.assign(instruction, {x, y});
            return locate(target);
        }
    }
    if (instruction.after && !visited.includes(instruction.vectorStart) && !visited.includes(instruction.after)) {
        const [x1, y1] = locate(instruction.vectorStart, visited.concat(target));
        const [x2, y2] = locate(instruction.after, visited.concat(target));
        if (x1 !== undefined && x2 !== undefined) {
            const x = x2 + x2 - x1;
            const y = y2 + y2 - y1;
            Object.assign(instruction, {x, y});
            return locate(target);
        }

    }
    console.warn("could not find adequate info for", target);
    return [undefined, undefined];
    // return instruction;
};

export {locateNext, instructions};
const locateNext = (target, visited=[], progressCallback) => {
    const instruction = instructions[target];
    if (!instruction) {
        console.warn("could not find", target);
        return [undefined, undefined];
    }
    if (instruction.x !== undefined) {
        return [instruction.x, instruction.y];
    }
    if (instruction.relativeTo !== undefined) {
        for (let i = 0; i < instruction.relativeTo.length; i+=1) {
            const relativeData = instruction.relativeTo[i];
            const {otherId, relativeX, relativeY} = relativeData;
            if (!visited.includes(otherId)) {
                const [x, y] = locateNext(otherId, visited.concat(target), progressCallback);
                if (x !== undefined) {
                    instruction.x = relativeX + x;
                    instruction.y = relativeY + y;
                    return progressCallback(target, instruction);
                }
            }
        }
    }
    if (instruction.between && !visited.includes(instruction.betweenA) && !visited.includes(instruction.betweenB)) { // between
        const [x1, y1] = locateNext(instruction.betweenA, visited.concat(target), progressCallback);
        const [x2, y2] = locateNext(instruction.betweenB, visited.concat(target), progressCallback);
        if (x1 !== undefined && x2 !== undefined) {
            const x = (x1 + x2) / 2;
            const y = (y1 + y2) / 2;
            Object.assign(instruction, {x, y});
            return progressCallback(target, instruction);
        }
    }
    if (instruction.after && !visited.includes(instruction.vectorStart) && !visited.includes(instruction.after)) {
        const [x1, y1] = locateNext(instruction.vectorStart, visited.concat(target), progressCallback);
        const [x2, y2] = locateNext(instruction.after, visited.concat(target), progressCallback);
        if (x1 !== undefined && x2 !== undefined) {
            const x = x2 + x2 - x1;
            const y = y2 + y2 - y1;
            Object.assign(instruction, {x, y});

            return progressCallback(target, instruction);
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

// const shovelLocation = format(locate(target));
// const xLocation = format(locate("X"));

// console.timeEnd("Time");
// console.log(target);
// console.log("============");
// console.log(shovelLocation);
// console.log("X");
// console.log("============");
// console.log(xLocation);
// console.log(instructions);
