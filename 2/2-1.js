let file = "./2-test.txt";
let fs = require("fs");
const { type } = require("os");
let str = fs.readFileSync(file).toString();
let arr = str.split(",");
for (let i = 0; i < arr.length; i++) {
  arr[i] = arr[i].split("-");
}
arr = arr.map((row) => row.map((el) => Number(el)));

let answel = 0;
for (let i = 0; i < arr.length; i++) {
  for (let el = arr[i][0]; el <= arr[i][1]; el++) {
    if (
      el.toString().substring(0, el.toString().length / 2) ==
      el.toString().substring(el.toString().length / 2)
    ) {
      answel += el;
    }
  }
}
console.log(answel);
