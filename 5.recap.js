function add(price1, price2){
    let total = price1 + price2;
    return total;
}

let bill = add(10, 25);


// ANOTHER TRY:
function add2(price1, price2){
    return price1 + price2;
}

let bill2 = add(10, 25);
console.log(bill, bill2);

// ANOTHER MULTI TASKING MATH:
function doMath(num1, num2){
    const add = num1+num2;
    const diff = num1 - num2;
    const multiply = add*diff;
    const result = multiply/2;
    return result;
}
let result = doMath(10, 5);
console.log(result);