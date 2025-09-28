//Extraction of values from arrays or properties from objects into  variables.
//Introduced in ES6.
//Array Destructuring:
const colors= ["red", "green", "blue"];
const [firstColor,secondColor, thirdColor] = colors;
console.log(firstColor);
console.log(secondColor);
console.log(thirdColor);
const[,, lastcolor] = colors;
console.log(lastColor);
const[c1, ...restOfColors] = colors;
console.log(c1);
console.log(restOfColors);
//Object Destructuring:
const person ={
    name: "Emeka",
    age: 26,
    city: "Ikeja"
};
const {name, age} = person;
console.log(name);
console.log(age);
const {name: fullName, city: location} = person;
console.log(fullName);
console.log(location);
const {occupation = "unemployed", age: personAge} = person;
console.log(occupation);
console.log(personAge);