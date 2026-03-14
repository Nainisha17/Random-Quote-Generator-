const quotes = [
"Believe in yourself.",
"Success is not final, failure is not fatal.",
"Dream big and dare to fail.",
"Do something today that your future self will thank you for.",
"Stay positive, work hard, make it happen."
];

function generateQuote(){

    let randomNumber = Math.floor(Math.random() * quotes.length);

    document.getElementById("quote").innerText = quotes[randomNumber];

}
