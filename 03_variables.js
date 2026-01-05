var oldVariable = "I am a var";
console.log(oldVariable);

if (true) {
    var leakedVar = "I leak out of block scope!";
}
console.log(leakedVar);

let changeMe = "Initial Value";
console.log(changeMe);
changeMe = "New Value";
console.log(changeMe);

if (true) {
    let blockScoped = "I stay inside {}";
    console.log(blockScoped);
}

const pi = 3.14159;
console.log(pi);

const myObject = { name: "Mutable Object" };
myObject.name = "Changed Property";
console.log(myObject.name);
