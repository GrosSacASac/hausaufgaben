

export {snailSort};
//Given an n x n array, return the array elements arranged from outermost elements to the middle element, traveling clockwise.
const snailSort = (array2d: Array<Array<number>>): Array<number> => {
    const array: Array<number> = [];
    const height = array2d.length;
    if (height === 0) {
        return array;
    }
    const width = array2d[0].length;

    // on pourrait utiliser 1 seule variable ?
    let limit_top = 0;
    let limit_right = width -1;
    let limit_bottom = height - 1;
    let limite_left = 0;
    // a tester
    while (limit_top <= height / 2 
    ) {
        let line = array2d[limit_top];
        for (let i = limite_left; i <= limit_right; i++) {
            array.push(line[i])
        }
        limit_top += 1;
        
        for (let i = limit_top; i <= limit_bottom; i++) {
            array.push(array2d[i].at(limit_right))
        }
        limit_right -= 1;
        
        line = array2d.at(limit_bottom);
        for (let i = limit_right; i >= limite_left; i--) {
            array.push(line[i] || 0);
        }
        limit_bottom -= 1;
        
        for (let i = limit_bottom; i >= limit_top; i--) {
            array.push(array2d[i].at(limite_left))
            
        }
        limite_left += 1;
        
    }


    return array;
};

