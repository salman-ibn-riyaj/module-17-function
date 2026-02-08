function evenSized(str){
    let size = str.length;
    console.log(str, size);
    if(size%2===0){
        console.log('even');
        return true;
    }
    else{
        console.log('Odd');
        return false;
    }
    
}
evenSized('Dhaka');
evenSized('faka');

// ANOTHER TRY WITH BOOLEAN:
function doubleOrTriple(number, doDouble){
    if(doDouble){
        let result= number*2;
        return result;
    }
    else{
        let result = number*3;
        return result;
    }
}
console.log(doubleOrTriple(5, true));
console.log(doubleOrTriple(5, false));


// ANOTHER TRY OF ARRAY LENGTH:
function numberOfElements(numbers){
    const len =  numbers.length;
    return len;
}

console.log(numberOfElements([1,2,3,4,56,7,8,9,99]));

// ANOTHER TRY FOR OBJECT:
function boyos(person){
    let age = person.age;
    return age;
}

console.log(boyos(person = {
    age:29,
    color: 'fair'
}));