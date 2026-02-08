function double(number){
    const Double = number*2;
    console.log(Double);
}
double(5);
console.log('-------------');
double(10);
console.log('---------------');
double(150);
console.log('----------------');
// we can call by declaring a variable also:

let price = 50;
double(price);
console.log('----------------')
let money = 500;
double(money);


// subtraction:
function difference(num1, num2){
    const diff = num1 - num2;
    console.log(num1,num2, 'difference is:', diff);
}
let fatherAge = 65;
let myAge = 29;
difference(fatherAge, myAge);
