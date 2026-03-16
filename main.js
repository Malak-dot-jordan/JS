let text = "Hello World";

let name = "Malak";
let message = "Hello " + name;

let a = 10;
let b = 5;
let result = a + b;

let math = 100 + ((10 - 5) * 2) / 5;

console.log(text);
console.log(message);
console.log(result);
console.log(math);

const city = "Amman";
let age = 20;

console.log(city);
console.log(age);

age = 21;

console.log(age);
let firstName = "Malak";
let userAge = 22;
let student_ID = 101;

console.log(firstName);
let res = 100 + ((10 - 5) * 2) / 5;

console.log(res);
function sayHello() {
  console.log("Hello");
}

sayHello();
////////////////////////////////////
const greet = function () {
  console.log("Welcome");
};

greet();
////////////////////////////////////
const square = function (number) {
  console.log(number * number);
};

square(4);
square(5);
////////////////////////////////////
const introduction = function (name, age) {
  console.log("Hello my name is " + name + " and I am " + age);
};

introduction("Malak", 22);
//////////////////////////////////
const add = function (a, b) {
  return a + b;
};

const subtract = function (a, b) {
  return a - b;
};

console.log(add(10, 5));
console.log(subtract(10, 5));
////////////////////////////////
console.log(10);

let rounded = Math.round(1.6);
console.log(rounded);
////////////////////////////////
let c = 10;
let d = a;

a = 20;

console.log(c);
console.log(d);
///////////////////////////////
let person = {
  name: "John"
};

let anotherPerson = person;

anotherPerson.name = "Mark";

console.log(person.name);
////////////////////////////////
let isStudent = true;
let isTeacher = false;

console.log(isStudent);
////////////////////////////////
console.log(10 > 5);
console.log(10 < 5);
console.log(5 === 5);
console.log(5 !== "5");
/////////////////////////////////
console.log(true && false);
console.log(true || false);
console.log(!true);
//////////////////////////////
let avg = 20;

if (avg >= 18) {
  console.log("Adult");
}
//////////////////////////////
let number = 5;

if (number > 10) {
  console.log("Greater");
} else {
  console.log("Smaller");
}
/////////////////////
const per = "John";

function gre() {
  console.log("Hello " + per);
}

gre();
////////////////////////
function greeting(name) {
  let firstName = name;
  console.log("Hello " + firstName);
}

greeting("Malak");
////////////////////////
const toggle = function () {
  let light = "OFF";

  return function () {
    if (light === "OFF") {
      light = "ON";
    } else {
      light = "OFF";
    }

    return light;
  };
};

const lightSwitch = toggle();

console.log(lightSwitch());
console.log(lightSwitch());
/////////////////////////
console.log(x);
var x = 10;
////////////////////////
const fruits = ["Apple", "Banana", "Mango"];

console.log(fruits);
////////////////////////
const numbers = [10, 20, 30];

console.log(numbers[0]);
console.log(numbers[1]);
///////////////////////
const nums = [1, 2, 3];

nums[0] = 5;

console.log(nums);
//////////////////
let arr = [1,2];
arr.push(3);

console.log(arr);
arr.pop();
arr.shift();
arr.unshift(10);
/////////////////////////
let letters = ["H","e","l","l","o"];

console.log(letters.join(""));
//////////////////////////////
const obj = {
  name: "Malak",
  age: 22
};

console.log(obj.name);

obj.age = 23;

console.log(obj);
/////////////////////
const createPerson = function(name, age){
  return {
    name: name,
    age: age
  };
};

let p1 = createPerson("Malak",22);

console.log(p1);

//////////////////////////
let i = 0;

while (i < 5) {
  console.log(i);
  i++;
}
for(let i = 0; i < 5; i++){
  console.log(i);
}
for(let i=0;i<10;i++){

  if(i===3){
    continue;
  }

  if(i===7){
    break;
  }

  console.log(i);
}
const num = [1,2,3,4];

for(let i=0;i<num.length;i++){
  console.log(num[i]);
}
const na = "Malak";

for(let i=0;i<na.length;i++){
  console.log(na[i]);
}
const countdown = function(number){

  console.log(number);

  if(number === 0){
    return;
  }

  countdown(number - 1);
};

countdown(5);
const sum = function(number){

  if(number === 0){
    return 0;
  }

  return number + sum(number - 1);
};

console.log(sum(5));