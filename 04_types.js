let str = "Hello World";
let str2 = 'Single Quotes';
let str3 = `Backticks (Template Literal)`;
console.log("String:", str, typeof str);

let num = 42;
let floatNum = 3.14;
console.log("Number:", num, typeof num);

let isTrue = true;
let isFalse = false;
console.log("Boolean:", isTrue, typeof isTrue);

let notAssigned;
console.log("Undefined:", notAssigned, typeof notAssigned);

let emptyValue = null;
console.log("Null:", emptyValue, typeof emptyValue);

let bigNumber = 9007199254740991n;
console.log("BigInt:", bigNumber, typeof bigNumber);

let sym = Symbol("unique");
console.log("Symbol:", sym, typeof sym);


console.log("'5' + 2 =", '5' + 2);
console.log("'5' - 2 =", '5' - 2);
console.log("'5' * '2' =", '5' * '2');

let s = "123";
let n = Number(s);
console.log(n, typeof n);

let x = 456;
let sx = String(x);
console.log(sx, typeof sx);

let b = Boolean(1);
let b2 = Boolean(0);
console.log(b, b2);

let invalidNum = Number("hello");
console.log(invalidNum);
console.log(isNaN(invalidNum)); 
