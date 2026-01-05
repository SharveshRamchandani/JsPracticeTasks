let hour = 14;

if (hour < 12) {
    console.log("Good Morning!");
} else if (hour < 18) {
    console.log("Good Afternoon!");
} else {
    console.log("Good Evening!");
}

let day = 3;
let dayName;

switch (day) {
    case 1:
        dayName = "Monday";
        break;
    case 2:
        dayName = "Tuesday";
        break;
    case 3:
        dayName = "Wednesday";
        break;
    default:
        dayName = "Unknown Day";
}
console.log(dayName);

let val = "";
if (val) {
    console.log("Truthy");
} else {
    console.log("Falsy");
}

let val2 = [];
if (val2) {
    console.log("Truthy");
}

let userIdx = 0;
let id = userIdx || 999;
console.log(id);

let idFixed = userIdx ?? 999;
console.log(idFixed); 
