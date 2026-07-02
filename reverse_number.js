let num=21; 
let ans=0; 
let rem=0;
while(num>0){
    rem=num%10;
    ans=ans*10+rem;
    num=Math.floor(num/10);
}
console.log(`Reverse of number is: ${ans}`);
