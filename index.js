// Section 1 - Variables & Operators //

//Q1- BASIC CALCULATOR //

let num1 = 2;
let num2 = 4;

console.log(num1 + num2);
console.log(num1 - num2);
console.log(num1 * num2);
console.log(num2 / num1);
console.log(num2 % num1);

// Q2- SWAP TEO NO. //

a = 10;
b = 20;
c = a ;

console.log(`Before Swapping : a = ${a} b = ${b}`);
console.log(`After Swapping : a = ${b} b = ${c}`);

// Q3- STUDENT MARKS //

let eng = 85;
let math = 90;
let sci = 80;

let totalMarks = eng + math + sci;
let averageMarks = totalMarks / 3;
let percentage = (totalMarks / 300) * 100;

console.log("Total Marks:- " + totalMarks);
console.log("Average Marks:- " + averageMarks);
console.log("Percentage:- " + percentage +"%");


// Q4- SHOPPING BILL //

let productPrice = 200 ;
let quantity = 5 ;
let discountRate = 0.10 ;

let originalBill = productPrice * quantity ;
let discountAmount = originalBill * discountRate ;
let finalBill = originalBill - discountAmount ;

console.log("Original Bill :- " ,originalBill + ".Rs");
console.log("Discount Amount :- ", discountAmount +".Rs" );
console.log("Final Bill :- " , finalBill + ".Rs");

//Q5- AREA CALCULATOR //

let length = 10;
let width = 5;

let areaOfRectangle = length * width ;
let perimeterOfRectangle = 2 * (length + width) ;

console.log("Length : " , length + "cm");
console.log("Width :" , width + "cm");
console.log("Area Of Rectangle :" , areaOfRectangle + "cm");
console.log("Perimeter Of Rectangle :" , perimeterOfRectangle + "cm");

// Section 2 - Comparison & Logical Operators//

//Q6- EVEN OR ODD //

var a = 10;

if (a%2 ==0) {
    console.log("Even Number");
}else {
    console.log("Odd Number");
}

//Q7- POSITIVE , NEGATIVE OR ZERO//

const number = 30;

const isPositive = number > 0 && "Positive";
const isNegative = number < 0 && "Negative";
const isZero = number === 0 && "Zero";

const result = isPositive || isNegative || isZero ;

console.log(result);

//Q8- GREATER NUMBER//

number1 = 30;
number2 = 7;

if (number1 > number2) {
    console.log("First Number Is Greater");
}else if(number1 < number2) {
    console.log("Second Number Is Greater");
}else {
    console.log("Both Number Are Equal");
}

//Q9- LARGEST OF THREE NUMBERS//

// largestNo = (num_1 , num_2 ,num_3) 

// largestNo = (7 , 11, 2007)

// {let largest ;
         
// if (num_1 >= num_2 && num_1 >= num_3) {
//     largest = num_1;
// }else if (num_2 >= num_1 && num_2 >= num_3){
//     largest = num_2;
// }else {
//     largest = num_3;
// } return largest;}

// console.log("Largest :",largestNo);

//Q10- VOTING ELIHIBILITY //

Age = 18;

if (Age >= 18) {
    console.log("Eligible To Vote");
}else{
    console.log("Not Eligible To Vote");
}

//Q11- DRIVING ELIGIBILITY //

let age = 18;
const hasLicense = true;

if (age >= 18 && hasLicense) {
  console.log("The person can drive.");
} else {
  console.log("The person cannot drive.");
}

//Q12- NUMBER RANGE//

let num = 50;

if (num >= 10 && num <= 100) {
    console.log("Number Is Between 10 To 100");
}else{
    console.log("Number Is Not Between 10 To 100");
}