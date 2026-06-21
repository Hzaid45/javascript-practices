// 1. Print numbers from 1 to 100.

/*for(i = 1; i<=100; i++){
    console.log(i);
}*/


// 2. Print only even numbers from 1 to 50.

/*for(i = 2; i<=50; i++){
   if(i%2===0){
    console.log(i)
   }
}*/


// 3. Find the sum of numbers from 1 to 100.
/*let sum  = 0;
for(i = 0; i<=100; i++){
    sum +=i;
}
console.log(sum)*/


// 4. Print the multiplication table of any number entered by the user.
/*let num = prompt('enter a number to print the table of this');
for(let i = 1; i<=10; i++ ){
    console.log(`${num} x ${i} = ${num*i}`);
}*/


// 5. Check whether a number is positive, negative, or zero.

/*let numb = Number(prompt('enter a number'));
if(numb>0){
    console.log(`${numb} is positive`)
}else if(numb === 0){
    console.log(`${numb} is zero`)
}else{
    console.log(`${numb} is negative`)
}*/
// let num = prompt("enter a number :")
// const square = (num)=>{
// };
// console.log(`the square of a number is ${num*num}`);




                                                           //to find largest number
// let a = Number(prompt("enter first number : "));
// let b = Number(prompt("enter second number : "));
// const largestfinder = (a,b)=>{
//     if(a>b){
//         return a;
//     }
//     else if(a<b){
//         return b;
//     }else{
//         console.log(`both number are equal`)
//     }
// };
// console.log(`the largest number is ${largestfinder(a,b)}`)

                                      //arrow function and ES6
// let a = Number(prompt("enter first number : "));
// let b = Number(prompt("enter second number : "));
// const largestfinder = (a,b) =>{
//    return a>b ? a : a<b ? b : 'both numbers are equal';
// };
// console.log(`the result is ${largestfinder(a,b)}`);

// let a  = Number(prompt("enter a number to check it is Even or Odd"));
// const eorodd = (a) =>{
//     return a%2===0?"even":"odd";
// };
// console.log(`the number is ${eorodd(a)}`);


//strings method
// let str = "hazrat zaid"
// console.log(str)
// console.log(`the count of character is ${str.length-1}`);
// console.log(`the uppercase is ${str.toUpperCase()}`);
// console.log(`the reverse of the "hazrat zaid is" ${str.split("").reverse().join("")}`);
// console.log(`is the string contains the "zaid" ${str.includes("zaid")}`);
// console.log(str.slice(7,11))


//Arrays practice 

// let fruits = ["mango", "peach", "banana", "apple" , "melon"];
// for(let [index,fruit] of fruits.entries()){
//     console.log(`${index} = ${fruit}`);
// }

// let num = [0,40,30,50];
// let sum = num.reduce((total , arr) => total+arr,0);
// console.log(sum);


// let array = [5, 12, 8, 20, 3];

// array.forEach((num) =>{
//     console.log(num);
// })

// array.forEach((arr) =>{
//     if(arr>10){
//         console.log(arr);
//     }
// })

// let array = [1, 2, 3, 4, 5];

// array.forEach((num) =>{
//     console.log(num*num);
// });

// let nums = [3, 6, 9, 12, 15];

// nums.forEach((num) => {
//     if(num%2 !=0 ){
//         console.log(`the odd number is ${num}`)
//     }
// })

// let nums = [5, 10, 15];
// let result = 0;

// nums.forEach((num) => {
//     result +=num;
// });
// console.log(result);

// let nums = [4, 12, 18, 7, 25, 3, 40,50,42];

// let count = 0;

// nums.forEach((num) =>{
//     if(num>10){
//         count++;
//     }
// });
// console.log(count);

//map function 

// let nums = [2,4,5,6,7];

// let square = nums.map((num) =>{
//     return num*num
// });

// console.log(square);

// let nums = [5, 10, 15];

// let result = nums.map((num) =>{
//     return num+1;
// });

// console.log(result);

// let names = ["ali", "zaid", "ahmed"];

// let capital = names.map((char) => {
//     return char.toUpperCase();
// });

// console.log(capital);