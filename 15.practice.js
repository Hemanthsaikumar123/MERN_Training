//Area of circle
const r=10;
const pie=3.14;
console.log(`Area of circle is: ${pie*r*r}`);

//Area of rectangle
const l=10;
const b=20;
console.log(`Area of rectangle is: ${l*b}`);

//BMI
const weight=70;
const height=1.75;
const bmi=weight/(height*height);
console.log(`BMI is: ${bmi}`);

//percentage
const total_marks=500;
const marks_obtained=400;
const percentage=(marks_obtained/total_marks)*100;
console.log(`Percentage is: ${percentage}%`);

//even or odd
const num=10;
if(num%2==0){
    console.log(`${num} is even`);
}else{
    console.log(`${num} is odd`);
}

//positive or negative
const number=-10;
if(number>0){
    console.log(`${number} is positive`);
}else if(number<0){
    console.log(`${number} is negative`);
}else{
    console.log(`${number} is zero`);
}

//Largest of two numbers
const n1=10;
const n2=20;
if(n1>n2){
    console.log(`${n1} is largest`);
}
else{
    console.log(`${n2} is largest`);
}

//Largest of three numbers
const num1=10;
const num2=20;
const num3=30;
if(num1>num2 && num1>num3){
    console.log(`${num1} is largest`);
}else if(num2>num1 && num2>num3){
    console.log(`${num2} is largest`);
}
else{
    console.log(`${num3} is largest`);
}


//Leap year
function checkLeapYear(year) {
    if ((year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0)) {
        console.log(year + " is a leap year.");
    } else {
        console.log(year + " is not a leap year.");
    }
}

checkLeapYear(2024); // Output: 2024 is a leap year.


// voting 
const age=18;
if(age>=18){
    console.log("You are eligible to vote");
}else{
    console.log("You are not eligible to vote");
}

//simple login check
const username="admin";
const password="admin123";
if(username==="admin" && password==="admin123"){
    console.log("Login successful");
}
else{
    console.log("Login failed");
}

