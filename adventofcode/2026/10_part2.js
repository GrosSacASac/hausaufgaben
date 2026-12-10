import { getSafe2dArray, mapOver2dArray } from "./utils.js";
import fs from "node:fs";
import url from "node:url";
import path from "node:path";


const __filename = url.fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// const input = fs.readFileSync(`${__dirname}/10input.txt`, 'utf-8');

const input = `
#######
#@#...#
#.#.#.#
#...#.#
#.#####
#....S#
#######`;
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

const stepsFromAToB = (x,y, x2, y2, twoDArray, steps = 0, visited = new Set(), moves = []) => {
    if (x === x2 && y === y2) {
        return [moves, steps];
    }
    visited.add(`${x},${y}`);
    // todo sort possibleMoves by closest rawDistance ?
    const possibleMovesIndexes = [];
    const staticMoves = [];
    let temp = possibleMoves.filter(([deltaX, deltaY], i) => {
        if (getSafe2dArray(x+deltaX, y+deltaY, twoDArray, crystal) !== crystal) {
            if (!visited.has(`${x+deltaX},${y+deltaY}`)) {
                possibleMovesIndexes.push(i);
                return true;
            }
        } else {
            staticMoves.push(i)
        };
    });
    temp = temp.map(([deltaX, deltaY], i) => {
        // visited.add(`${x+deltaX},${y+deltaY}`);
        return stepsFromAToB(x+deltaX, y+deltaY, x2, y2, twoDArray, steps +1, visited, moves.concat({move:possibleMovesIndexes[i], staticMoves}));
    });
    let returnSteps = moves;
    let returnNumber = Number.MAX_SAFE_INTEGER;
    
    temp.forEach(([steps, number]) => {
        if (number < returnNumber) {
            returnSteps = steps;
            returnNumber = number;
        }
    });
    return [returnSteps, returnNumber];
};

const stepsRequiredToReachTarget = (startingPosition, possibleTargets, twoDArray) => {
    const stepsForEachTarget = possibleTargets.map(([targetX, targetY]) => {
        const [x, y] = startingPosition;
        const [steps, number] = stepsFromAToB(x, y, targetX, targetY, twoDArray);
        
        // with steps we know the moves made as well as the possible static moves at each step
        // for example #S
        // S can move left it is a static move it does not slow down S it stays where it is
        // steps.map(({move, staticMoves}) => {
        //     staticMoves.map(staticMove => {
        //         console.log("\t",possibleMoves[staticMove]);
        //     });
        //     console.log(possibleMoves[move])
        // });
        return [steps, number];
    });

    let returnNumber = Number.MAX_SAFE_INTEGER;
    let returnSteps;
    stepsForEachTarget.forEach(([steps, number]) => {
        if (number < returnNumber) {
            returnSteps = steps;
            returnNumber = number;
        }
    });
    return [returnSteps, returnNumber];
};

const solveMovements = (movements) => {
    let steps = 0;
    const indexes = [];
    movements.forEach(a => {
        indexes.push(0);
    });
    while (!indexes.every((index, i) => {
        return index === movements[i][1];
    })) {
        let nextMove = movements[0][0][indexes[0]].move;
        let couldDo = movements[0][0][indexes[0]].staticMoves;
        console.log(nextMove, couldDo);
        indexes[0]+=1;
        steps+=1
    }
    return steps;
}

let result = 1;
regions.forEach(region => {
    let total = 0;
    const regionAs2D = parseRegion(region);
    const startingPositions = findPositions(regionAs2D, robot);
    const shelters = findPositions(regionAs2D, shelter);
    const toSolve = startingPositions.map(startingPosition => {
        return stepsRequiredToReachTarget(
            startingPosition,
            shelters,
            regionAs2D,
        );
        // console.log(startingPosition, stepsRequired)
    });
    total += solveMovements(toSolve);
    result *= total;
});

// find shortest path similar to part 1
console.log(result);
