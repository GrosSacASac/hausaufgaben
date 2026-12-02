import fs from "node:fs";
import url from "node:url";
import path from "node:path";


const __filename = url.fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


const input = fs.readFileSync(`${__dirname}/1input.txt`, 'utf-8');
console.time("Time");
let lines = input.split("\n");

const numberOfId = 3;
const idOccurence = new Map();

lines.forEach(line => {
    if (!line) {
        return;
    }
    if (idOccurence.has(line)) {
        idOccurence.set(line, idOccurence.get(line) + 1);
    } else {
        idOccurence.set(line, 1)
    }
});

const top = [];
const bottom = [];
for (let i = 0; i < numberOfId; i += 1) {
    let maxOccurence = 0;
    let maxId = ``;
    idOccurence.forEach((occurence, id) => {
        if (occurence > maxOccurence) {
            maxOccurence = occurence;
            maxId = id
        }
    });
    idOccurence.delete(maxId);
    top.push([maxId, maxOccurence]);
    let minOccurence = Number.MAX_SAFE_INTEGER;
    let minId = ``;
    idOccurence.forEach((occurence, id) => {
        if (occurence < minOccurence) {
            minOccurence = occurence;
            minId = id
        }
    });
    idOccurence.delete(minId);
    bottom.push([minId, minOccurence]);
}

let total = 1;
let totalb = 1;
top.forEach(([id, idOccurence]) => {
    // console.log(id, idOccurence);
    total *= Number(id);
})
bottom.forEach(([id, idOccurence]) => {
    // console.log(id, idOccurence);
    // totalb = Number(id) * totalb; // same
    totalb *= Number(id);
})
console.timeEnd("Time");
console.log({total, totalb});
