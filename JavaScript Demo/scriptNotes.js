// 4 ways to write a function in JavaScript
// 1. Function Declaration
function add(firstnum, secondnum) {
    return firstnum + secondnum;
}
console.log(add(6, 7));

// 2. Function Expression
const subtract = function(firstnum, secondnum) {
    return firstnum - secondnum;
};

// 3. Arrow Function
const multiply = (firstnum, secondnum) => {
    return firstnum * secondnum;
};

// 4. Arrow Function (concise syntax)
const divide = (firstnum, secondnum) => firstnum / secondnum; 