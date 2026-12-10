export {
    mapOver2dArray,
};


const mapOver2dArray = (callbackFn, twoDArray) => {
    return twoDArray.map((column, y) => {
        return column.map((value, x) => {
            return callbackFn(value, x, y, twoDArray);
        });
    });
};
