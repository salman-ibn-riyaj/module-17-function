function tenTimes(number){
    const result = number*10;
    return result;
    
}

tenTimes(5);
let output = tenTimes(5);
console.log(output);

// another prac for familiarization:
function fiveTimes(number){
    const fol = number*5;
    return fol;
    // console.log(result);Unreachable code because it is return type function
}

fiveTimes(10);
// to get the result i need to declare another variable:
let showME = fiveTimes(10);
console.log(showME);
// another call 
let showMe2 = fiveTimes(12);
console.log(showMe2);
