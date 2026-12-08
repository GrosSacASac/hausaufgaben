
const seed = "hwsvcdtg"
const start = 1510;
const passLen = 16;
// const seed = "abcde"
// const start = 60;
// const passLen = 8;

// abcdea
// abcdeacb
// abcdeacbedc
// abcdeacbedccaed

let step = 1;
const doStep = (previous=seed) => {
    // console.log(previous);
    const letters = previous.slice(step-1, step-1 + step);
    const reversed = Array.from(letters).reverse();
    return previous + reversed.join("");
};

let result = seed;
while (result.length < (passLen+start)) {
    result = doStep(result);
    step += 1;
}

console.log(result.slice(start-1, start-1+passLen));
