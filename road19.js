#!/usr/bin/env node

let numbers = [1, 2, 3, 4];
let gum = numbers.reduce((acc, num) => acc * num, 1);
console.log(gum);
