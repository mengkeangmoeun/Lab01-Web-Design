function challenge2 ( array ){
    let start = 0;
    let end = array.length - 1;
    while ( start < end){
        temp = array[start];
        array[start]=array[end];
        array[end]=temp;
        start++;
        end--;
    }
    return array;
}
console.log(challenge2([14, 15, 16, 20]));
console.log(challenge2([5, 4, 3, 2, 1]));
console.log(challenge2([])); 