#!/usr/bin/env node
const readline = require("readline");

const rl = readline.createInterface({	
	input: process.stdin,
	output: process.stdout
});

function askScore() {
	rl.question("Enter your quiz score (0-100): ",(answer) => {
		let score = Number(answer); 
	        if (score < 0 || score > 100 || isNaN(score))
{
	console.log("Invalid score! please enter a value between 0 and 100");
	rl.close();		
} else if (score >= 90) {
	console.log("Grade A Excellent result!"); 
	rl.close();
} else if (score >= 80) {
	console.log("Grade B Great job Keep it up!");
	rl.close();
} else if (score >= 70) {
	console.log("Grade C Good effort You can do better!");
	rl.close();
} else if (score >= 60) {
	console.log("Grade D You passed But study hard next time!");
	rl.close();
} else  {
	console.log("Grade F You failled Failure I pour you spit!");
        rl.close();

            }	
       });
}

askScore();
