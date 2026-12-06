import fs from "node:fs";
import url from "node:url";
import path from "node:path";


const __filename = url.fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


let input = fs.readFileSync(`${__dirname}/6input.txt`, 'utf-8');
// let input = `
// 7-8
// 6-9,8
// 1-4,6
// 5-7,6,2
// 9-2,4
// 3-1
// 8-3
// `; 
console.time("Time");

input = input.trim();

let total = 0, totalb = 0;

class Light {
    constructor (id) {
        this.id = (id);
        this.connections = [];
        this.x = undefined;
        this.y = undefined;
    }

    addConnection (light) {
        if (this.connections.includes(light)) {
            return;
        }
        this.connections.push(light);
    }
}

const all = [];
const getOrCreateLight = (id) => {
    const existingLight =  all.find(light => {
        return light.id === id;
    });
    if (existingLight) {
        return existingLight;
    }
    const light = new Light(id);
    all.push(light);
    return light;
};

input.split("\n").filter(Boolean).forEach(line => {
    const [mainId, rest] = line.split("-");
    const otherIds = eval(`[${rest}]`);
    const mainLight = getOrCreateLight(Number(mainId));
    otherIds.forEach(otherId => {
        const otherLight = getOrCreateLight(otherId);
        mainLight.addConnection(otherLight);
        otherLight.addConnection(mainLight);
    })
});

// the light at the center is the one that requires the least amount of jumps to
// have named all other lights
const getCenterLight = (lights) => {
    let leastJumps = Number.MAX_SAFE_INTEGER;
    let centerLightId = 0;
    lights.forEach(light => {
        const jumpsRequired = jumpsNeededToIterateOverEveryLight(light, all);
        if (jumpsRequired < leastJumps) {
            leastJumps = jumpsRequired;
            centerLightId = light.id;
        }
    });
    return centerLightId;
};


const jumpsNeededToIterateOverEveryLight = (light, lights) => {
    let visited = new Set(light.connections);
    let lastVisited = new Set(visited);
    let jumps = 1;
    while (visited.size < lights.length) {
        let temp = new Set();
        lastVisited.forEach(light => {
            temp = temp.union(new Set(light.connections));
        });
        lastVisited = temp;
        visited = visited.union(lastVisited);
        jumps += 1;
    }
    return jumps;
};


const jumpsNeededToReachLight = (light, lightb, lights) => {
    let visited = new Set(light.connections);
    let lastVisited = new Set(visited);
    let jumps = 1;
    while (visited.size < lights.length && !visited.has(lightb)) {
        let temp = new Set();
        lastVisited.forEach(light => {
            temp = temp.union(new Set(light.connections));
        });
        lastVisited = temp;
        visited = visited.union(lastVisited);
        jumps += 1;
    }
    return jumps;
};

const setCoordinate123 = () => {
    Object.assign(getOrCreateLight(1), {x:47, y:30})
    Object.assign(getOrCreateLight(2), {x:29, y:59})
    Object.assign(getOrCreateLight(3), {x:56, y:35})
};

const possibleCoordinates = (x, y, distance) => {
    const possibilities = new Set();
    [-1, 1].forEach(directionX => {
        [-1, 1].forEach(directionY => {
            for (let i = 0; i <= distance; i += 1) {
                const destinationX = x + directionX * (distance - i);
                const destinationY = y + directionY * i;
                possibilities.add(`${destinationX},${destinationY}`);
            }
        });
    });
    return possibilities;
};

setCoordinate123();

// const centerLight = getCenterLight(all); // part 1


// console.log("======================");
const distance1to2026 = jumpsNeededToReachLight(getOrCreateLight(1),getOrCreateLight(2026), all);
// console.log(distance1to2026);
const possibleCoordinates1to2026 = possibleCoordinates(
    getOrCreateLight(1).x,
    getOrCreateLight(1).y,
    distance1to2026,
);
const distance2to2026 = jumpsNeededToReachLight(getOrCreateLight(2),getOrCreateLight(2026), all);
// console.log(distance2to2026);
const possibleCoordinates2to2026 = (possibleCoordinates(
    getOrCreateLight(2).x,
    getOrCreateLight(2).y,
    distance2to2026,
));
const distance3to2026 = jumpsNeededToReachLight(getOrCreateLight(3),getOrCreateLight(2026), all);
// console.log(distance3to2026);
const possibleCoordinates3to2026 = (possibleCoordinates(
    getOrCreateLight(3).x,
    getOrCreateLight(3).y,
    distance3to2026,
));
// console.log(possibleCoordinates1to2026);
// console.log("======================");
// console.log(possibleCoordinates2to2026);
// console.log("======================");
// console.log(possibleCoordinates3to2026);
// console.log("======================");
const solutionB = (possibleCoordinates3to2026.intersection(possibleCoordinates2to2026).intersection(possibleCoordinates1to2026));
// 4 possibilities (45,36 is correct)
console.timeEnd("Time");
console.log(solutionB);
// console.log(jumpsNeededToIterateOverEveryLight(all[2], all));
// console.log(centerLight);
