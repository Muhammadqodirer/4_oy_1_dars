// 1.1    yosh chiqarish  declaration

export function showAge1(age1) {
    console.log(`Siz ${age1} yoshdasiz`);

}

showAge1(20);

// 1.2 yosh chiqarish  expression

export const showAge2 = function (age2) {
    console.log(`Siz ${age2} yoshdasiz`);

}

showAge2(20);

// 1.3  yosh chiqarish arrow

export const showAge3 = (age3) => {
    console.log(`Siz ${age3} yoshdasiz`);

}

showAge3(20);





// 2.1    ikki sonni qo'shish declaration

export function addNumbers1(a, b) {
    console.log("Ikki son yig'indisi: ", a + b);

}
addNumbers1(2, 3);



// 2.2 expression

export const addNumbers2 = function (x, y) {
    console.log("Ikki son yig'indisi: ", x + y);

}
addNumbers2(2, 3);


// 2.3   arrow 

export const addNumbers3 = (m, n) => {
    console.log("Ikki son yig'indisi: ", m + n);

}
addNumbers3(10, 17);





// 3.1  salomlashish declaration

export function greet1(name1) {
    console.log(`Salom ${name1}`);

}
greet1("Mansurbek");



// 3.2   expression

export const greet2 = function (name2) {
    console.log(`Salom ${name2}`);

}
greet2("Alijon");


// 3.3   arrow 

export const greet3 = (name3) => {
    console.log(`Salom ${name3}`);

}
greet3("Azizbek");





// 4.1  full Name chiqarish declaration

export function fullName1(firstName1, lastName1) {
    return `${firstName1} ${lastName1}`
}

console.log(fullName1('Mansurbek', "Ergashov"));


// 4.2  expression

export const fullName2 = function (firstName2, lastName2) {
    return `${firstName2} ${lastName2}`
}

console.log(fullName2('Odiljon', "Olimov"));


// 4.3 arrow 

export const fullName3 = (firstName3, lastName3) => {
    return `${firstName3} ${lastName3}`
}

console.log(fullName3('Avazbek', "Bahromov"));



// 5.1  to'rtburchak perimetri declaration

export function rectanglePerimeter(width, height) {
    console.log("To'rtburchak perimetri: ", 2 * (width + height));

}
rectanglePerimeter(2, 6);


// 5.2  expression

export let rectanglePerimeter2 = function (width2, height2) {
    console.log("To'rtburchak perimetri: ", 2 * (width2 + height2));

}
rectanglePerimeter2(2, 7);

// 5.3 arrow

export let rectanglePerimeter3 = (width3, height3) => {
    console.log("To'rtburchak perimetri: ", 2 * (width3 + height3));

}
rectanglePerimeter3(3, 8);





export // 6.1  uchburchakning uch tomonini chiqarish declaration 

function triangleSides(a1, b1, c1) {
    console.log(`a tomon: ${a1}\nb tomon: ${b1} \nc tomon: ${c1}`);

}
triangleSides(4, 5, 3);


// 6.2 expression

export let triangleSides2 = function (a2, b2, c2) {
    console.log(`a tomon: ${a2}\nb tomon: ${b2} \nc tomon: ${c2}`);

}
triangleSides2(5, 5, 3);


// 6.3 arrow

export let triangleSides3 = (a3, b3, c3) => {
    console.log(`a tomon: ${a3}\nb tomon: ${b3} \nc tomon: ${c3}`);

}
triangleSides3(5, 5, 5);





// 7.1  sonning kvadaratini chiqarish declaration

export function squareNumber(number) {
    console.log(`${number} sonining kvadrati: , number  2`);

}

squareNumber(5);



// 7.2   expression

export let squareNumber2 = function (number2) {
    console.log(`${number2} sonining kvadrati: , number2  2`);

}

squareNumber2(27);



// 7.3    arrow

export let squareNumber3 = (number3) => {
    console.log(`${number3} sonining kvadrati: , number3 ** 2`);

}

squareNumber3(12);




// 8.1  hayvon haqida ma'lumot chiqarish declaration

export function animalInfo(animal, agee) {
    console.log(`Bu ${animal} ${agee} yoshda`);

}

animalInfo("Mushuk", 3);


// 8.2  expression

export const animalInfo2 = function (animal2, agee2) {
    console.log(`Bu ${animal2} ${agee2} yoshda`);

}

animalInfo2("Mushuk", 3);


// 8.3  arrow

export const animalInfo3 = (animal3, agee3) => {
    console.log(`Bu ${animal3} ${agee3} yoshda`);

}
animalInfo3("Mushuk", 3);



// 9.1  salom dunyo chiqarish declaration

export function sayHello() {
    console.log("Salom Dunyo");

}

sayHello();


// 9.2 expression

export const sayHello2 = function () {
    console.log("Salom Dunyo");

}

sayHello2();


// 9.3   arrow

export const sayHello3 = () => {
    console.log("Salom Dunyo");

}

sayHello3();




// 10.1   5 ta ism qabul qilib ularni ketma-ket chiqarish declaration

export function printNmaes(namee1, namee2, namee3, namee4, namee5) {
    console.log(`${namee1}\n${namee2}\n${namee3}\n${namee4}\n${namee5}`);

}
printNmaes("Ali", "Vali", "Olim", "Ahmad", "Aziz");



// 10.2  expression

export const printNmaes2 = function (namee10, namee20, namee30, namee40, namee50) {
    console.log(`${namee10}\n${namee20}\n${namee30}\n${namee40}\n${namee50}`);

}
printNmaes2("Ali", "Vali", "Olim", "Ahmad", "Aziz");


// 10.3 arrow 

export const printNmaes3 = (namee100, namee200, namee300, namee400, namee500) => {
    console.log(`${namee100}\n${namee200}\n${namee300}\n${namee400}\n${namee500}`);

}
printNmaes3("Ali", "Vali", "Olim", "Ahmad", "Aziz");