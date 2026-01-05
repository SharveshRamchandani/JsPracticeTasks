console.log("For Loop:");
for (let i = 0; i < 3; i++) {
    console.log(i);
}

console.log("While Loop:");
let count = 0;
while (count < 3) {
    console.log(count);
    count++;
}

console.log("Do-While Loop:");
let j = 5;
do {
    console.log(j);
    j++;
} while (j < 5);


let fruits = ["Apple", "Banana", "Cherry"];
console.log(fruits);

console.log(fruits[0]);
console.log(fruits[fruits.length - 1]);

fruits.push("Date");
console.log(fruits);

fruits.pop();
console.log(fruits);

fruits.forEach((fruit, index) => {
    console.log(index, fruit);
});


function greet(name) {
    return `Hello, ${name}!`;
}
console.log(greet("Alice"));

const square = function (number) {
    return number * number;
};
console.log(square(4));

const add = (a, b) => a + b;
console.log(add(10, 20));

const double = n => n * 2;
console.log(double(5));


let numbers = [1, 2, 3, 4, 5];

let doubled = numbers.map(n => n * 2);
console.log(doubled);

let evens = numbers.filter(n => n % 2 === 0);
console.log(evens);
