let file = "./1.txt";
let fs = require("fs");
let str = fs.readFileSync(file).toString();
let arr_str = str.split("\n");

let array = [];
for (let i = 0; i < arr_str.length; i++) {
  array.push([arr_str[i].substring(0, 1), Number(arr_str[i].substring(1))]);
}

let start = 50;
let zero = 0;

for (const el of array) {
  if (el[0] == "L") {
    start -= el[1];
  } else {
    start += el[1];
  }

  if (start < 0) {
    start = (-1 * Math.trunc(start / 100) + 1) * 100 + start;
  }
  if (start >= 100) {
    start -= Math.trunc(start / 100) * 100;
  }

  if (start == 0) {
    zero++;
  }
}

console.log(`ответ ${zero}`);
