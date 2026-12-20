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
    if (start >= existingStart && end <= existingEnd) {
        return {}; // range is fully inside another range
    }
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
    let replacing = -1;
    let newRange;
    let replace;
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
        return;
    });
    if (replacing !== -1) {
        exclusiveRanges[replacing] = newRange;
        updateRanges(start, end);
        //todo eliminitate duplicates inside exclusive ranges
    } else if (newRange) {
        exclusiveRanges.push(newRange);
    }
};

let exclusiveRanges = [ranges.shift()];
ranges.forEach(([start, end]) => {
    let hasDuplicates = true;
    while (hasDuplicates) {
        updateRanges(start, end);
        let asSet = new Set(exclusiveRanges.map(range => {
            return range.map(String).join(",");
        }));
        exclusiveRanges = Array.from(asSet, s => {
            return s.split(",").map(Number);
        })
        hasDuplicates = false;
    }
});

let potentialFreshSize = 0;
exclusiveRanges.forEach(([start, end]) => {
    potentialFreshSize += end - start + 1;
});

console.log(potentialFreshSize);
console.log(exclusiveRanges);
// 2863640813550 too low
// 378257688593295 too high