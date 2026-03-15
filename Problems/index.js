//count digits

let num = 3456;

numStr = num.toString().split("");
let count = 0;
for(let i = 0; i <numStr.length;i++ ){
    count++;
}
console.log(count);
