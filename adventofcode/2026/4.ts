import fs from "node:fs";
import url from "node:url";
import path from "node:path";


const __filename = url.fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


// const input = fs.readFileSync(`${__dirname}/4input.txt`, 'utf-8');
const input = `
rgbrgbrgbr
?rv
o??v???y
??bg?v??
??b?????
???
`;
console.time("Time");

const ANY = "?";

let total = 0;

const findPattern = (barcode: string[]) => {
    if (barcode.every((c: string) => {return c === ANY})) {
        return "a";
    }
    let shortestPattern = "";
    let lookingForPattern = true;
    let position = 0;
    while (lookingForPattern) {
        if (barcode[position] === ANY) {
            let potential = ANY;
            let i = 0;
            while (potential === ANY && i < barcode.length) {
                potential = barcode.at(-i);
                i += 1;
            }
            if (potential === ANY) {
                throw "wrong state ?"
            }
            shortestPattern += potential;
            position += 1;
        } else {
            shortestPattern += barcode[position % barcode.length];
            position += 1;
        }
        const patternLength = shortestPattern.length;
        if (patternLength > barcode.length) {
            console.log("wrong pattern");
            console.log(shortestPattern);
            break;
        }
        lookingForPattern = !barcode.every((character, i) => {
            return (
                barcode[i] === ANY ||
                barcode[i] === shortestPattern[i%patternLength]
            );
        })
    }
    return shortestPattern;
}
input.split("\n").filter(Boolean).forEach(line => {
    const barcode = Array.from(line);
    const shortestPattern = findPattern(barcode)
    console.log(shortestPattern.length, shortestPattern);
    total += shortestPattern.length;

});





let totalb = 1;




console.timeEnd("Time");
console.log({total, totalb});
