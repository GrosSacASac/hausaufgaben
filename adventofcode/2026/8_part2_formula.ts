const part2 = 100_000_000_000_000;// 100 T
// const part2 = 0;
const seed = "hwsvcdtg";
const start = 1510+part2;
const passLen = 16;
// const seed = "abcde";
// const start = 60+part2;
// const passLen = 8;

const letterAt = (seed, p) => {
    // I found the formula somewhere
    while (p >= seed.length) {
        const q = p - seed.length;
        let i = Math.floor((1 + (1 + 8 * q) ** 0.5) / 2);
        while ((i * (i - 1)) / 2 > q) {
            i -= 1;
        } 
        while ((i * (i + 1)) / 2 <= q) {
            i += 1;
        }
        const k = q - (i * (i - 1)) / 2;
        p = 2 * i - 2 - k;
    }
    return seed[p];
};

let pass = [];
for (let passwordIoffset = 0; passwordIoffset < passLen; passwordIoffset += 1) {
    pass.push(letterAt(seed, passwordIoffset+start-1));
}

console.log(pass.join("")); 
