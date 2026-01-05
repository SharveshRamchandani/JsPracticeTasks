function calculateStats(arr) {
    if (arr.length === 0) return { sum: 0, average: 0 };

    let sum = 0;
    for (let num of arr) {
        sum += num;
    }

    let average = sum / arr.length;
    return { sum, average };
}

let dataset = [10, 20, 30, 40, 50];
let stats = calculateStats(dataset);

console.log("Dataset:", dataset);
console.log("Sum:", stats.sum);
console.log("Average:", stats.average);
