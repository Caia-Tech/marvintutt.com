/**
 * Utility functions for the campaign site
 */

/**
 * Checks if a string is a valid email address
 * @param {string} email - The email to validate
 * @returns {boolean} True if valid email format
 */
export function isValidEmail(email) {
    if (typeof email !== 'string') return false;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Truncates text to a specified length with ellipsis
 * @param {string} text - The text to truncate
 * @param {number} maxLength - Maximum length before truncation
 * @returns {string} Truncated text with ellipsis if needed
 */
export function truncateText(text, maxLength) {
    if (typeof text !== 'string') return '';
    if (maxLength <= 0) return '';
    if (text.length <= maxLength) return text;

    return text.substring(0, maxLength - 3) + '...';
}

/**
 * Capitalizes the first letter of a string
 * @param {string} str - The string to capitalize
 * @returns {string} String with first letter capitalized
 */
export function capitalizeFirst(str) {
    if (typeof str !== 'string' || str.length === 0) return str;
    return str.charAt(0).toUpperCase() + str.slice(1);
}

/**
 * Debounces a function call
 * @param {Function} func - The function to debounce
 * @param {number} wait - The debounce delay in milliseconds
 * @returns {Function} Debounced function
 */
export function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

/**
 * Formats a phone number to (XXX) XXX-XXXX format
 * @param {string} phone - The phone number to format
 * @returns {string} Formatted phone number or empty string if invalid
 */
export function formatPhoneNumber(phone) {
    if (typeof phone !== 'string') return '';

    // Remove all non-digit characters
    const cleaned = phone.replace(/\D/g, '');

    // Check if we have exactly 10 digits
    if (cleaned.length !== 10) return '';

    // Format as (XXX) XXX-XXXX
    return `(${cleaned.substring(0, 3)}) ${cleaned.substring(3, 6)}-${cleaned.substring(6, 10)}`;
}

/**
 * Checks if viewport is mobile size
 * @param {number} width - The viewport width to check
 * @returns {boolean} True if mobile viewport
 */
export function isMobileViewport(width = window.innerWidth) {
    return width <= 768;
}

/**
 * Generates a random ID string
 * @param {number} length - Length of the ID
 * @returns {string} Random ID string
 */
export function generateId(length = 8) {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < length; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
}

/**
 * Safely parses JSON with fallback
 * @param {string} jsonString - The JSON string to parse
 * @param {*} fallback - Fallback value if parsing fails
 * @returns {*} Parsed JSON or fallback
 */
export function safeJsonParse(jsonString, fallback = null) {
    try {
        return JSON.parse(jsonString);
    } catch (e) {
        return fallback;
    }
}

/**
 * Creates a smooth scroll to element function
 * @param {string} selector - CSS selector for target element
 * @param {Object} options - Scroll options
 * @returns {boolean} True if element found and scrolled
 */
export function smoothScrollTo(selector, options = {}) {
    const element = document.querySelector(selector);
    if (!element) return false;

    element.scrollIntoView({
        behavior: options.behavior || 'smooth',
        block: options.block || 'start'
    });

    return true;
}

/**
 * Calculates reading time for text
 * @param {string} text - The text to calculate reading time for
 * @param {number} wordsPerMinute - Average reading speed (default 200)
 * @returns {number} Estimated reading time in minutes
 */
export function calculateReadingTime(text, wordsPerMinute = 200) {
    if (typeof text !== 'string' || text.length === 0) return 0;
    const wordCount = text.trim().split(/\s+/).length;
    return Math.ceil(wordCount / wordsPerMinute);
}

/**
 * Formats a date to relative time (e.g., "2 hours ago")
 * @param {Date|string|number} date - The date to format
 * @returns {string} Relative time string
 */
export function getRelativeTime(date) {
    const now = new Date();
    const then = new Date(date);

    if (isNaN(then.getTime())) return 'Invalid date';

    const seconds = Math.floor((now - then) / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (seconds < 60) return 'just now';
    if (minutes < 60) return `${minutes} minute${minutes > 1 ? 's' : ''} ago`;
    if (hours < 24) return `${hours} hour${hours > 1 ? 's' : ''} ago`;
    if (days < 30) return `${days} day${days > 1 ? 's' : ''} ago`;

    return then.toLocaleDateString();
}
