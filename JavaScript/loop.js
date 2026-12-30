// Loops : is a programming construct that allows you to repeat a block of code multiple times based on a condition. There are several types of loops in JavaScript, including:

// 1. **For Loop**: The `for` loop is used when you know in advance how many times you want to 
// execute a statement or a block of statements.

// syntax:
// for (initialization; condition; increment/decrement) {
//     // code to be executed
// }

// let i=0; we can declare var here also
for ( let i = 0; i <=10; i++) {
    console.log(i);
}

// QUE: print even number
for (let i=2; i<=20; i++){
    if (i % 2==0){
        console.log(i);
    }
}


// 2. **While Loop** : The while loop is used to when we don't know in advance how many times you
//  want to execute a statement or a block of statements.
// syntax: initialization;
// while(condition){
    // code to be execute
    // Increment++ / Decrement--
// }


let i=1;
while(i<=50){
    console.log(i);
    i++
}


// 3. Do-While Loop:

// syntax: initialize;
// do{
//     Code to be execute
//     inc / decre
// }while(condition)

let j=1;
do{
    console.log(j);
    j++;
}while(j<=5);


// break statement : break statement use to 

for (let i=1; i<=10; i++){
    if(i==5){
        break;
    }
    console.log(i);
}

// hyamde code comdition true jhal asel tr break hoil pudhe print nahi honar

let z=1;

while(z<=10){
    if(z==5){
        break;
    }
    console.log(z);
    z++;
}


// continue statement: is use to skip particular value 
console.log("Continue Statement")

for(let c=1; c<=10; c++){
    if(c%2==0){
       
        continue;
    }
    console.log(c);
}
console.log("hiii");
let h=1;

while(h<=20){
    if(h==5){
        h++;
        continue;

    }
    console.log(h)
    h++;
}

// Switch Statement:

// // Switch(expression){
// //     case 1:
// //         Code to be execute;
// //         break;
//        case 2:
//             Code to be execute
//             break;
//         case 3:
//             code to be execute
//             break;
    
// //     default:
// //         code to be execute;
// // }

let num1=50;
let num2=20;
let oper="+"
switch("+"){
    case "+":
        console.log("Addition");
        break;
    case "-":
        console.log("Subtraction")
        break;
    default:
        console.log("Invalid operator")

}