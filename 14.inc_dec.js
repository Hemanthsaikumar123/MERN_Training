// ++x
// x++
// --x
// x--

let count = 5;
let result = ++count; 

console.log(result); // 6 (Returns the newly incremented value)
console.log(count);  // 6 (The original variable is updated)


let count = 5;
let result = count++; 

console.log(result); // 5 (Returns the original value BEFORE incrementing)
console.log(count);  // 6 (The original variable updates after the assignment)
