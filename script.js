const quoteContainer = document.getElementById('quote-container');
const quoteText = document.getElementById('quote');
const authorText = document.getElementById('author');
const twitterBtn = document.getElementById('twitter');
const copyBtn = document.getElementById('copy');
const newQuoteBtn = document.getElementById('new-quote');
const toast = document.getElementById('toast');

let apiQuotes = [
    { text: "The only limit to our realization of tomorrow will be our doubts of today.", author: "Franklin D. Roosevelt" },
    { text: "Do what you can, with what you have, where you are.", author: "Theodore Roosevelt" },
    { text: "Everything you've ever wanted is on the other side of fear.", author: "George Addair" },
    { text: "Hardships often prepare ordinary people for an extraordinary destiny.", author: "C.S. Lewis" },
    { text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
    { text: "The future belongs to those who believe in the beauty of their dreams.", author: "Eleanor Roosevelt" },
    { text: "Success is not final, failure is not fatal: it is the courage to continue that counts.", author: "Winston Churchill" },
    { text: "What you get by achieving your goals is not as important as what you become by achieving your goals.", author: "Zig Ziglar" },
    { text: "I have not failed. I've just found 10,000 ways that won't work.", author: "Thomas A. Edison" },
    { text: "It is never too late to be what you might have been.", author: "George Eliot" },
    { text: "If you can dream it, you can do it.", author: "Walt Disney" },
    { text: "Don't watch the clock; do what it does. Keep going.", author: "Sam Levenson" },
    { text: "The way to get started is to quit talking and begin doing.", author: "Walt Disney" },
    { text: "Your time is limited, don't waste it living someone else's life.", author: "Steve Jobs" }
];

const colorPairs = [
    ['#ff9a9e', '#fecfef'], // Pink
    ['#a18cd1', '#fbc2eb'], // Purple
    ['#84fab0', '#8fd3f4'], // Green/Blue
    ['#fccb90', '#d57eeb'], // Orange/Purple
    ['#e0c3fc', '#8ec5fc'], // Lavender
    ['#4facfe', '#00f2fe'], // Blue
    ['#f093fb', '#f5576c'], // Pink/Red
    ['#43e97b', '#38f9d7'], // Green
];

// Show New Quote
function newQuote() {
    // Fade out animation
    quoteContainer.classList.add('fade');
    
    setTimeout(() => {
        // Pick a random quote from array
        const quote = apiQuotes[Math.floor(Math.random() * apiQuotes.length)];
        
        // Check if Author is blank and replace it with 'Unknown'
        if (!quote.author) {
            authorText.textContent = 'Unknown';
        } else {
            authorText.textContent = quote.author;
        }
        
        // Dynamically reduce font size for long quotes
        if (quote.text.length > 120) {
            quoteText.classList.add('long-quote');
        } else {
            quoteText.classList.remove('long-quote');
        }
        
        // Set Quote
        quoteText.textContent = quote.text;
        
        // Change Background Color
        changeBackground();

        // Fade in animation
        quoteContainer.classList.remove('fade');
    }, 300); // Wait for fade out
}

// Change Background Color
function changeBackground() {
    const randomPair = colorPairs[Math.floor(Math.random() * colorPairs.length)];
    document.documentElement.style.setProperty('--bg-color-1', randomPair[0]);
    document.documentElement.style.setProperty('--bg-color-2', randomPair[1]);
}

// Tweet Quote
function tweetQuote() {
    const twitterUrl = `https://twitter.com/intent/tweet?text=${quoteText.textContent} - ${authorText.textContent}`;
    window.open(twitterUrl, '_blank');
}

// Copy Quote
function copyQuote() {
    const quoteToCopy = `"${quoteText.textContent}" - ${authorText.textContent}`;
    navigator.clipboard.writeText(quoteToCopy).then(() => {
        showToast();
    });
}

// Show Toast Notification
function showToast() {
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 2500);
}

// Event Listeners
newQuoteBtn.addEventListener('click', newQuote);
twitterBtn.addEventListener('click', tweetQuote);
copyBtn.addEventListener('click', copyQuote);

// On Load
newQuote();
