/*console.log('fuctions and string task');

let firstname = prompt("Enter your fisrtname:");
let lastname = prompt("Enter your lastname:");
let birthyear = prompt("Your Birthyear:");

console.log("YOUR FIRST NAME IS " + firstname.toUpperCase());
console.log("YOUR LAST NAME IS " + lastname.toLowerCase());

// if(birthyear<2026){
//     console.log('YOUR BIRTH IS:'+ birthyear);
// }else{
//     console.log('incorrect date of birth write correct birth date!')
// }

let by = birthyear<2026? 'YOUR BIRTH IS:'+ birthyear : 'incorrect date of birth write correct birth date!';

console.log(`YOUR FULL DETAIL IS: 
    FULL NAME IS ${firstname + lastname} AND YOUR BIRTH YEAR IS ${birthyear}`)*/


/* BASIC CALCULTAOR*/ 
/*

let num1 = Number(prompt("enter first number"));
let num2 = Number(prompt("enter second number"));
let operator = prompt("enter first operator (+,-,/,*");


console.log()

function calculator(a,b,op){
    if(op==="+"){
        return a+b;
    }
    else if(op ==="-"){
        return a-b;
    }
    else if(op==="/"){
        return a/b;
    }
    else if(op ==="*"){
        return a*b;
    }
};

let result = calculator(num1, num2, operator);
console.log("RESULT:",result);
alert("RESULT : "+result);

*/


let vegies = ['tomato','potato','kachalo','ladyfingers','chilli'];
for(let [index,veg] of vegies.entries()){
    console.log(index + "=" + veg)
};
console.log(vegies.length);

//replace

let deletedveg = vegies.splice(2,1);
console.log(`THE deleted veg is ${deletedveg}`)

console.log(vegies);



