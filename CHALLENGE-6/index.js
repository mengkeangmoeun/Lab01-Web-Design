function challenge6 ( vote ){
    let countA = 0;
    let countB = 0;
    let countC = 0;
    
    for ( let i=0; i<vote.length; i++){
        if ( vote[i]==='A'){
            countA++;
        }else if ( vote[i]==='B'){
            countB++;
        }else if ( vote[i]==='C'){
            countC++;
        }
    }
    if ( vote.length=== 0){
        return "No vote yet";
    }

    let max = countA;
    if ( countB > max){
        max = countB;
    }
    if ( countC > max){
        max = countC;
    }
    let winners = ''; // this text for hold the winner name
    let numWinners = 0; // for count winner

    if (countA === max) {
        winners = 'A';
        numWinners++;
    }
    if (countB === max) {
        if (numWinners > 0){
            winners += ' and ';
            winners += 'B';
            numWinners++;
        } 
    }
    if (countC === max) {
        if (numWinners > 0){
            winners += ' and ';
            winners += 'C';
            numWinners++;
        }
    }
    if (numWinners === 1) {
        return winners + "is the winner";
    }
    return winners + " are both winners";
}

console.log(challenge6(['A', 'B', 'A', 'C', 'A']));
console.log(challenge6(['A', 'B', 'B', 'C', 'A']));
console.log(challenge6([]));    
