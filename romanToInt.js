// program to convert roman to int
var romanToInt = function (s) {
    let value = 0;
    for (let i = s.length - 1; i > -1; i--) {
        if (s[i] == "I") {
            if (s[i + 1] == "V" || s[i + 1] == "X") {
                value -= 1;
            }
            else {
                value += 1;
            }
        }
        else if (s[i] == "V") {
            value += 5;
        }
        else if (s[i] == "X") {
            if (s[i + 1] == "L" || s[i + 1] == "C") {
                value -= 10;
            }
            else {
                value += 10;
            }
        }
        else if (s[i] == "L") {
            value += 50;
        }
        else if (s[i] == "C") {
            if (s[i + 1] == "D" || s[i + 1] == "M") {
                value -= 100;
            }
            else {
                value += 100;
            }
        }
        else if (s[i] == "D") {
            value += 500;
        }
        else if (s[i] == "M") {
            value += 1000;
        }
        else {
            value += 0;
        }
    }
    return value;
};
console.log(romanToInt("III"));
console.log(romanToInt("LVIII"));
console.log(romanToInt("MCMXCIV"));
export {};
