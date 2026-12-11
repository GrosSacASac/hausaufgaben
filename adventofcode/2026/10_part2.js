import { getSafe2dArray, mapOver2dArray } from "./utils.js";
import fs from "node:fs";
import url from "node:url";
import path from "node:path";


const __filename = url.fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// const input = fs.readFileSync(`${__dirname}/10input.txt`, 'utf-8');

// simplest example of working
// const input = `
// ########
// #@##@..#
// #..#.#.#
// #.S###S#
// ########
// `;
// simplest example non working
const input = `
###########
@...#@#...#
###.#.#.#.#
###S#...#S#
###########
`;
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
        const staticMoves = [];
        possibleMoves.forEach(([deltaX, deltaY], i) => {
            if (getSafe2dArray(x+deltaX, y+deltaY, twoDArray, crystal) === crystal) {
                staticMoves.push(i)
            };
        });
        
        return [moves.concat({move:"NO-MOVE", staticMoves}), steps];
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
    let indexes = [];
    movements.forEach(a => {
        indexes.push(0);
    });
    while (!indexes.every((index, i) => {
        return index === movements[i][1];
    })) {
        // is there a common move between all Robots
        const iOfUnfinished = indexes.findIndex((index, i) => {
            return index !== movements[i][1];
        });
        let nextMove0 = movements[iOfUnfinished][0][indexes[iOfUnfinished]].move;
        const isCommonMove = movements.every((movement, i) => {
            return movement[0][indexes[i]].move === nextMove0;
        });
        if (isCommonMove) {
            indexes = indexes.map(index => {
                return index + 1;
            });
            steps += 1;
            console.log("moving", possibleMoves[nextMove0]);
            continue;
        }
        let foundDoableMovement = false;
        for (let j=0; j < indexes.length; j += 1) {
            const nextMoveForRobotJ = movements[j][0][indexes[j]].move;
            const isDoableMove = movements.every((movement, i) => {
                return i === j ||
                movement[0][indexes[i]].move === nextMoveForRobotJ ||
                movement[0][indexes[i]].staticMoves.includes(nextMoveForRobotJ);
            });
            if (isDoableMove) {
                movements.forEach((movement, i) => {
                    if (
                        i === j ||
                        movement[0][indexes[i]].move === nextMoveForRobotJ
                    ) {
                        indexes[i] += 1;
                    };
                });
                steps += 1;
                console.log("moving", possibleMoves[nextMoveForRobotJ]);
                foundDoableMovement = true;
                break
            }
        }
        if (foundDoableMovement) {
            continue;
        }
        console.log("found no doable movement:\n");

        movements.forEach((movement, i) => {
            console.log(`---robot ${i} ---`);
            console.log("next move", movement[0][indexes[i]].move);
            console.log("\t moves that don't change anything", movement[0][indexes[i]].staticMoves);
        });
        return Infinity;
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

// what it does now
// find shortest path similar to part 1
// move robots selecting the move if they have the same next move in common
// or if the move is in the possible moves of the robot that don't actually move the robot
// todo allow for a set of moves that also don't move the robot absolute position
// (now we can't see past the next 1 move)
console.log(result);
