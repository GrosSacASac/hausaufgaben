import {  } from "./utils.js";
import fs from "node:fs";
import url from "node:url";
import path from "node:path";


const __filename = url.fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const input = fs.readFileSync(`${__dirname}/11input.txt`, 'utf-8');

const software = input;
// const software = `
// acc = acc + 48 if acc < 460
// acc = 1538 - acc
// acc = 2109 - acc if acc > 1055
// acc = acc + 513
// acc = acc + -8 if acc > 1554
// acc = 3937 - acc
// acc = 4773 - acc if acc > 2385
// acc = acc + 1 if acc > 2380
// acc = 4765 - acc if acc < 2382
// acc = acc + -1 if acc < 2384
// acc = 4769 - acc if acc < 2385
// acc = acc + -359
// `;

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

acc + 50 = 2026 if acc > 2000
not solvable. if acc is above 2000 then + 50 will also make it above 2050 which is not 2026
if not > 2000 then it not change , which means it is not 2026
does this ever happen in input ?

acc + 50 = 2026 if acc > 2050
solved by 2026
not solvable 
if 
acc + 50 = 2051 if acc > 2050
acc - 50 = 2049 if acc < 2050

*/

const part2Reverse = (target=2026, instructions: Array<Instruction>) => {
    let hits = 0;
    
    let initialValueRanges = new Set([target]);
    for (let i = instructions.length - 1; i >= 0; i -= 1) {
        const instruction = instructions[i];
        const {
            accMultiplier,
            added,
            condition,
            bigger,
            compareWith,
        } = instruction;

        const tempCopy = new Set(initialValueRanges);
        initialValueRanges.forEach(x => {
            if (!condition) {
                return;
            }
            if (added !== 0) {
                let potentitalPreviousValue = accMultiplier * (x - added);
                if (bigger && potentitalPreviousValue <= compareWith) {
                    return initialValueRanges.delete(x);
                }
                if (bigger  && x >= potentitalPreviousValue  && potentitalPreviousValue <= compareWith) {
                    return initialValueRanges.delete(x);
                }
                if (!bigger && x <= potentitalPreviousValue  && potentitalPreviousValue >= compareWith) {
                    return initialValueRanges.delete(x);
                }
                if (!bigger && potentitalPreviousValue >= compareWith) {
                    return initialValueRanges.delete(x);
                }
                // if (!bigger && x < compareWith && x <= potentitalPreviousValue) {
                //     return false;
                // }
            }
        });
        const temp:Set<number> = new Set();
        initialValueRanges.forEach(initialValue => {
            temp.add(accMultiplier * (initialValue - added));
        });
        initialValueRanges = temp;

        if (condition) {
            if (bigger) {
                tempCopy.forEach(initialValue => {
                    if (initialValue <= compareWith) {
                        initialValueRanges.add(initialValue);
                    };
                });
            } else {
                tempCopy.forEach(initialValue => {
                    if (initialValue >= compareWith) {
                        initialValueRanges.add(initialValue);
                    };
                });
            }     
        }
        // console.log(Array.from(initialValueRanges));
        // if (i - instructions.length < -16) {
        //     throw Error("")
        // }
    };

    console.log("confirm reaching ?", target);
    Array.from(initialValueRanges).sort((a, b) => {
        return a - b;
    }).forEach(initialValue => {
        // console.log(2026 === runInstructions(initialValue, reordered));
        console.log(initialValue," ==> %%% ===>", runInstructions(initialValue, instructions));
        hits -= Number(!Object.is(target,runInstructions(initialValue, instructions)));
    });
    console.log("wrongs", Math.abs(-hits));
    return initialValueRanges.size + hits;
};


const part2ReverseSingle = (target=2026, instructions: Array<Instruction>) => {
    const branchedOut = new Set();
    const finalSolutions = new Set();
    const leftToSolve = [[instructions.length - 1, target]];
    while (leftToSolve.length > 0) {
        const solving = leftToSolve.pop();
        const [start, target] = solving;
        let value = target;
        let solvable = true;
        for (let i = start; i >= 0; i -= 1) {
            solvable = false;
            const instruction = instructions[i];
            const {
                accMultiplier,
                added,
                condition,
                bigger,
                compareWith,
            } = instruction;

            if (condition) {
                if (bigger) {
                    if (value <= compareWith) {
                        if (!branchedOut.has(i-1)) {
                            branchedOut.add(i-1);
                            leftToSolve.push([i - 1, value]);
                        }
                    }
                } else {
                    if (value >= compareWith) {
                        if (!branchedOut.has(i-1)) {
                            branchedOut.add(i-1);
                            leftToSolve.push([i - 1, value]);
                        }
                    }
                } 
                let potentitalPreviousValue = accMultiplier * (value - added);
                if (bigger && potentitalPreviousValue <= compareWith) {
                    break;
                }
                if (bigger && value >= potentitalPreviousValue  && potentitalPreviousValue <= compareWith) {
                    break;
                }
                if (!bigger && value <= potentitalPreviousValue  && potentitalPreviousValue >= compareWith) {
                    break;
                }
                if (!bigger && potentitalPreviousValue >= compareWith) {
                    break;
                }
            }
        
            value = (accMultiplier * (value - added));
            
            // console.log(Array.from(initialValueRanges));
            // if (i - instructions.length < -16) {
            //     throw Error("")
            // }
            solvable = true;
        };
        if (solvable) {
            if (finalSolutions.size < 10000000) {

                finalSolutions.add(value);
            } 
        }
    
        
    }
    return finalSolutions.size;
};
// console.log(runInstructions(2026, instructions)); // part 1
// console.log(part2Naive(2026, instructions));
const possibilities = part2ReverseSingle(2026, instructions);
// console.log(260,possibilities);
// console.log(260,part2Reverse(2026, instructions));
// part2Reverse(2026, [instructions[3]]); // reverse positive
// part2Reverse(2026, [instructions[1]]); // reverse negative
// part2Reverse(2026, [instructions[3], instructions[1]]); // reverse negative and positive
// part2Reverse(2026, [instructions[3], instructions[1]]); // reverse negative and positive

//  console.log("=====");
console.log(part2ReverseSingle(0, 
[
    {
        accMultiplier: 1,
        added: 1,
        condition: false,
        bigger: true,
        compareWith: 0,
    },
    {
        accMultiplier: 1,
        added: 1,
        condition: false,
        bigger: true,
        compareWith: 0,
    },
    {
        accMultiplier: 1,
        added: 1,
        condition: false,
        bigger: true,
        compareWith: 0,
    },
    {
        accMultiplier: 1,
        added: -10,
        condition: true,
        bigger: true,
        compareWith: 9,
    },
]
));
// console.log(
// runInstructions(-1, [
//         {
//         accMultiplier: 1,
//         added: 1,
//         condition: false,
//         bigger: true,
//         compareWith: 0,
//     }
//     ]))