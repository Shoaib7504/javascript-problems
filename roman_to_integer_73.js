// Convert a Roman numeral string to an integer
const romanToInteger = (roman) => {
    const values = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };
    let total = 0;

    for (let i = 0; i < roman.length; i++) {
        const current = values[roman[i]];
        const next = values[roman[i + 1]];

        if (current === undefined) {
            return console.log(`"${roman}" is not a valid Roman numeral`);
        }

        if (next !== undefined && current < next) {
            total -= current;
        } else {
            total += current;
        }
    }

    return console.log(`Roman numeral "${roman}" in integer: ${total}`);
}

romanToInteger("XIV");
romanToInteger("LVIII");
romanToInteger("MCMXCIV");
romanToInteger("IX");
