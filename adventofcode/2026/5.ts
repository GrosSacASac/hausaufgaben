import fs from "node:fs";
import url from "node:url";
import path from "node:path";


const __filename = url.fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


let input = fs.readFileSync(`${__dirname}/5input.txt`, 'utf-8');
console.time("Time");

input = input.trim();

const PRESSES = 3;
//commands
const APPEND = (buttonValue, v: number):number => {
    return Number(`${v}${buttonValue}`);
};
const MULTIPLY = (buttonValue, v: number):number => {
    return buttonValue * v;
};
const DIVIDE = (buttonValue, v: number):number => {
    return Math.trunc(v/buttonValue);
};
const REPLACE = (buttonValue, otherButtonValue, v: number):number => {
    return Number(
        String(v).replaceAll(
            String(buttonValue),
            String(otherButtonValue)
        )
    );
};
const OCTAL = (v: number):number => {
    // return parseInt(String(v), 8); reverse
    return Number(v.toString(8));
};
const BACK_SPACE = (v: number):number => {
    return Number(String(v).slice(0, -1));
};

const getCommandsFromInput = (input: string) => {
    const commands = [BACK_SPACE, OCTAL]; // assume always in
    input = input.replaceAll("[bksp]", "");
    input = input.replaceAll("[oct]", "");
    const extractionMethods = [
        extractMultiplyCommandFromInput,
        extractDivisionCommandFromInput,
        extractReplaceCommandFromInput,
        extractAppendCommandFromInput,// do this last as other numbers will be removed from input
    ];
    extractionMethods.forEach(extractor => {
        const [newCommands, newInput] = extractor(input);
        commands.push(...newCommands);
        input = newInput;
    });
    // console.log(input);
    return commands;
};

const collectNumbers = (input, startPosition) => {
    let j = startPosition;
    let currentCharacter = input[j];
    let numberString = ``;
    while (Number.isFinite(Number(currentCharacter))) {
        numberString = `${numberString}${currentCharacter}`;
        j += 1;
        currentCharacter = input[j];
    }
    return numberString;
};

const extractMultiplyCommandFromInput = (input) => {
    const commands = [];
    let found = true;
    while(found) {
        // [*A]
        let i = input.indexOf("*");
        if (i === -1) {
            break;
        }
        const numberString = collectNumbers(input, i+1)
        const startExtract = i - 1;
        const endExtract = i + 2 + numberString.length;
        input = `${input.slice(0, startExtract)}${input.slice(endExtract)}`;
        commands.push(MULTIPLY.bind(undefined, Number(numberString)));
    }

    return [commands, input];
    
};
const extractDivisionCommandFromInput = (input) => {
    const commands = [];
    let found = true;
    while(found) {
        // [/A]
        let i = input.indexOf("/");
        if (i === -1) {
            break;
        }
        const numberString = collectNumbers(input, i+1)
        const startExtract = i - 1;
        const endExtract = i + 2 + numberString.length;
        input = `${input.slice(0, startExtract)}${input.slice(endExtract)}`;
        commands.push(DIVIDE.bind(undefined, Number(numberString)));
    }

    return [commands, input];
};
const extractAppendCommandFromInput = (input: string) => {
    const commands = [];
    let found = true;
    while(found) {
        // [A]
        let i = input.search(/\d+/);
        if (i === -1) {
            break;
        }
        const numberString = collectNumbers(input, i);
        const startExtract = i-1;
        const endExtract = i + 1 + numberString.length;
        input = `${input.slice(0, startExtract)}${input.slice(endExtract)}`;
        commands.push(APPEND.bind(undefined, Number(numberString)));
    }

    return [commands, input];
    
};
const extractReplaceCommandFromInput = (input) => {
    const commands = [];
    let found = true;
    while(found) {
        let i = input.search(/\d+->/);
        if (i === -1) {
            break;
        }
        const numberString = collectNumbers(input, i);
        const secondNumberString = collectNumbers(input, i+2+numberString.length);
        const startExtract = i - 1;
        const endExtract = i + 3 + secondNumberString.length + numberString.length;
        input = `${input.slice(0, startExtract)}${input.slice(endExtract)}`;
        commands.push(REPLACE.bind(undefined, Number(numberString), Number(secondNumberString)));
    }

    return [commands, input];
    
};


let total = 0;

const reachableNumber = (commands) => {
    let reachable: Set<number> = new Set([0]);
    for (let step = 0; step < PRESSES; step += 1) {
        // creates subset to avoid
        // problem if we add to reachable while inside the forEach it might continue for ever
        // todo compare with for of loop
        const temp: Set<number> = new Set()
        reachable.forEach(current => {
            commands.forEach(command => {
                const result = command(current);
                // reachable.add(result); // RangeError: Set maximum size exceeded
                temp.add(result);
            });
        });
        reachable = reachable.union(temp);
    }
    return reachable;
};


const reachableNumberPart2 = (commands) => {
    let reachable: Set<number> = new Set([0]);
    let growth = true;
    while (growth) {
        const temp: Set<number> = new Set();
        growth = false;
        reachable.forEach(current => {
            commands.forEach(command => {
                const result = command(current);
                if (!reachable.has(result) && result < 10000) {
                    growth = true;
                    temp.add(result);
                }
            });
        });
        reachable = reachable.union(temp);
    }
    return reachable;
};
let totalb = 0;
const commands = getCommandsFromInput(input);
const reachables = reachableNumber(commands);
const reachablesPart2 = reachableNumberPart2(commands);

for (const number of reachables) {
    total += number;
}

for (const number of reachablesPart2) {
    totalb += number;
}



console.timeEnd("Time");
// 37434388 too low
console.log({total, totalb, });
