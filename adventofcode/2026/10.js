import { getSafe2dArray, mapOver2dArray } from "./utils.js";
import fs from "node:fs";
import url from "node:url";
import path from "node:path";


const __filename = url.fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const input = fs.readFileSync(`${__dirname}/10input.txt`, 'utf-8');

// const input = `
// ###################
// #@#...#@....#@....#
// #.#.#.#.###.#.#####
// #...#.#.#.#.#.#...#
// #.#####.#.#.#.#.#.#
// #....S#...#S#...#S#
// ###################

// #########################
// #@..#.#@....#@..#.#@....#
// #.###.#.#####.#.#.#####.#
// #.....#.#...#.#.#.#.#...#
// #####.#.#.###.###.#.#.###
// #....S#....S#....S#....S#
// #########################

// #########################
// #@..#...#@....#.#@......#
// #.#.#.#.#.#####.#.#.#####
// #.#...#.#.#.....#.#.....#
// #.#######.#.###.#.#####.#
// #...#...#.#...#.#.#...#.#
// #.#.#.###.###.#.#.###.#.#
// #.#....S#.....#S#...#..S#
// #########################`;
const robot = "@";
const shelter = "S";
const free = ".";
const crystal = "#";

const regions = input.split("\n\n");

// return a 2D Array
const parseRegion = (regionString) => {
    return regionString.split("\n").filter(Boolean).map(line => {
        return Array.from(line);
    });
};

const findPositions = (array2D, target) => {
    const found = [];
    mapOver2dArray(function (c, x, y) {
        if (c === target) {
            found.push([x, y]);
        }
    }, array2D);
    return found;
};

const possibleMoves = [
    [+1, 0],
    [-1, 0],
    [0, +1],
    [0, -1],
];

const rawDistance = (x,y, x2, y2) => {
    return  Math.abs(x2 - x) + Math.abs(y2 - y);

};

const stepsFromAToB = (x,y, x2, y2, twoDArray, steps = 0, visited = new Set()) => {
    if (x === x2 && y === y2) {
        return steps;
    }
    visited.add(`${x},${y}`);
    // todo sort possibleMoves by closest rawDistance ?
    return Math.min(...possibleMoves.filter(([deltaX, deltaY]) => {
        return getSafe2dArray(x+deltaX, y+deltaY, twoDArray, crystal) !== crystal &&
        !visited.has(`${x+deltaX},${y+deltaY}`);
    }).map(([deltaX, deltaY]) => {
        // visited.add(`${x+deltaX},${y+deltaY}`);
        return stepsFromAToB(x+deltaX, y+deltaY, x2, y2, twoDArray, steps +1, visited);
    }), Number.MAX_SAFE_INTEGER);
};

const stepsRequiredToReachTarget = (startingPosition, possibleTargets, twoDArray) => {
    const stepsForEachTarget = possibleTargets.map(([targetX, targetY]) => {
        const [x, y] = startingPosition;
        return stepsFromAToB(x, y, targetX, targetY, twoDArray)
    });
    return Math.min(...stepsForEachTarget);
};

let result = 1;
regions.forEach(region => {
    let total = 0;
    const regionAs2D = parseRegion(region);
    const startingPositions = findPositions(regionAs2D, robot);
    const shelters = findPositions(regionAs2D, shelter);
    startingPositions.forEach(startingPosition => {
        const stepsRequired = stepsRequiredToReachTarget(
            startingPosition,
            shelters,
            regionAs2D,
        );
        // console.log(startingPosition, stepsRequired)
        total += stepsRequired;
    });
    result *= total;
});

console.log(result);
