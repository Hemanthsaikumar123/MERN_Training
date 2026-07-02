// && - &&(Logical AND) operator evaluates expressions from left to right and returns the first "falsy" value it encounters, or the last value if all are "truthy"

// || - ||(Logical OR) operator evaluates expressions from left to right and returns the first "truthy" value it encounters, or the last value if all are "falsy"

// ! - ! (Logical NOT) operator negates the truthiness of a value. If the value is "truthy", it returns false; if the value is "falsy", it returns true.

// ?? - ?? (Nullish Coalescing) operator returns the right-hand operand when the left-hand operand is null or undefined, otherwise it returns the left-hand operand.


console.log(10&&20);
console.log(10&&13&&20);

console.log(false || 0 || "Cat" || "Dog"); // Returns "Cat" (first truthy value)
console.log(false || null || 0);           // Returns 0 (all falsy, returns last)


console.log(!true);      // Returns false
console.log(!"Hello");   // Returns false ("Hello" is truthy, flipped to false)
console.log(!!"Hello");  // Returns true (converts "Hello" straight to boolean true)



console.log(0 ?? "Fallback");         // Returns 0 (0 is not null/undefined)
console.log(null ?? "Fallback");      // Returns "Fallback"
console.log(undefined ?? "Fallback"); // Returns "Fallback"

