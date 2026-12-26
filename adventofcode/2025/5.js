import input from "./5input.txt" with { type: "text" }; // --experimental-import-text

// const input = `
// 12-16
// 0-5
// 5-11
// 5-10
// 5-11
// 4-12

// -1
// 1
// 3`;

let [ranges, ingredients] = input.split("\n\n");

ranges = ranges.split("\n").filter(Boolean);
ingredients = ingredients.split("\n").filter(Boolean).map(Number);

ranges = ranges.map(range => {
    const [start, end] = range.split("-").map(Number);
    return [start, end];
});

const freshTotal = ingredients.filter(ingredient => {
    return ranges.some(([start, end]) => {
        return start <= ingredient && ingredient <= end;// ranges are inclusive
    });
}).length

console.log(freshTotal); // part 1

// this solution exceeds max Set size
// const potentialFresh = new Set();
// ranges.forEach(([start, end]) => {
//     for (let i = start; i <= end; i+=1) {
//         potentialFresh.add(i);
//     }
// });

// console.log(potentialFresh.size); // part 2

const compare2ranges = (start, end, existingStart, existingEnd) => {
    if (start > existingEnd || end < existingStart) {
        // range is fully outside
        return {newRange: [start, end], replace: false}; 
    }
    
    // range extends existing range (merge)
    const newRange = [
        Math.min(start, existingStart),
        Math.max(end, existingEnd)
    ];
    return {newRange, replace: true}; 
};

const updateRanges = (start, end) => {
    const newRanges = [];
    for (let i = 0; i < exclusiveRanges.length; i+= 1) {
        const existingRange = exclusiveRanges[i];
        const [existingStart, existingEnd] = existingRange;
        const result = compare2ranges(start, end, existingStart, existingEnd);
        const { newRange} = result;
        if (newRange) {
            ([start, end] = newRange);
        }
    }
    for (let i = 0; i < exclusiveRanges.length; i+= 1) {
        const existingRange = exclusiveRanges[i];
        const [existingStart, existingEnd] = existingRange;
        const result = compare2ranges(start, end, existingStart, existingEnd);
        const { replace } = result;
        if (!replace) {
            newRanges.push(existingRange);
        }

    }
    newRanges.push([start, end]);
    exclusiveRanges = newRanges;
};

let exclusiveRanges = [ranges.shift()];
ranges.forEach(([start, end]) => {
    updateRanges(start, end);
});   

let potentialFreshSize = 0;
exclusiveRanges.forEach(([start, end]) => {
    potentialFreshSize += end - start + 1;
});

console.log(potentialFreshSize);
// console.log(exclusiveRanges);
// 2863640813550 too low
// 378257688593295 too high
// 441892465115193 too high
// 360341832208407