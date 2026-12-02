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
}

let total = 1;
top.forEach(([id, idOccurence]) => {
    // console.log(id, idOccurence);
    total *= Number(id);
})
console.timeEnd("Time");
console.log(total);
