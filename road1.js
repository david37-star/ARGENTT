#!/usr/bin/env node

const readline = require("readline");
const rl = require("readline").createInterface({
	input: process.stdin,
	output: process.stdout
});

rl.question("Enter first number: ", num1 => {
	rl.question("Enter second number: ", num2 => {
		rl.question("Enter operator (+,-,*,/,%.**): ", operator => {
	 
		num1 = Number(num1);
		num2 = Number(num2);
		
		let result;

		switch(operator) {
			case "+":
				result = num1 + num2;
				break
			case "-":
				result = num1 - num2;
				break
			case "*":
				result = num1 * num2;
				break
			case "**":
				result = num1 ** num2;
				break
			case "/":
				result = num2 !==0 ? num1 / num2 : "Error" 
		throw new Error("Division by zero");		
				break
			case "%":
				result = num2 !== 0 ? num1 / num2 : "Error" 
		throw new Error("Module by zero");
				break
			case "**":
				result = num1 ** num2;
				break
			default:
				result = "Invalid operator!";
				break
				
		}

		console.log(`Result: ${result}`);
		rl.close();
			// To show for result that are positive / negative /zero 
			if (result > 0) {
				console.log("The result is POSITIVE");
			} else if (result < 0) { 
				console.log("The result is NEGATIVE");
			} else {
				console.log("The result is ZERO");
			}




if (!Number.isInteger(result)) {
	console.log("Even/odd: not applicable(result is not an integer)");
} else if (result % 2===0) {
	console.log("The result is EVEN");
} else {
	console.log("The result is ODD");
}

if (Number.isInteger(result) && result > 1) {

	let prime = true;
	for (let i = 2; i <= Math.sqrt(result); i++) {
		if (result % i === 0) {
			prime = false;
			break;
		}
	}
	if (prime) console.log("The result is a PRIME number");
         else console.log("The result is NOT a prime number");
   }
          // Extra math fact
      console.log("\n Math facts:");
      console.log(` sum of inputs: ${num1 + num2}`);
      console.log(` products of inputs: ${num1 * num2}`);
      console.log(` average of inputs: ${(num1 + num2) / 2}`); 
          if (num2 !==0) console.log(` Remainder (num1 % num2): ${num1 % num2}`);

          rl.close();
                });

        });

});

