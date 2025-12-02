// Quote data and management logic
export const quotes = [
    { text: "Power concedes nothing without a demand. It never did and it never will.", author: "Frederick Douglass" },
    { text: "The limits of tyrants are prescribed by the endurance of those whom they oppress.", author: "Frederick Douglass" },
    { text: "If there is no struggle, there is no progress.", author: "Frederick Douglass" },
    { text: "Where you see wrong or inequality or injustice, speak out, because this is your country.", author: "Thurgood Marshall" },
    { text: "Sunlight is the best disinfectant.", author: "Louis Brandeis" },
    { text: "Injustice anywhere is a threat to justice everywhere.", author: "Martin Luther King Jr." },
    { text: "The arc of the moral universe is long, but it bends toward justice.", author: "Martin Luther King Jr." },
    { text: "Truth is powerful and it prevails.", author: "Sojourner Truth" },
    { text: "The courts of this country should not be the places where resolution of disputes begins. They should be the places where the disputes end.", author: "Ruth Bader Ginsburg" },
    { text: "Liberty lies in the hearts of men and women; when it dies there, no constitution, no law, no court can save it.", author: "Learned Hand" },
    { text: "If men were angels, no government would be necessary.", author: "James Madison" },
    { text: "The only thing necessary for the triumph of evil is for good men to do nothing.", author: "Edmund Burke" },
    { text: "Eternal vigilance is the price of liberty.", author: "Thomas Jefferson" },
    { text: "First they ignore you, then they laugh at you, then they fight you, then you win.", author: "Mahatma Gandhi" },
    { text: "You may not control all the events that happen to you, but you can decide not to be reduced by them.", author: "Maya Angelou" },
    { text: "Do what you can, with what you have, where you are.", author: "Theodore Roosevelt" }
];

/**
 * Gets a random quote index that's different from the current index
 * @param {number} currentIndex - The current quote index
 * @param {number} quotesLength - The total number of quotes
 * @returns {number} A new random quote index
 */
export function getRandomQuoteIndex(currentIndex, quotesLength) {
    if (quotesLength <= 0) {
        throw new Error('Quotes array must have at least one quote');
    }

    if (quotesLength === 1) {
        return 0;
    }

    let newIndex;
    do {
        newIndex = Math.floor(Math.random() * quotesLength);
    } while (newIndex === currentIndex);

    return newIndex;
}

/**
 * Formats a quote with proper punctuation
 * @param {Object} quote - The quote object
 * @param {string} quote.text - The quote text
 * @param {string} quote.author - The quote author
 * @returns {Object} Formatted quote with text and author
 */
export function formatQuote(quote) {
    if (!quote || !quote.text || !quote.author) {
        throw new Error('Quote must have text and author properties');
    }

    return {
        text: `"${quote.text}"`,
        author: `— ${quote.author}`
    };
}

/**
 * Gets a quote by index
 * @param {number} index - The quote index
 * @param {Array} quotesArray - The array of quotes
 * @returns {Object} The quote object
 */
export function getQuoteByIndex(index, quotesArray = quotes) {
    if (index < 0 || index >= quotesArray.length) {
        throw new Error('Quote index out of bounds');
    }

    return quotesArray[index];
}

/**
 * Gets a random quote
 * @param {Array} quotesArray - The array of quotes
 * @returns {Object} A random quote object
 */
export function getRandomQuote(quotesArray = quotes) {
    if (!quotesArray || quotesArray.length === 0) {
        throw new Error('Quotes array must have at least one quote');
    }

    const index = Math.floor(Math.random() * quotesArray.length);
    return quotesArray[index];
}

/**
 * Validates a quote object
 * @param {Object} quote - The quote to validate
 * @returns {boolean} True if valid, false otherwise
 */
export function isValidQuote(quote) {
    if (!quote || typeof quote !== 'object') {
        return false;
    }

    return typeof quote.text === 'string' &&
           typeof quote.author === 'string' &&
           quote.text.length > 0 &&
           quote.author.length > 0;
}

/**
 * Validates all quotes in an array
 * @param {Array} quotesArray - The array of quotes to validate
 * @returns {Object} Validation result with isValid flag and errors array
 */
export function validateQuotes(quotesArray) {
    const errors = [];

    if (!Array.isArray(quotesArray)) {
        return { isValid: false, errors: ['Quotes must be an array'] };
    }

    if (quotesArray.length === 0) {
        return { isValid: false, errors: ['Quotes array must not be empty'] };
    }

    quotesArray.forEach((quote, index) => {
        if (!isValidQuote(quote)) {
            errors.push(`Quote at index ${index} is invalid`);
        }
    });

    return {
        isValid: errors.length === 0,
        errors
    };
}
