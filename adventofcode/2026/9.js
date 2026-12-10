import fs from "node:fs";
import url from "node:url";
import path from "node:path";


const __filename = url.fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const input = fs.readFileSync(`${__dirname}/9input.txt`, 'utf-8');
const maze = `
....
.-..
`;
// const maze = `
// ...#..
// ......
// F...F.
// L..7..
// ......
// ...#..
// `;


// const maze = `
// ...
// .#.
// ...
// `;

// const maze = `
// ..........
// .|.F..|...
// ..|....-..
// ...L.F-..J
// L...#...-.
// .....-...|
// ..7#L..|..
// |.........
// ..||..-.-.
// ..........`;

// const maze = input;
const obstruct = "#";
const damaged = ".";
const traces = {
    "|": [[0, -1], [0, +1]],
    "-": [[-1, 0], [+1, 0]],
    "F": [[0, +1], [+1, 0]],
    "7": [[0, +1], [-1, 0]],
    "L": [[0, -1], [+1, 0]],
    "J": [[0, -1], [-1, 0]],
};
const traceList = Object.keys(traces);

const tracesPrintBase = {
    "|": 2,
    "-": 3,
    "F": 5,
    "7": 7,
    "L": 11,
    "J": 13,
};

const initialMaze2D = maze.trim().split("\n").filter(Boolean).map(line => {
    return Array.from(line);
});

const mapOverMaze = (maze, mapper) => {
    return maze.map((line, y) => {
        return line.map((c, x) => {
            return mapper(c, x, y, maze);
        });
    });
};

const mapOverMazeWhileChanges = (maze, mapper) => {
    let temp = maze;
    let changes = true;
    while (changes) {
        changes = false;
        temp = temp.map((line, y) => {
            return line.map((c, x) => {
                if (changes) {
                    return c;
                }
                const singularChange = mapper(c, x, y, temp);
                if (singularChange !== c) {
                    changes = true;
                }
                return singularChange;
            });
        });
    }
    return temp;
};

// returns obstructed for out of bound instead of error
const getSafe = (x, y, maze) => {
    if (x < 0 || x >= maze[0].length || y < 0 || y >= maze.length) {
        return obstruct;
    }
    return maze[y][x];
};

const openCosts = [];
const fillGap = (c, x, y, maze) => {
    if (c !== damaged) {
        return c;
    }
    let potential = [];
    let strongPotential;
    Object.entries(traces).forEach(([symbol, openings]) => {
        let everyAdjacentOpeningIsTrace = true;
        if (openings.every(([plusX, plusY]) => {
            const adjacent = getSafe(x + plusX, y + plusY, maze);
            if (!traceList.includes(adjacent)) {
                everyAdjacentOpeningIsTrace = false;
            }
            if (adjacent === obstruct) {
                return false;
            }
            if (adjacent === damaged) {
                return true;
            }
            if (adjacent === "?") { // multiple possibilities
                return true;
            }
            if (adjacent === "%") {
                return true;
            }
            return (traces[adjacent].some(([minusX, minusY]) => {
                return (minusX + plusX === 0) && (minusY + plusY === 0);
            }));
        })) {
            if (everyAdjacentOpeningIsTrace) {
                strongPotential = symbol
            }
            potential.push(symbol);
        }
    });
    if (strongPotential) {
        return strongPotential;
    }
    if (potential.length === 1) {
        return potential[0];
    } else if (potential.length > 1) {
        return "." // ?
    }
    return "."; // %
};


const printTime = (shape, x, y) => {
    const base = tracesPrintBase[shape];
    const tilesBetweenTopEdge = y;
    const tilesBetweenLeftEdge = Math.max(0, x );
    const positionFactor = 1 + tilesBetweenTopEdge + 1000 * tilesBetweenLeftEdge;
    return base * positionFactor;
};

const addToCosts = (c, x, y) => {
    if (traceList.includes(c)) {
        openCosts.push([c, x, y]);
    }
}
const newMaze = mapOverMazeWhileChanges(initialMaze2D, fillGap)
mapOverMaze(newMaze, addToCosts);


let total = 0;

openCosts.forEach((info) => {
    total += printTime(...info);
});

// console.log(initialMaze2D);
console.log(newMaze);
// console.log(printTime("J", 2, 25))
console.log(total); // 8032178477

