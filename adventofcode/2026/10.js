import { mapOver2dArray } from "./utils.js";


const input = `
###################
#@#...#@....#@....#
#.#.#.#.###.#.#####
#...#.#.#.#.#.#...#
#.#####.#.#.#.#.#.#
#....S#...#S#...#S#
###################

#########################
#@..#.#@....#@..#.#@....#
#.###.#.#####.#.#.#####.#
#.....#.#...#.#.#.#.#...#
#####.#.#.###.###.#.#.###
#....S#....S#....S#....S#
#########################

#########################
#@..#...#@....#.#@......#
#.#.#.#.#.#####.#.#.#####
#.#...#.#.#.....#.#.....#
#.#######.#.###.#.#####.#
#...#...#.#...#.#.#...#.#
#.#.#.###.###.#.#.###.#.#
#.#....S#.....#S#...#..S#
#########################`;
const robot = "@";
const shelter = "S";
const path = ".";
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

const stepsRequiredToReachTarget = (startingPosition, possibleTargets, twoDArray) => {
    const stepsForEachTarget = possibleTargets.map(([targetX, targetY]) => {
        const [x, y] = startingPosition;
        let steps = 0;
        // todo count steps using real pathfinding
        steps += Math.abs(targetX - x);
        steps += Math.abs(targetY - y);

        return steps;
    });
    return Math.min(...stepsForEachTarget);
}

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
        console.log(startingPosition, stepsRequired)
        total += stepsRequired;
    });
    result *= total;
});

console.log(result);
