// ---------- Task 2: Demonstrate all JavaScript data types ----------
let storeName = "Super Mart";               // String
let taxRate = 5;                            // Number
let isOpen = true;                          // Boolean
let couponCode = null;                      // Null
let giftCard;                               // Undefined
let storeInfo = { city: "Lucknow", open: 9, close: 21 };  // Object
let paymentModes = ["Cash", "Card", "UPI"]; // Array

console.log("String:", storeName, "->", typeof storeName);
console.log("Number:", taxRate, "->", typeof taxRate);
console.log("Boolean:", isOpen, "->", typeof isOpen);
console.log("Null:", couponCode, "->", typeof couponCode, "(typeof null is 'object' in JavaScript)");
console.log("Undefined:", giftCard, "->", typeof giftCard);
console.log("Object:", storeInfo, "->", typeof storeInfo);
console.log("Array:", paymentModes, "->", typeof paymentModes, "| Array.isArray:", Array.isArray(paymentModes));

// ---------- Task 1: Variables for the bill ----------
let customerName = "";            // String
let purchaseAmount = 0;           // Number
let isPremiumMember = false;      // Boolean
let discountAmount = 0;           // Number
let finalAmount = 0;              // Number
let discountPercent = 0;          // Number

// ---------- Task 3: prompt() to accept name and purchase amount ----------
customerName = prompt("Enter the customer's name:");
purchaseAmount = Number(prompt("Enter the purchase amount (in ₹):"));

// Basic input check
if (!customerName || isNaN(purchaseAmount) || purchaseAmount <= 0) {
  alert("Invalid input. Please refresh the page and enter a valid name and amount.");
} else {

  // ---------- Task 4: confirm() for membership ----------
  isPremiumMember = confirm("Is the customer a premium member?\nOK = Yes, Cancel = No");

  // ---------- Task 7: Comparison operator ----------
  let isEligibleAmount = purchaseAmount >= 2000;

  // ---------- Task 8: Logical operator ----------
  let premiumAndEligible = isPremiumMember && purchaseAmount >= 2000;
  console.log("Premium member with purchase of at least ₹2000:", premiumAndEligible);

  // ---------- Task 9: Ternary operator to decide the discount ----------
  discountPercent = !isEligibleAmount ? 0 : (isPremiumMember ? 20 : 10);

  // ---------- Task 5: Arithmetic operators ----------
  discountAmount = (purchaseAmount * discountPercent) / 100;
  finalAmount = purchaseAmount - discountAmount;

  // ---------- Task 6: Assignment operators ----------
  // Example: add 5% tax to the final amount using +=
  let taxAmount = (finalAmount * taxRate) / 100;
  finalAmount += taxAmount;

  // ---------- Task 10: alert() to display the billing summary ----------
  let membershipStatus = isPremiumMember ? "Premium" : "Regular";

  alert(
    "===== BILLING SUMMARY =====\n" +
    "Customer Name: " + customerName + "\n" +
    "Purchase Amount: ₹" + purchaseAmount.toFixed(2) + "\n" +
    "Membership Status: " + membershipStatus + "\n" +
    "Discount Received: " + discountPercent + "% (₹" + discountAmount.toFixed(2) + ")\n" +
    "Tax (" + taxRate + "%): ₹" + taxAmount.toFixed(2) + "\n" +
    "Final Payable Amount: ₹" + finalAmount.toFixed(2)
  );
}
