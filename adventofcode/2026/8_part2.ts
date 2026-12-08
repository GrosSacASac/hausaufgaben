const part2 = 100_000_000_000_000;// 100 T
// const part2 = 0;
// const seed = "hwsvcdtg";
// const start = 1510+part2;
// const passLen = 16;
const seed = "abcde";
const start = 60+part2;
const passLen = 8;

// abcde
//  bcdea 
//  bcdeacb
//   cdeacbedc
//    deacbedccaed
//     eacbedccaedebcae

let step = 1;
let fakeLength = seed.length;
const doStep = (previous=seed) => {
    const letters = previous.slice(0, step);
    const reversed = Array.from(letters).reverse();

    return previous.slice(1) + reversed.join("");
};

let result = seed;
while (fakeLength < (passLen+start)) {
    result = doStep(result);
    fakeLength += step;
    step += 1;
}

const virtualLenghtDifference = fakeLength - result.length;

console.log(result.slice(start-1-virtualLenghtDifference, start-1+passLen-virtualLenghtDifference));
console.log("dceacbed", "(example result)"); 
