//SOLVE ANY PROBLEM WITH EXPRESSION FUNCTION:
let input1 = prompt('enter any number:');
let findEvenOrOdd = function(number){
  return (number%2===0) ? 'even' : 'odd';
}

alert(`${findEvenOrOdd(input)}`);





// p1 of arrow function
let input2 = prompt('enter any number:');
let double_value = value => value*2;
let answer = double_value(input);
alert(`${answer}`);



// part 2 of arrow function
let input3 = prompt('write the temperature in celcuis:');
let CtoF = (c)=> (c*9/5)+32;
alert(`${CtoF(input3)}`);

// p3 of arrow function

let input4 = prompt('enter the number:');
let checkIsPositive = (number) => number > 0 ? 'postive' : number<0 ? 'negative' : 'zero';
alert(`${checkIsPositive(input4)}`);
