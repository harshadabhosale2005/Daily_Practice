// Conditional statements in JavaScript allow you to execute different blocks of code based 
// on certain conditions. The most common conditional statements are `if`, `else if`, and `else`. 
// Here's a brief overview of how they work:

// 1. **If Statement**: The `if` statement evaluates a condition, and if the condition is true,
//  it executes the block of code inside it.

// synatax: if (condition) {
//     // code to be executed if the condition is true
// }

// example:
let age=35 
if (age > 18) {
    console.log("age is greater than 18");
}


// 2. **Else If Statement**: The `else if` statement allows you to check multiple conditions.
// If the first condition is false, it checks the next condition, and so on.

// synatax: 
// if (condition1) {
//     // code to be executed if condition1 is true
// } 
// else {
    // code to be executed if conditions are false
// }   

// example:
let markss=75
if (markss >= 60) {
    console.log("Grade A");
} else {
    console.log("Fail");
}



// QUE : Check whether a person is eligible for voting or not.`
age =20;

if (age > 18) {
    console.log("Eligible for voting");
}
else{
    console.log("Not Eligible for voting");
}

// QUE: Check whether a number is even or odd.
num=2;

if (num % 2 == 0) {
    console.log("Even Number");
}
else {
    console.log("Odd Number");
}



// 3. **if else if else (Ladder) statement**:

// The `if else if else` ladder statement allows you to check multiple conditions in a sequential manner. 
// It evaluates each condition one by one until it finds a true condition, and then executes the 
// corresponding block of code.

// syntax: 
// if (condition1) {
//     // code to be executed if condition1 is true
// } else if (condition2) {
//     // code to be executed if condition2 is true
// } else if (condition3) {
//     // code to be executed if condition3 is true
// } else {
//     // code to be executed if none of the conditions are true
// }

// example:
let mark = 25;

if (mark >= 90) {
    console.log("Grade A");
} else if (mark >= 80) {
    console.log("Grade B");
} else if (mark >= 70) {
    console.log("Grade C");
} else {
    console.log("Fail");
}  



    // QUE : Positive, Negative or Zero Number
    let number = -10;

    if (number > 0) {
        console.log("Positive Number");
    } else if (number < 0) {
        console.log("Negative Number");
    } else {
        console.log("Zero Number");
    }

    // 4. Nested if else statement:
    //  nested if else statements are used when you have multiple conditions to check, and you want to perform different 
    // actions based on those conditions. You can place an `if` statement inside another `if` or `else` block.

    // syntax:
    // if (condition1) {
    //     // code to be executed if condition1 is true
    //     if (condition2) {     
    //     // code to be executed if condition2 is true
    //     }
    //     else {
    //     // code to be executed if condition2 is false
    //     }
    // } else {
    //     // code to be executed if condition1 is false
    // }

    // example:
    let  ages=21;
    let marks=85;

    if (ages >= 18) {
        if (marks >= 80) {
            console.log("Eligible for scholarship");        
        }
        else {
            console.log("Not Eligible for scholarship");
        }
    }else {
        console.log("Not Eligible for scholarship");
    }
    
    

    // QUE: login creditional use user nad password and check if user is admin or not.
    let username = "harshada";
    let password = "harshada123";

    if (username === "harshada" && password === "harshada123") {
        console.log("Login successful.");
    } else {
        console.log("Invalid credentials.");
    }
