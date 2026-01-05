function factorialLoop(n) {
    if (n < 0) return "Undefined";
    let result = 1;
    for (let i = 2; i <= n; i++) {
        result *= i;
    }
    return result;
}

function factorialRecursive(n) {
    if (n < 0) return "Undefined";
    if (n === 0 || n === 1) {
        return 1;
    }
    return n * factorialRecursive(n - 1);
}

console.log("Factorial Loop (5!):", factorialLoop(5));
console.log("Factorial Recursive (5!):", factorialRecursive(5));
console.log("Factorial Loop (0!):", factorialLoop(0));
console.log("Factorial Recursive (1!):", factorialRecursive(1));
