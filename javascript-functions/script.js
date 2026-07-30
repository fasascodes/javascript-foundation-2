// ========================================
// String Manipulation Functions
// ========================================

// 1. Reverse a String
function reverseString(str) {
    return str.split("").reverse().join("");
}

console.log("Reverse String:");
console.log(reverseString("JavaScript"));


// 2. Count Characters
function countCharacters(str) {
    return str.length;
}

console.log("\nCount Characters:");
console.log(countCharacters("Hello World"));


// 3. Capitalize Words
function capitalizeWords(sentence) {
    return sentence
        .split(" ")
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");
}

console.log("\nCapitalize Words:");
console.log(capitalizeWords("welcome to javascript programming"));


// ========================================
// Array Functions
// ========================================

const numbers = [10, 25, 8, 42, 15, 3];

// 4. Find Maximum
function findMaximum(arr) {
    return Math.max(...arr);
}

// 5. Find Minimum
function findMinimum(arr) {
    return Math.min(...arr);
}

console.log("\nMaximum Number:");
console.log(findMaximum(numbers));

console.log("Minimum Number:");
console.log(findMinimum(numbers));


// 6. Sum of Array
function sumArray(arr) {
    return arr.reduce((sum, num) => sum + num, 0);
}

console.log("\nSum of Array:");
console.log(sumArray(numbers));


// 7. Filter Array
function filterArray(arr, condition) {
    return arr.filter(condition);
}

console.log("\nFiltered Array (Numbers Greater Than 15):");
console.log(filterArray(numbers, num => num > 15));


// ========================================
// Mathematical Functions
// ========================================

// 8. Factorial
function factorial(num) {
    if (num < 0) {
        return "Factorial is not defined for negative numbers.";
    }

    let result = 1;

    for (let i = 1; i <= num; i++) {
        result *= i;
    }

    return result;
}

console.log("\nFactorial:");
console.log(factorial(5));


// 9. Prime Number Check
function isPrime(num) {
    if (num <= 1) {
        return false;
    }

    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) {
            return false;
        }
    }

    return true;
}

console.log("\nPrime Number Check:");
console.log("17:", isPrime(17));
console.log("20:", isPrime(20));


// 10. Fibonacci Sequence
function fibonacci(n) {
    let sequence = [];

    if (n <= 0) {
        return sequence;
    }

    if (n >= 1) {
        sequence.push(0);
    }

    if (n >= 2) {
        sequence.push(1);
    }

    for (let i = 2; i < n; i++) {
        sequence.push(sequence[i - 1] + sequence[i - 2]);
    }

    return sequence;
}

console.log("\nFibonacci Sequence:");
console.log(fibonacci(10));