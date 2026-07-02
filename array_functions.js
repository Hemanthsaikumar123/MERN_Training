//push - add element at the end of array
//pop - remove element from the end of array
//shift - remove element from the start of array
//unshift - add element at the start of array
//includes - check if element is present in array or not
//indexOf - return index of element in array
//reverse - reverse the array
//sort - sort the array
//concat - merge two arrays
//join - join array elements with separator

//Advanced methods
//map - create a new array by applying a function to each element of the array
//filter - create a new array with elements that pass a test
//reduce - apply a function to each element of the array and reduce it to a single value
//find - return the first element that passes a test

//Examples
const arr=[1,2,5,4,3];
//push
arr.push(6);
console.log(arr);
//pop
arr.pop();
console.log(arr);
//shift
arr.shift();
console.log(arr);
//unshift
arr.unshift(0);
console.log(arr);
//includes
console.log(arr.includes(3));
//indexOf
console.log(arr.indexOf(3));
//reverse
arr.reverse();
console.log(arr);
//sort
arr.sort();
console.log(arr);
//concat
const arr2=[7,8,9];
const arr3=arr.concat(arr2);
console.log(arr3);
//join
const str=arr.join("-");
console.log(str);

//map
const arr4=arr.map((num)=>num*2);
console.log(arr4);
//filter
const arr5=arr.filter((num)=>num%2==0);
console.log(arr5);
//reduce
const sum=arr.reduce((acc,num)=>acc+num,0);
console.log(sum);
//find
const found=arr.find((num)=>num>3);
console.log(found);
