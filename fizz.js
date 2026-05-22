const fizzbuzz = (num) => {
    let n = num;
    for (let i = 1; i <= num; i++) {
        let output = "";
        if (i % 3 === 0) { output += "fizz"; }
        if (i % 5 === 0) { output += "buzz"; }
        if (output !== "") { console.log(i, " ", output); }
        output = "";
    }
}

fizzbuzz(25);
fizzbuzz(100);
fizzbuzz(3);