function onlyEven(numbers) {
    let arr2 = [];
    // console.log(numbers);
    for (let number of numbers) {
        // console.log(number);
        if (number % 2 === 0) {
            // console.log(number);
            arr2.push(number);

            
        }
        
    }
    
    return arr2

}
const arr = [2, 5, 6, 9, 5, 8, 10];
// console.log(onlyEven(arr));
const arr2 = onlyEven(arr);
console.log(arr2);


function sumOfEvens(numbers){
    let sum = 0;
    for(const number of numbers){
        // console.log(number);
        if(number%2===0){
            // console.log(number);
           sum = sum + number; 
        }
    }
    return sum;
}

const sum = sumOfEvens(arr);
console.log(sum);