console.log('loops');

//print all even number from 0 to 100

/*for(let i=0; i<=100; i++){
    if(i%2===0){
        console.log('i =',i)
    }
}*/

//guess number game

/*let gamenum = 45;

let userNum = prompt('Guess number :');

while(userNum != gamenum){
   userNum =  prompt('try again and guess the correct number');
}

console.log('Congratulation you guess the number');*/

//find sum of number 1 to 10

/*let sum = 0;

for(let i=1; i<=10; i++){
    //sum = sum+i;
    sum+=i;
}

console.log('sum of 1 to 10 is:',sum);*/


//table of 5

/*let n = 5;

for(let i = 1; i<=10; i++){
    console.log(n*i);
}*/

/*let count = 0;

for(let i=0; i<=100; i++){
    if(i%2===0){
        console.log('even number is:',i);
        count++;
    }
}

console.log(count);*/

let sum = 0;

for(let i=1; i<=50; i++){
    if(i%5===0){
        console.log('mutiple of 5 is:', i);
       sum +=i;
    }
}
console.log(sum);
