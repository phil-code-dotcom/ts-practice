let isPalindrome = function (x) {
    let values = String(x);
    let descend = "";
    for (let i = values.length - 1; i > -1; i--) {
        descend += values[i];
    }
    if (values === descend) {
        return true;
    }
    else {
        return false;
    }
};
console.log(isPalindrome(121));
export {};
