// go to repo and search function task

// Task-1
// Take four parameters. Multiply the four numbers and then return the result

function multiply(a, b, c, d) {

    const result = a * b * c * d;
    return result;
}

// const result = multiply(4, 2, 3, 5);
// console.log(result);

// Task-2
// Take a number if the number is odd multiply it by 2 and return the result. If the number is even divide it by two and return the result.

function multiplySeveral(number) {
    if (number % 2 === 1) {
        const result = number * 2;
        return result;
    }
    else {
        const result = number / 2;
        return result;
    }

}


// const result = multiplySeveral(25);
// console.log(result);




// TASK 3:
// Write a function called make_avg() which will take an array of integers and the size of that array and return the average of those values.

function make_avg(numbers) {
    // console.log(numbers)
    const len = numbers.length;
    let sum = 0;
    // console.log(len);
    for (let number of numbers) {
        // console.log(number);
        sum = sum + number;


    }
    const result = sum / len;
    return result;

}


// const array = [2, 3, 4, 5];
// const result = make_avg(array);
// console.log(result);


// Task-4
// Write a function called count_zero() which will take a binary string (Binary string is a string which is consist of only 0 and 1) as parameter and count how many 0’s are there in that string.


function count_zero(binaryStr) {
    // console.log(binaryStr);
    let array = [];
    for (let binary of binaryStr) {
        // console.log(binary);
        if (binary%2 === 0) {
            console.log(binary);
            array.push(binary);
            
        }


    }
    return array;

}

const str = '010101010';
const binaryArray = count_zero(str);
console.log(binaryArray.length);



// Task-5
// Write a function called odd_even() which takes an integer value and tells whether this value is even or odd. If even return Even. If odd return Odd


function odd_even(number){
    // console.log(number);
    if(number%2!==1){
        console.log('Even')
        return true;

    }
    else{
        console.log('odd')
        return false;
    }

}

const even_odd = 6;
odd_even(even_odd);
