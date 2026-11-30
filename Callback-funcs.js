//1.passing argument to the callback function with  arrow function
let display=(callback)=>{
    callback("Lakshmi");
};
display((name)=>{
    console.log("Hello"+name);
});

//2.passing argument to the callback function with  annoyomous function
// let display=function(callback){
//     callback("Lakshmi")

// }
// display(function(name){
//     console.log("hello"+name);

//3.example for concied higher order function with arrow  function
// let test1 = function() {
//     console.log("Test1 - outer function");

//     let test2 = function() {
//         console.log("I am Nested function");
//     };

//     return test2;
// };

// let myres = test1();
// myres();

///4.example for concied higher order function with anonymous  function
let test1 = function() {
    console.log("Test1 - outer function");

    let test2 = function() {
        console.log("I am Nested function");
    };

    return test2;
};

let myres = test1();
myres();