// Split the restaurant bill between friends

const billText = "87";
const friends = 4;
const wallet = 25;

const bill = Number(billText);

const leftover = bill % friends;
const share = (bill - leftover) / friends;

const isEven = friends % 2 === 0;
const canPay = wallet >= share;
const noLeftover = leftover === 0;
const validPayment = canPay && bill > 0;

console.log(`Total bill: ${bill}`);
console.log(`Number of friends: ${friends}`);
console.log(`Each friend pays: ${share}`);
console.log(`Leftover: ${leftover}`);
console.log(`Even number of friends: ${isEven}`);
console.log(`Enough money in wallet: ${canPay}`);
console.log(`No leftover: ${noLeftover}`);
console.log(`Valid payment: ${validPayment}`);

// Number("ten") returns NaN because "ten" cannot be converted into a number.
console.log(Number("ten"));