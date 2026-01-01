// 1. Use for loop to iterate from 0 to 100 and print the sum of all numbers.
let sum = 0;

for (let i = 0; i <= 100; i++) {
  sum += i;
}

console.log(sum);

// 2. Use for loop to iterate from 0 to 100 and print the sum of all evens and the sum of all odds. Print sum of evens and sum of odds as array
let evenSum = 0;
let oddSum = 0;

for (let i = 0; i <= 100; i++) {
  if (i % 2 === 0) {
    evenSum += i;
  } else {
    oddSum += i;
  }
}

console.log([evenSum, oddSum]);

// 3. Develop a small script which generate any number of characters random id.
// Example: fe3jo1gl124g , xkqci4utda1lmbelpkm03rba
function generateRandomId(length) {
  let chars = "abcdefghijklmnopqrstuvwxyz0123456789";
  let id = "";

  for (let i = 0; i < length; i++) {
    id += chars[Math.floor(Math.random() * chars.length)];
  }
  return id;
}

console.log(generateRandomId(12));
console.log(generateRandomId(24));

// 4. Create a countries array, check if there is a country or countries containing the word 'and'. If there are countries containing 'and', print it as array. If there is no countrycontaining the word 'and', print 'All these countries are without and'.
const countries = [
  "India",
  "Finland",
  "Sweden",
  "Thailand",
  "Japan",
  "Ireland"
];

let result = [];

for (let country of countries) {
  if (country.toLowerCase().includes("and")) {
    result.push(country);
  }
}

if (result.length > 0) {
  console.log(result);
} else {
  console.log("All these countries are without and");
}

// 5. This is a fruit array , ['banana', 'orange', 'mango', 'lemon'] reverse the order using loop without using a reverse method.
const fruits = ['banana', 'orange', 'mango', 'lemon'];
let reversedFruits = [];

for (let i = fruits.length - 1; i >= 0; i--) {
  reversedFruits.push(fruits[i]);
}

console.log(reversedFruits);

// 6. Declare a function name capitalizeArray. It takes array as a parameter and it returnsthe - capitalizedarray.
function capitalizeArray(arr) {
  let result = [];

  for (let item of arr) {
    result.push(item.toUpperCase());
  }
  return result;
}

console.log(capitalizeArray(["html", "css", "js"]));


// 7. Write a function called sumOfArrayItems, it takes an array parameter and return the sum of all the items. Check if all the array items are number types. If not give return reasonable feedback.
function sumOfArrayItems(arr) {
  let sum = 0;

  for (let item of arr) {
    if (typeof item !== "number") {
      return "All items must be numbers";
    }
    sum += item;
  }
  return sum;
}

console.log(sumOfArrayItems([1, 2, 3, 4]));
console.log(sumOfArrayItems([1, "2", 3]));


// 8. Write a function called modifyArray takes array as parameter and modifies the fifth item of the array and return the array. If the array length is less than five it return'item not found'.
function modifyArray(arr) {
  if (arr.length < 5) {
    return "Item not found";
  }

  arr[4] = arr[4].toUpperCase();
  return arr;
}

console.log(modifyArray(["apple", "banana", "cherry", "date", "mango"]));
console.log(modifyArray(["one", "two", "three"]));


// 9. Write a function which checks if all the items of the array are the same data type.
function sameDataType(arr) {
  let firstType = typeof arr[0];

  for (let item of arr) {
    if (typeof item !== firstType) {
      return false;
    }
  }
  return true;
}

console.log(sameDataType([1, 2, 3]));
console.log(sameDataType(["a", "b", "c"]));
console.log(sameDataType([1, "2", 3]));

// 10. JavaScript variable name does not support special characters or symbols except $ or _. Write a function isValidVariable which check if a variable is valid or invalid variable.
function isValidVariable(variable) {
  let pattern = /^[a-zA-Z_$][a-zA-Z0-9_$]*$/;
  return pattern.test(variable);
}

console.log(isValidVariable("firstName")); // true
console.log(isValidVariable("_age"));      // true
console.log(isValidVariable("$price"));    // true
console.log(isValidVariable("1name"));     // false
console.log(isValidVariable("full-name"));// false


// COMPLETE ASSIGNMENT 36