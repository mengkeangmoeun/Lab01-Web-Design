function challenge1(width, height) {
    let rectangleString = '';

    for (let i = 0; i < height; i++) {        // row
        for (let j = 0; j < width; j++) {     // star in row
            rectangleString += '*';
        }
        rectangleString += '\n';              // end of row
    }

    return rectangleString; //return after end the loop
}

console.log(challenge1(3, 4));
console.log(challenge1(5, 2));
console.log(challenge1(5, -2));