import fs from "node:fs";
import url from "node:url";
import path from "node:path";


const __filename = url.fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


const input = fs.readFileSync(`${__dirname}/4input.txt`, 'utf-8');
// const input = `
// rgbrgbrgbr
// ?rv

// o??v???y
// // okyvo
// // ovyvo

// ??bg?v??
// ??b?????
// ???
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
            barcode[i] === ANY ||
            barcode[i] === pattern[i%pattern.length]
        );
    })
}
input.split("\n").filter(Boolean).forEach(line => {
    const barcode = Array.from(line);
    if (barcode[0] === "/") {
        return;
    }
    const shortestPattern = findPattern(barcode);
    console.log(shortestPattern.length, shortestPattern);
    total += shortestPattern.length;

});





let totalb = 1;




console.timeEnd("Time");
console.log({total, totalb});
