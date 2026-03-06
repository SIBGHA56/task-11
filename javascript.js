// JavaScript Operators and Conditional Statements Lesson

// 1. Arithmetic Operators
let price = 100;
let tax = 10;
let total = price + tax; // Addition
let discount = total * 0.1; // Multiplication
let finalPrice = total - discount; // Subtraction
let remainder = 10 % 3; // Modulo (remainder)

console.log("Total:", total);
console.log("Final Price:", finalPrice);
console.log("Remainder:", remainder);

// Practice Task: Calculate total cost with 5% tax
let itemCost = 50;
let taxRate = 0.05;
let costWithTax = itemCost + (itemCost * taxRate);
console.log("Cost with tax:", costWithTax);

// 2. Assignment Operators
let score = 10;
score = score + 5; // Standard assignment
score += 5; // Add and assign
score -= 2; // Subtract and assign
console.log("Score:", score);

// Practice Task: Update user balance
let balance = 100;
balance += 50;
balance -= 20;
console.log("Balance:", balance);

// 3. Comparison Operators
let age = 18;
let minAge = 18;
let isAdult = age >= minAge; // Greater than or equal
let isNotEqual = age != 20; // Not equal
let isLess = age < 25; // Less than

console.log("Is Adult:", isAdult);
console.log("Not Equal:", isNotEqual);

// Practice Task: Check if age is valid
let userAge = 16;
let isValid = userAge >= 13;
console.log("Valid Age:", isValid);

// 4. Difference between == and ===
let numStr = "10";
let numVal = 10;

// == checks value only (type coercion)
console.log("Value Equal:", numStr == numVal); // true

// === checks value and type
console.log("Strict Equal:", numStr === numVal); // false

// Practice Task: Check strict equality
let str = "5";
let num = 5;
console.log("Strict Check:", str === num); // false

// 5. Logical Operators
let isLoggedIn = true;
let hasPermission = true;

// && (AND) - both must be true
let canAccess = isLoggedIn && hasPermission;

// || (OR) - one must be true
let canGuest = !isLoggedIn || hasPermission;

// ! (NOT) - reverses boolean
let isNotGuest = !canGuest;

console.log("Can Access:", canAccess);
console.log("Can Guest:", canGuest);

// Practice Task: Login check
let username = "admin";
let password = "123";
let validUser = username === "admin";
let validPass = password === "123";
let loginSuccess = validUser && validPass;
console.log("Login Success:", loginSuccess);

// 6. Unary Operators
let count = 1;
count++; // Increment
count--; // Decrement
console.log("Count:", count);

// Practice Task: Counter
let items = 0;
items++;
items++;
console.log("Items:", items);

// 7. Ternary Operator
let status = "pass";
let message = status === "pass" ? "You passed!" : "You failed.";
console.log("Message:", message);

// Practice Task: Age check message
let ageCheck = 20;
let ageMsg = ageCheck >= 18 ? "Adult" : "Minor";
console.log("Age Message:", ageMsg);

// 8. Conditional Statements (if, else if, else)
let examScore = 85;
let grade;

if (examScore >= 90) {
    grade = "A";
} else if (examScore >= 80) {
    grade = "B";
} else if (examScore >= 70) {
    grade = "C";
} else {
    grade = "F";
}

console.log("Grade:", grade);

// Practice Task: Grade logic
let score2 = 75;
let result = "";
if (score2 >= 60) {
    result = "Pass";
} else {
    result = "Fail";
}
console.log("Result:", result);

// 9. Switch Statement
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
        dayName = "Other Day";
}

console.log("Day Name:", dayName);

// Practice Task: Day switch
let dayNum = 5;
let dayText = "";
switch (dayNum) {
    case 5:
        dayText = "Friday";
        break;
    default:
        dayText = "Weekday";
}
console.log("Day Text:", dayText);

// 10. Final Real-World Mini Problem
// Scenario: Shopping Discount Logic
// If total > 100, give 10% off.
// If total > 50, give 5% off.
// Otherwise, no discount.

let cartTotal = 120;
let discountAmount = 0;

if (cartTotal > 100) {
    discountAmount = cartTotal * 0.10;
} else if (cartTotal > 50) {
    discountAmount = cartTotal * 0.05;
} else {
    discountAmount = 0;
}

let finalTotal = cartTotal - discountAmount;

console.log("Cart Total:", cartTotal);
console.log("Discount:", discountAmount);
console.log("Final Total:", finalTotal);