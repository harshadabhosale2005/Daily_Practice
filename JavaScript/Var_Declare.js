var name="Harshada";

var name="Bhosale";
console.log(name);
// difference between var and let is that var can be redeclared and updated within its scope,
//  while let can be updated but not redeclared within its scope.

var age=26;

function hello(){
    // var age=30;
    console.log(age);
}

hello();
// we can access value of age variable outside and also inside the function hello()
//  because var is function scoped.

// block scope
{
    let app="Instagram";
    console.log(app);
}
// we can access let value only inside the block scope but not outside the block scope.
// if we access app variable outside the block scope then it will give error.

const course="JavaScript";
console.log(course);
// const variable cannot be updated or redeclared within its scope.
// const variable must be initialized at the time of declaration.
const car="Java";
// const car="Python";
console.log(car);
// we cannot redeclare const variable within its scope. It will give error.
let age;
let a;
console.log(age);
console.log(a);