let addTwoNumbers = function (l1, l2) {
    let str1 = "";
    let str2 = "";
    for (let i = l1.length - 1; i > -1; i--) {
        // console.log(arr[i])
        str1 += String(l1[i]);
    }
    for (let i = l2.length - 1; i > -1; i--) {
        str2 += String(l2[i]);
    }
    let num1 = Number(str1);
    let num2 = Number(str2);
    let sum = num1 + num2;
    let sumStr = String(sum);
    let sumreverse = "";
    let sumArr = [];
    for (let i = sumStr.length - 1; i > -1; i--) {
        sumreverse += sumStr[i];
    }
    for (let i = 0; i < sumreverse.length; i++) {
        sumArr[i] = Number(sumreverse[i]);
    }
    return sumArr;
};
console.log(addTwoNumbers([9, 9, 9, 9, 9, 9, 9], [9, 9, 9, 9]));
export {};
