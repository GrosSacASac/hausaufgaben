import {  } from "./utils.js";
import fs from "node:fs";
import url from "node:url";
import path from "node:path";


const __filename = url.fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const input = fs.readFileSync(`${__dirname}/11input.txt`, 'utf-8');

// const software = input;
const software = `
acc = acc + 48 if acc < 460
acc = 1538 - acc
acc = 2109 - acc if acc > 1055
acc = acc + 513
acc = acc + -8 if acc > 1554
acc = 3937 - acc
acc = 4773 - acc if acc > 2385
acc = acc + 1 if acc > 2380
acc = 4765 - acc if acc < 2382
acc = acc + -1 if acc < 2384
acc = 4769 - acc if acc < 2385
acc = acc + -359
`;

type Instruction = {
    accMultiplier,
    added,
    condition,
    bigger,
    compareWith,
}
const instructions:Array<Instruction> = software.trim().split("\n").filter(Boolean).map(line => {
    const tokens = line.replace("acc = ", "").split(" ");
    let added;
    let accMultiplier = 1
    if (tokens[0] === "acc") {
        added = tokens[2];
    } else {
        added = tokens[0];
        accMultiplier = -1;
    }
    added = Number(added);
    let condition = false;
    let compareWith = 0;
    let bigger;
    if (tokens.length > 3) {
        condition = true;
        bigger = tokens[5] === ">";
        compareWith = Number(tokens[6]);
    }
    return {
        accMultiplier,
        added,
        condition,
        bigger,
        compareWith,
    };
});

const runInstructions = (initialValue=2026, instructions) => {
    let value = initialValue;
    instructions.forEach(instruction => {
        const {
            accMultiplier,
            added,
            condition,
            bigger,
            compareWith,
        } = instruction;

        // console.log(instruction);
        // console.log(value);
        if (condition) {
            let conditionFailed;
            if (bigger) {
                conditionFailed = !(value > compareWith);
            } else {
                conditionFailed = !(value < compareWith);
            }
            if (conditionFailed) {
                return;
            }
        }

        value = accMultiplier * value + added;
    });
    return value;
};
const part2Naive = (target=2026, instructions) => {
    let hits = 0;
    for (let i = -(10**4); i < 10**4; i += 1) {
        hits += Number(runInstructions(i, instructions) === target);
    }
    return hits;
};


/* try solve py running instruction backwards
acc + 50 = 2026
solved by acc=2026-50=1976
50 - acc = 2026
solved by acc=-(2026-50)

acc + 50 = 2026 if acc < 2000
solved by 1976 (see above) and 2026
*/

const part2Reverse = (target=2026, instructions: Array<Instruction>) => {
    let hits = 0;
    instructions.reverse();
    let initialValueRanges = [target];
    instructions.forEach(instruction => {
        const {
            accMultiplier,
            added,
            condition,
            bigger,
            compareWith,
        } = instruction;

        const tempCopy = initialValueRanges.slice();
        initialValueRanges = initialValueRanges.map(initialValue => {
            return accMultiplier * (initialValue - added);
        }).filter(x => {
            return x !== Infinity;
        });

        if (condition) {
            if (bigger) {
                initialValueRanges.push(...tempCopy.filter(initialValue => {
                    return !(initialValue > compareWith);
                }));
            } else {
                initialValueRanges.push(...tempCopy.filter(initialValue => {
                    return !(initialValue < compareWith);
                }));
            }            
        }
        hits+=1; //todo
        // console.log(instruction)
    });

    console.log("confirm ?");
    initialValueRanges.forEach(initialValue => {
        const reordered = instructions.reverse();
        // console.log(2026 === runInstructions(initialValue, reordered));
        console.log(initialValue," ==> %%% ===>", runInstructions(initialValue, reordered));
    });
    // return initialValueRanges.length;//todo
};

// console.log(runInstructions(2026, instructions)); // part 1
// console.log(part2Naive(2026, instructions));
// part2Reverse(2026, [instructions[3]]); // reverse positive
// part2Reverse(2026, [instructions[1]]); // reverse negative
// part2Reverse(2026, [instructions[3], instructions[1]]); // reverse negative and positive
// part2Reverse(2026, [instructions[3], instructions[1]]); // reverse negative and positive
part2Reverse(2026, [
    // {
    //   accMultiplier: 1,
    //   added: 50,
    //   condition: false,
    //   bigger: false,
    //   compareWith: 2000,
    // },
    {
    accMultiplier: 1,
    added: 50,
    condition: true,
    bigger: false,
    compareWith: 2000,
    },
]); // conditional
