
/*arithematic operators*/

// let a = 5;
// let b = 2;
// console.log("a + b =",a+b)
// console.log('a - b =', a-b)
// console.log('a * b =', a*b)
// console.log('a / b =', a/b)

/* modulus*/
//console.log('a % b  =', a%b)


/* Exponentiation*/
//console.log('a ** b  =', a**b) 

                                //Unary opertors

// let a = 5;
// let b = 2;

// console.log('a =',a , 'b =',b)
// //a = a+1
// //a++
// //a--
// //a++
// //++a
// console.log('a-- =',a--)
// console.log('a-- =',a--)

//a += 4;
//console.log('a+=4 = ', a)

//a -= 4;
//console.log('a-=4 = ', a)

// a *= 4;
// console.log('a*=4 = ', a)

//  a %= 2;
//  console.log('a%=2 = ', a)

//  a **= 2;
// console.log('a**=2 = ', a)

                //comparison operator

// let a = 5;
// let b = 2;

// console.log('a =',a , '& b =',b)

// console.log(' a == b' , a==b)
// console.log(' a != b' , a!=b)
// console.log(' a === b' , a===b)
// console.log(' a !== b' , a!==b)
// console.log(' a > b' , a>b)
// console.log(' a < b' , a<b)
// console.log(' a >= b' , a>=b)
// console.log(' a <= b' , a<=b)

                            //Logical operators

// let a = 5;
// let b = 2;

// let cond1= a>b;
// let cond2= a<b;

// console.log(cond1||cond2)  //true
// console.log(cond1&&cond2)  //false
// console.log(!(a<b))  //false  it is true but in not

                            //conditional statement

let marks = prompt('Enter Your Marks (0-100)');
let grade;

if(marks>=80 && marks<=100){
    grade = 'A';
}
else if(marks>=70 && marks<=79){
    grade = 'B';
}
else if(marks>=60 && marks<=69){
    grade = 'C';
}

else if(marks>=50 && marks<=59){
    grade = 'D';
}
else if(marks>=0 && marks<=49){
    grade = 'F';
    console.log('Your marks is below 50 so you are fail')
}

console.log('According to your marks Your Grade was', grade);