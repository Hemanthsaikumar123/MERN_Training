//reverse
let s1="Hello";
n=s1.length;
let ans="";
for(let i=n-1;i>=0;i--){
    ans+=s1[i];
}
console.log(`Reverse of string is: ${ans}`);


//count vowels
const s2="Hello";
let count=0;
const vowels=['a','e','i','o','u','A','E','I','O','U'];
for(let i=0;i<s2.length;i++){
    if(vowels.includes(s2[i])){
        count++;
    }
}
console.log(`Count of vowels in string is: ${count}`);




