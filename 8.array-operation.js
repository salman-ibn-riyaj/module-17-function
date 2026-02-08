function sumOfNumbers(numbers){
    let sum = 0;
    for(let number of numbers){
        console.log(number);
        sum = sum + number;
    }
    return sum
}
const numbs = [5, 2, 1];
const sum = sumOfNumbers(numbs);
console.log("the sum of numbers:", sum);

// ANOTHER TRY :
function sumOfElements(numbers){
let sum = 0;
for(let number of numbers){
    sum = sum + number;
}
return sum
}
const arr = [10,10,10];
console.log(sumOfElements(arr));