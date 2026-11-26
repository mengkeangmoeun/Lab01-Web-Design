function challenge3 (array){
    let sum = 0;
    for ( let i=0; i<array.length; i++){
        sum += array[i];
    }
    if ( array.length == 0){
        return 0;
    }
    return sum / array.length;
}

console.log(challenge3([85, 90, 78, 92]));
console.log(challenge3([10, 20, 30]));
console.log(challenge3([]));