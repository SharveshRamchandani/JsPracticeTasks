function countVowels(str) {
    let count = 0;
    let vowels = "aeiouAEIOU";

    for (let char of str) {
        if (vowels.includes(char)) {
            count++;
        }
    }
    return count;
}

let text = "JavaScript is Amazing";
console.log(`Text: "${text}"`);
console.log("Vowel Count:", countVowels(text));
