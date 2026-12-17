import input from "./5input.txt" with { type: "text" }; // --experimental-import-text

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
    if (start >= existingStart && end <= existingEnd) {
        return {}; // range is fully inside another range
    }
    if (start > existingEnd || end < existingStart) {
        // range is fully outside
        return {newRange: [start, end], replace: true}; 
    }
    
    // range extends existing range (merge)
    const newRange = [
        Math.min(start, existingStart),
        Math.max(end, existingEnd)
    ];
    return {newRange, replace: true}; 



};

const updateRanges = (start, end) => {
    let replacing = -1;
    let newRange;
    exclusiveRanges.some(([existingStart, existingEnd], i) => {
        const result = compare2ranges(start, end, existingStart, existingEnd);
        ({newRange, replace} = result);
        if (newRange) {
            ([start, end] = newRange);
        }
        if (replace) {
            replacing = i;
            return true;
        }
    });
    if (replacing !== -1) {
        exclusiveRanges[replacing] = newRange;
        updateRanges(start, end);
        //todo eliminitate duplicates inside exclusive ranges
    }
}
const exclusiveRanges = ranges.shift();
ranges.forEach(([start, end]) => {
    updateRanges(start, end);
});

let potentialFreshSize = 0;
exclusiveRanges.forEach(([start, end]) => {
    potentialFreshSize += end - start + 1;
});

console.log(potentialFreshSize);