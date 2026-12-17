// ---------- Task 1: Array of objects (5+ food items) ----------
const menu = [
  { id: 1, name: "Veg Burger",      price: 120, available: true },
  { id: 2, name: "Paneer Pizza",    price: 350, available: true },
  { id: 3, name: "Masala Dosa",     price: 150, available: true },
  { id: 4, name: "Chicken Biryani", price: 280, available: false },
  { id: 5, name: "Cold Coffee",     price: 90,  available: true },
  { id: 6, name: "Chole Bhature",   price: 180, available: true }
];

// ---------- Task 2: Demonstrate all JavaScript data types ----------
let restaurantName = "Spice Garden";          // String
let gstRate = 5;                              // Number
let isOpenNow = true;                         // Boolean
let promoCode = null;                         // Null
let tableNumber;                              // Undefined
let restaurantInfo = { city: "Lucknow", rating: 4.5 };   // Object
let paymentModes = ["Cash", "Card", "UPI"];   // Array

console.log("String:", restaurantName, "->", typeof restaurantName);
console.log("Number:", gstRate, "->", typeof gstRate);
console.log("Boolean:", isOpenNow, "->", typeof isOpenNow);
console.log("Null:", promoCode, "->", typeof promoCode, "(typeof null gives 'object' in JavaScript)");
console.log("Undefined:", tableNumber, "->", typeof tableNumber);
console.log("Object:", restaurantInfo, "->", typeof restaurantInfo);
console.log("Array:", paymentModes, "->", typeof paymentModes);

// ---------- Array utility methods (results shown with console.log) ----------

// Task 6: map() - names of all available food items
const availableNames = menu
  .filter(function (item) { return item.available; })
  .map(function (item) { return item.name; });
console.log("Available food items:", availableNames);

// Task 7: filter() - food items with price below Rs.200
const cheapItems = menu.filter(function (item) {
  return item.price < 200;
});
console.log("Food items below Rs.200:", cheapItems);

// Task 8: forEach() - name and price of each available item
console.log("Available items with price:");
menu.forEach(function (item) {
  if (item.available) {
    console.log(item.name + " - Rs." + item.price);
  }
});

// Task 9: reduce() - total value of all food items in the menu
const menuTotal = menu.reduce(function (sum, item) {
  return sum + item.price;
}, 0);
console.log("Total value of all menu items: Rs." + menuTotal);

// ---------- Tasks 3, 4, 5: Take the order ----------
let customerName = prompt("Enter your name:");
let itemId = Number(prompt(
  "Menu:\n" +
  menu.map(function (item) {
    return item.id + ". " + item.name + " - Rs." + item.price + (item.available ? "" : " (Not available)");
  }).join("\n") +
  "\n\nEnter the Item ID you want to order:"
));
let quantity = Number(prompt("Enter the quantity:"));

// Task 5: find() - search the food item using its Item ID
const selectedItem = menu.find(function (item) {
  return item.id === itemId;
});
console.log("Selected food item:", selectedItem);

if (!customerName || isNaN(quantity) || quantity <= 0) {
  alert("Invalid input. Please refresh the page and try again.");
} else if (selectedItem === undefined) {
  alert("Sorry, no food item found with Item ID " + itemId + ".");
} else if (!selectedItem.available) {
  alert("Sorry, " + selectedItem.name + " is currently not available.");
} else {

  // Task 4: confirm() - registered member?
  let isRegistered = confirm("Are you a registered member of the restaurant?\nOK = Yes, Cancel = No");

  // Task 10: Arithmetic and assignment operators
  let totalAmount = selectedItem.price;   // assignment
  totalAmount *= quantity;                // assignment + arithmetic (price x quantity)

  // Task 11: Comparison and logical operators
  let isBigOrder = totalAmount >= 500;
  let registeredBigOrder = isRegistered && isBigOrder;
  console.log("Registered member with order of Rs.500 or more:", registeredBigOrder);

  // Task 12: Ternary operator for the discount
  let discountPercent = !isBigOrder ? 0 : (isRegistered ? 15 : 5);

  let discountAmount = (totalAmount * discountPercent) / 100;
  let finalAmount = totalAmount;
  finalAmount -= discountAmount;          // update the bill

  // Task 13: alert() - final billing summary
  alert(
    "===== BILLING SUMMARY =====\n" +
    "Customer Name: " + customerName + "\n" +
    "Food Item: " + selectedItem.name + "\n" +
    "Quantity: " + quantity + "\n" +
    "Total Amount: Rs." + totalAmount.toFixed(2) + "\n" +
    "Discount Received: " + discountPercent + "% (Rs." + discountAmount.toFixed(2) + ")\n" +
    "Final Payable Amount: Rs." + finalAmount.toFixed(2)
  );
}
