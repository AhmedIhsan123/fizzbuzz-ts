// Function to determine what to print for a number
function fizzBuzzOutput(n: number): string {
    if (n % 3 === 0 && n % 5 === 0) return "fizzbuzz";
    if (n % 3 === 0) return "fizz";
    if (n % 5 === 0) return "buzz";
    return n.toString();
}

// Loop from 1 to 100 and print results
for (let i = 1; i <= 100; i++) {
    console.log(fizzBuzzOutput(i));
}
