// Used for expanding an array, string or object into its own elements or key-value pairs.
// combination of arrays:
const fruits = ['apple', 'bannana'];
const vegetables = ['carrot', 'broccoli'];
const produce = [...fruits, ...vegetables];
console.log(produce);
//copying arrays:
const originalArray = [1,2,3];
const copiedArray = [...originalArray];
copiedArray.push(4);
console.log(originalArray);
console.log(copiedArray);