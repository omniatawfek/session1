/* 
--------------------------------Hoisting-------------------------------

*/

// console.log(msg);
// var msg = "Hi";

/*
- What is JS Engine ?
-Inside the engine
-Exection Context :
    1- memory allocation
    2- exection
-Hoisting :
    1- var, let,const
    2- functions
    3- arrow function
-Stack OverFlow:
    Recursion
-What is the Scope?
    var        =>  function scope
    let,const  =>  block scope
-Redeclarations
*/

// debugger;
// let fName = "omnia";
// let lName = "tawfek";
// function printName() {
//   console.log(fName);
//   printLName();
//   console.log("fName");
// }
// function printLName() {
//   console.log(lName);
//   console.log("lName");
// }
// printName();

// -------------------------------------------------- //

// var msg = "Hello";
// function printName() {
//   console.log("omnia");
// }
// console.log(msg);
// printName();

// --------------------------------------------------- //

// console.log(myaAnimal);
// let myAnimal = "cat";
// console.log(myAnimal);

////////////////////////////////////////

// printHi();
// function printHi() {
//   console.log("Hi");
// }

///////////////////////////////////////

// console.log(double(5));
// var double = (num) => num * 2;

/////////////////////////////////////////

// console.log(example);
// var example = "variable";
// console.log(example);
// function example() {
//   console.log("function");
// }

// ---------------------------- //

// function recursiveCall() {
//   recursiveCall();
// }
// recursiveCall();

// ------------------------- //

// function recursiveCall(count) {
//   if (count === 0) {
//     return;
//   }
//   console.log(count);
//   recursiveCall(count - 1);
// }
// recursiveCall(5);

///////////////////////////////////////////

// if (false) {
//   let age = 22;
// }
// console.log(age);

////////////////////

// let x = 1;
// if (x === 1) {
//   let x = 2;
//   console.log(x);
// }
// console.log(x);

///////////////////////////////////

// function foo() {
//   var x = 1;
//   function bar() {
//     var y = 2;
//     console.log(x);
//     console.log(y);
//   }
//   bar();
//   console.log(x);
//   console.log(y);
// }

// foo();

//////////////////////////////////////////

// const a = 1;
// a = 2;
// console.log(a);
