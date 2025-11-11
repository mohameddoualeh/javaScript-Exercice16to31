const numbers = [1,2,3];
const allNumbers = [...numbers, 4,5,6];
console.log(allNumbers);


function sum(...numbers){
    return numbers.reduce((total,num) => total * num);
}

console.log(sum(10,30,40));