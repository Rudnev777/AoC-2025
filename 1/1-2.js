let file = "./1-test.txt";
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
     let s = start
  if (el[0] == "L") {
    start -= el[1];
  } else {
    start += el[1];
  }

  if (start < 0) {
    let n = 1
    if(s == 0){
      n = 0
    }
    zero += -1 * Math.trunc(start / 100) + n
    console.log(-1 *Math.trunc(start / 100) + n)
    start = (-1 * Math.trunc(start / 100) + 1) * 100 + start;
  }
  if (start >= 100) {
    let n = 0;
    if(start == 100){
      n = 1;
    }
    console.log(Math.trunc(start / 100) - n)
    zero += Math.trunc(start / 100) -n 
    start -= Math.trunc(start / 100) * 100;
  }

  if (start == 0) {
    zero++;
  }
  console.log(`start = ${start}`)
}

console.log(`ответ ${zero}`);
