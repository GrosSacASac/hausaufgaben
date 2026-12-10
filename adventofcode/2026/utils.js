export {
    mapOver2dArray,
    getSafe2dArray,
};


const mapOver2dArray = (callbackFn, twoDArray) => {
    return twoDArray.map((column, y) => {
        return column.map((value, x) => {
            return callbackFn(value, x, y, twoDArray);
        });
    });
};

const getSafe2dArray = (x, y, twoDArray, outCase) => {
    if (x < 0 || x >= twoDArray[0].length || y < 0 || y >= twoDArray.length) {
        return outCase;
    }
    return twoDArray[y][x];
};

