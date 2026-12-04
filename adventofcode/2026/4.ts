import fs from "node:fs";
import url from "node:url";
import path from "node:path";


const __filename = url.fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


const input = fs.readFileSync(`${__dirname}/4input.txt`, 'utf-8');
// const input = `
// rro???g?g?????r
// `;
// const input = `
// rro??
// ?g
// ?g???
// ??r?????
// ??g?
// ??
// yy?v?o
// ???v
// b?g??
// ?y??v?or
// ????r?o
// ??
// ?????
// ?r??v?r
// `;
console.time("Time");

const ANY = "?";

let total = 0;

const findPattern = (barcode: string[], shortestPattern="") => {
    if (barcode.every((c: string) => {return c === ANY})) {
        return "a";
    }
    const letters = new Set(barcode);
    letters.delete(ANY);
    let position = shortestPattern.length;
    while (!doesPatternMakeBarcode(barcode, shortestPattern)) {
        if (barcode[position] === ANY) {
            
            position += 1;
            let shortest;
            let minLength = Number.MAX_SAFE_INTEGER
            letters.forEach(letter => {

                const potential = findPattern(barcode, `${shortestPattern}${letter}`);
                if (potential && potential.length < minLength) {
                    minLength = potential.length;
                    shortest = potential;
                }
            });
            shortestPattern = shortest;
        } else {
            shortestPattern += barcode[position % barcode.length];
            position += 1;
        }
        const patternLength = shortestPattern.length;
        // if (patternLength > barcode.length) {
        //     console.log("wrong pattern");
        //     console.log(shortestPattern);
        //     return false;
        // }
    }
    return shortestPattern;
};

const doesPatternMakeBarcode = (barcode, pattern) => {
    return barcode.every((character, i) => {
        return (
            character === ANY ||
            character === pattern[i%pattern.length]
        );
    })
};

input.split("\n").filter(Boolean).forEach(line => {
    const barcode = Array.from(line);
    if (barcode[0] === "/") {
        return;
    }
    const shortestPattern = findPattern(barcode);
    // console.log(shortestPattern.length, shortestPattern);
    total += shortestPattern.length;

});

const findPatternAlt = (barcode) => {
    if (barcode.every((c: string) => {return c === ANY})) {
        return "a";
    }
    // const letters = new Set(barcode);
    // letters.delete(ANY);
    let shortestPattern = [];
    let anyPositions = [];
    let position = shortestPattern.length;
    const findMatchingLetter = (startPosition): string => {
        let i = 0;
        let letter = "a";
        let found = false;
        while (barcode.length > startPosition + shortestPattern.length * (i+1)) {
            i += 1;
            const potentialLetter = barcode[startPosition + shortestPattern.length * i];
            if (potentialLetter === ANY) {
                continue;
            } else if (!found) {
                letter = potentialLetter;
                found = true;
                //rrorrvg!groyy!rv
                //rrovbrgogryybvro
            } else {
                if (letter === potentialLetter) {
                    continue; // continue to check every letter in that pattern length
                } else {
                    found = false;
                    break;
                }
            }
        }
        if (found) {
            return letter;
        }
        return "!"; // there is no matching // try a different pattern length
    };
    while (!doesPatternMakeBarcode(barcode, shortestPattern.join(""))) {
        if (barcode[position] === ANY) {
            anyPositions.push(position);
            // barcode="abc?dddabcf"
            // pattern="abcaddd"
            shortestPattern.push(findMatchingLetter(position));
            
        } else {
            shortestPattern.push(barcode[position]);
        }
        anyPositions.forEach(pos => {
            shortestPattern[pos] = findMatchingLetter(pos);

        });
        position += 1;
        // const patternLength = shortestPattern.length;
        // if (patternLength > barcode.length) {
        //     console.log("wrong pattern");
        //     console.log(shortestPattern);
        //     return false;
        // }
        // console.log("trying", shortestPattern.join(""));
    }
    return shortestPattern.join("");    
}

const giantLine = input.split("\n").filter(Boolean).join("");
const barcode = Array.from(giantLine);

const shortestPattern = findPatternAlt(barcode);
// console.log(shortestPattern.length, shortestPattern);
const totalb = shortestPattern.length;




console.timeEnd("Time");
console.log({total, totalb});
