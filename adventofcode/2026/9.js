const maze = `
...#..
......
F...F.
L..7..
......
...#..
`;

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

// returns obstructed for out of bound instead of error
const getSafe = (x, y, maze) => {
    if (x < 0 || x >= maze[0].length || y < 0 || y >= maze.length) {
        return obstruct;
    }
    return maze[y][x];
};
const fillGap = (c, x, y, maze) => {
    if (c !== damaged) {
        return c;
    }
    let potential = undefined;
    Object.entries(traces).forEach(([symbol, openings]) => {
        if (openings.every(([plusX, plusY]) => {
            const adjacent = getSafe(x + plusX, y + plusY, maze);
            if (adjacent === damaged) {// todothere are more possiblites
                return true;
            }
        })) {
            potential = symbol
        }
    });
    return potential || "?";
};


const printTime = (shape, x, y) => {
    const base = tracesPrintBase[shape];
    const tilesBetweenTopEdge = y;
    const tilesBetweenLeftEdge = Math.max(0, x - 1);
    const positionFactor = 1 + tilesBetweenTopEdge + 1000 * tilesBetweenLeftEdge;
    return base * positionFactor;
};

console.log(initialMaze2D);
console.log(mapOverMaze(initialMaze2D, fillGap));
