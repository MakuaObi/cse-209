// An alternative to IF...ELSE statment. Only takes up a line.
//Examples:
//1 executing functions:
const isMorning = false;
function greetMorning(){
    console.log("Good morning!");
}
function greetEvening(){
    console.log("Good evening!");
}
//2 chaining multiple conditions:
let score = 75;
const grade = score >= 90 ? "A" : score >= 80 ? "B" : score >= 70 ? "C" : "d";
console.log(grade);
// simple value assignment:
let age = 20;
const drinkingAge = age >= 21 ? "Adult" : "Minor";
console.log(drinkingAge);