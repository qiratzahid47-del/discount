let amount = +prompt("Enter amount: ");
let discount = 0;


if(amount >= 5000) {
    discount = 20;
}
else if(amount >= 3000) {
    discount = 10;
}
else if(amount >= 1000) {
        discount = 5;

}

discountAmount = amount * discount / 100;
finalPrice = amount - discountAmount;

// Result
console.log("Original Price: " + amount);
console.log("Discount %: " + discount);
console.log("Discount Amount: " + discountAmount);