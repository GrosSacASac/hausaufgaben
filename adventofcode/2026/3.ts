import fs from "node:fs";
import url from "node:url";
import path from "node:path";


const __filename = url.fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


const input = fs.readFileSync(`${__dirname}/3input.txt`, 'utf-8');
// const input = `
// #######
// #######
// #######
// #######
// #######
// #######
// #######
// `;
console.time("Time");


const lines = input.split("\n").filter(Boolean);
const grid = [];
const TREE = "#";

lines.forEach(line => {
    grid.push(Array.from(line));
});


const isSquareDownRight = function (grid, width, height, x, y, sizeSide) {
    if (grid[y][x] !== TREE) {
        return false;
    }
    if (x + sizeSide >= width || y + sizeSide >= height) {
        // out of bounds
        return false;
    }
    
    return Boolean(
        grid[y+sizeSide][x] === TREE &&
        grid[y][x+sizeSide] === TREE &&
        grid[y+sizeSide][x+sizeSide] === TREE
    );
};

const isSquareAngle = function (grid, width, height, x, y, sizeSide, anglePoint) {
    if (grid[y][x] !== TREE || sizeSide === 1 || anglePoint === 0) {
        return false;
    }
    if (x + sizeSide - anglePoint >= width || y + sizeSide >= height) {
        // out of bounds
        return false;
    }
    if (y+sizeSide- anglePoint >= height) {
        // out of bounds
        return false;
    }
    // todo more out of bounds checks we could do ?

    return Boolean(
        grid[y+sizeSide- anglePoint][x - anglePoint] === TREE &&
        grid[y + anglePoint][x+sizeSide - anglePoint] === TREE &&
        grid[y+sizeSide][x+sizeSide - 2 * anglePoint] === TREE
    );
};

const countSquares = (grid) => {
    let total = 0;
    const width = grid[0].length;
    const height = grid.length;
    const max = Math.max(width, height);
    const isSquareDownRightWithGrid = isSquareDownRight.bind(undefined, grid, width, height);
    for (let y = 0; y < height - 1; y += 1) {
        for (let x = 0; x < width - 1; x += 1) {
            const localMin = Math.min(x, y);
            for (let i = 1; i < max - localMin; i += 1) {
                total += Number(isSquareDownRightWithGrid(x, y, i));
                // console.log(x, y, i, Number(isSquareDownRightWithGrid(x, y, i)));
            }
        }

    }
    return total;
};


const countSquaresB = (grid) => {
    let total = 0;
    const width = grid[0].length;
    const height = grid.length;
    const max = Math.max(width, height);
    const isSquareDownRightWithGrid = isSquareDownRight.bind(undefined, grid, width, height);
    const isSquareAngleWithGrid = isSquareAngle.bind(undefined, grid, width, height);
    for (let y = 0; y < height - 1; y += 1) {
        for (let x = 0; x < width - 1; x += 1) {
            for (let i = 1; i < max; i += 1) {
                total += Number(isSquareDownRightWithGrid(x, y, i));
                for (let anglePoint = 1; anglePoint < i; anglePoint += 1) {
                    total += Number(isSquareAngleWithGrid(x, y, i, anglePoint));
                }
            }
        }

    }
    return total;
};


let total = countSquares(grid);
let totalb = countSquaresB(grid);


console.timeEnd("Time");
console.log({total, totalb});
