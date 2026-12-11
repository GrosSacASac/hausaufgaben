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


const instructions = software.trim().split("\n").filter(Boolean).map(line => {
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

const runInstructions = (initialValue=2026) => {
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
const part2Naive = (target=2026) => {
    let hits = 0;
    for (let i = -(10**4); i < 10**4; i += 1) {
        hits += Number(runInstructions(i) === target);
    }
    return hits
};

console.log(runInstructions()); // part 1
console.log(part2Naive());