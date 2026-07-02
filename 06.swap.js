let n1=10;
let n2=20;
let temp;

temp=n1;
n1=n2;
n2=temp;

console.log(`After swapping: n1=${n1}, n2=${n2}`);


[n1,n2]=[n2,n1];
console.log(`After swapping: n1=${n1}, n2=${n2}`);

n1=n1^n2;
n2=n1^n2;
n1=n1^n2;

console.log(`After swapping: n1=${n1}, n2=${n2}`);