// bill.js - split the bill between friends
const billText = "87";
const friends = 4;
const wallet = 25;

const bill = Number(billText);
const leftover = bill % friends;

const share = (bill - leftover) / friends;
console.log("Each share:", share);
console.log("Leftover:", leftover);

const isEvenFriends = friends % 2 === 0;
console.log("Are friends even?", isEvenFriends);

const canPay = wallet >= share && bill > 0;
console.log("Enough money in wallet and bill > 0:", canPay);

// აჩვენებს NaN -ს რადგან "ten" პრჭყალებში ციფრი არ წერია ვერ გარდაქმნის რიცხვად
console.log(Number("ten"));