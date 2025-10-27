const doorContainer = document.getElementById("doorContainer");
const leftDoor = document.querySelector(".left-door");
const rightDoor = document.querySelector(".right-door");
const doorText = document.getElementById("doorText");
const resultEl = document.getElementById("result");
const button = document.getElementById("button1");

button.addEventListener("click", () => {
  const boyName = document.getElementById("boyName").value.trim().toLowerCase();
  const girlName = document
    .getElementById("girlName")
    .value.trim()
    .toLowerCase();

  if (!boyName || !girlName) {
    doorText.textContent = "Please enter both names!";
    return;
  }

  let lovePercent;

  // 💖 Special exception for Chuks/Chukwuma and Deborah/Debby
  const boySpecial = ["chuks", "chukwuma"].includes(boyName);
  const girlSpecial = ["deborah", "debby"].includes(girlName);

  if (boySpecial && girlSpecial) {
    lovePercent = 100; // perfect match ❤️
  } else {
    // normal random love percentage
    lovePercent = Math.floor(Math.random() * 100) + 1;
  }

  const resultText = `${boyName.toUpperCase()} ❤️ ${girlName.toUpperCase()} = ${lovePercent}% love`;

  // show result below button
  resultEl.textContent = resultText;

  // show doors
  doorContainer.style.display = "block";
  doorText.textContent = resultText;

  // reset doors
  leftDoor.classList.remove("open");
  rightDoor.classList.remove("open");

  // open doors after small delay
  setTimeout(() => {
    leftDoor.classList.add("open");
    rightDoor.classList.add("open");
  }, 100);
});
// 1. Define a function named printVowelCount that takes a word as a parameter
// function printVowelCount(word) {
//   // 2. Create a string containing all vowels (both lowercase and uppercase)
//   const vowels = "aeiouAEIOU";

//   // 3. Initialize a counter to keep track of the number of vowels
//   let count = 0;

//   // 4. Loop through each character in the word
//   for (let char of word) {
//     // 5. Check if the current character is a vowel
//     if (vowels.includes(char)) {
//       // 6. If it is a vowel, increment the counter by 1
//       count++;
//     }
//   }

//   // 7. Print the result: how many vowels are in the word
//   console.log(`The word "${word}" has ${count} vowels.`);
// }

// // 8. Example usage of the function

// printVowelCount("Chukwuma"); // Output: The word "Chukwuma" has 3 vowels.3

// function factorialIterative(n) {
//   if (n < 0) return "Factorial not defined for negative numbers";

//   let result = 1; // start with 1

//   for (let i = 2; i <= n; i++) {
//     result *= i; // multiply result by i each time
//   }

//   return result;
// }

// // Example usage
// console.log(factorialIterative(5)); // Output: 120
// console.log(factorialIterative(0)); // Output: 1
// console.log(factorialIterative(7)); // Output: 5040
