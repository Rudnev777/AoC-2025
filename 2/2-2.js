let file = "./2.txt";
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
        for(let i = 1; i <= el.toString().length / 2; i++) {
            let arrStr = []
            let strT = ''

            for(let j = 0; j < el.toString().length/i; j++) {
                for (let k = 0; k < i; k++) {
                    strT += el.toString()[k + i*j];
                }
                arrStr.push(strT)
                strT = '';
            }

            if(new Set(arrStr).size == 1){

                answel += el;
                break;
            }
        }
    }
}
console.log(answel);



//
// let a = 11221122;
// let b = false;
//
//
//
//
// console.log(b);
//
