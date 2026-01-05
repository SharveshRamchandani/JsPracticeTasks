function evaluateGrade(score) {
    if (score < 0 || score > 100) {
        return "Invalid Score";
    } else if (score >= 90) {
        return "Grade: A";
    } else if (score >= 80) {
        return "Grade: B";
    } else if (score >= 70) {
        return "Grade: C";
    } else if (score >= 60) {
        return "Grade: D";
    } else {
        return "Grade: F";
    }
}

console.log("Score 95:", evaluateGrade(95));
console.log("Score 85:", evaluateGrade(85));
console.log("Score 72:", evaluateGrade(72));
console.log("Score 50:", evaluateGrade(50));
console.log("Score 105:", evaluateGrade(105));
