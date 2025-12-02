import { describe, it, expect, beforeEach, vi } from 'vitest';
import {
    quotes,
    getRandomQuoteIndex,
    formatQuote,
    getQuoteByIndex,
    getRandomQuote,
    isValidQuote,
    validateQuotes
} from './quotes.js';

describe('quotes module', () => {
    describe('quotes data', () => {
        it('should have at least 10 quotes', () => {
            expect(quotes.length).toBeGreaterThanOrEqual(10);
        });

        it('should have all quotes with text and author', () => {
            quotes.forEach((quote, index) => {
                expect(quote.text, `Quote ${index} should have text`).toBeTruthy();
                expect(quote.author, `Quote ${index} should have author`).toBeTruthy();
                expect(typeof quote.text).toBe('string');
                expect(typeof quote.author).toBe('string');
            });
        });
    });

    describe('getRandomQuoteIndex', () => {
        it('should return a valid index within range', () => {
            const currentIndex = 0;
            const quotesLength = 10;
            const newIndex = getRandomQuoteIndex(currentIndex, quotesLength);

            expect(newIndex).toBeGreaterThanOrEqual(0);
            expect(newIndex).toBeLessThan(quotesLength);
        });

        it('should not return the same index as current when multiple quotes exist', () => {
            const currentIndex = 5;
            const quotesLength = 10;

            // Test multiple times to ensure randomness doesn't accidentally return same
            const results = new Set();
            for (let i = 0; i < 20; i++) {
                results.add(getRandomQuoteIndex(currentIndex, quotesLength));
            }

            // Should have found at least one different index
            expect(results.has(currentIndex)).toBe(false);
        });

        it('should return 0 when only one quote exists', () => {
            const currentIndex = 0;
            const quotesLength = 1;
            const newIndex = getRandomQuoteIndex(currentIndex, quotesLength);

            expect(newIndex).toBe(0);
        });

        it('should throw error when quotesLength is 0', () => {
            expect(() => getRandomQuoteIndex(0, 0)).toThrow('Quotes array must have at least one quote');
        });

        it('should throw error when quotesLength is negative', () => {
            expect(() => getRandomQuoteIndex(0, -1)).toThrow('Quotes array must have at least one quote');
        });
    });

    describe('formatQuote', () => {
        it('should format quote with proper punctuation', () => {
            const quote = {
                text: 'Test quote text',
                author: 'Test Author'
            };

            const formatted = formatQuote(quote);

            expect(formatted.text).toBe('"Test quote text"');
            expect(formatted.author).toBe('— Test Author');
        });

        it('should throw error when quote is missing text', () => {
            const quote = { author: 'Test Author' };
            expect(() => formatQuote(quote)).toThrow('Quote must have text and author properties');
        });

        it('should throw error when quote is missing author', () => {
            const quote = { text: 'Test quote' };
            expect(() => formatQuote(quote)).toThrow('Quote must have text and author properties');
        });

        it('should throw error when quote is null', () => {
            expect(() => formatQuote(null)).toThrow('Quote must have text and author properties');
        });
    });

    describe('getQuoteByIndex', () => {
        it('should return correct quote for valid index', () => {
            const quote = getQuoteByIndex(0);
            expect(quote).toBeDefined();
            expect(quote.text).toBeTruthy();
            expect(quote.author).toBeTruthy();
        });

        it('should return quote from custom array', () => {
            const customQuotes = [
                { text: 'Custom quote 1', author: 'Author 1' },
                { text: 'Custom quote 2', author: 'Author 2' }
            ];

            const quote = getQuoteByIndex(1, customQuotes);
            expect(quote.text).toBe('Custom quote 2');
            expect(quote.author).toBe('Author 2');
        });

        it('should throw error for negative index', () => {
            expect(() => getQuoteByIndex(-1)).toThrow('Quote index out of bounds');
        });

        it('should throw error for index beyond array length', () => {
            expect(() => getQuoteByIndex(quotes.length)).toThrow('Quote index out of bounds');
        });
    });

    describe('getRandomQuote', () => {
        it('should return a valid quote object', () => {
            const quote = getRandomQuote();
            expect(quote).toBeDefined();
            expect(quote.text).toBeTruthy();
            expect(quote.author).toBeTruthy();
        });

        it('should return a quote from the quotes array', () => {
            const quote = getRandomQuote();
            expect(quotes).toContainEqual(quote);
        });

        it('should work with custom quotes array', () => {
            const customQuotes = [
                { text: 'Custom quote', author: 'Custom Author' }
            ];

            const quote = getRandomQuote(customQuotes);
            expect(quote.text).toBe('Custom quote');
            expect(quote.author).toBe('Custom Author');
        });

        it('should throw error for empty array', () => {
            expect(() => getRandomQuote([])).toThrow('Quotes array must have at least one quote');
        });
    });

    describe('isValidQuote', () => {
        it('should return true for valid quote', () => {
            const quote = {
                text: 'Valid quote text',
                author: 'Valid Author'
            };

            expect(isValidQuote(quote)).toBe(true);
        });

        it('should return false for quote without text', () => {
            const quote = { author: 'Author' };
            expect(isValidQuote(quote)).toBe(false);
        });

        it('should return false for quote without author', () => {
            const quote = { text: 'Text' };
            expect(isValidQuote(quote)).toBe(false);
        });

        it('should return false for quote with empty text', () => {
            const quote = { text: '', author: 'Author' };
            expect(isValidQuote(quote)).toBe(false);
        });

        it('should return false for quote with empty author', () => {
            const quote = { text: 'Text', author: '' };
            expect(isValidQuote(quote)).toBe(false);
        });

        it('should return false for null', () => {
            expect(isValidQuote(null)).toBe(false);
        });

        it('should return false for non-object', () => {
            expect(isValidQuote('string')).toBe(false);
            expect(isValidQuote(123)).toBe(false);
        });
    });

    describe('validateQuotes', () => {
        it('should return valid for array of valid quotes', () => {
            const validQuotes = [
                { text: 'Quote 1', author: 'Author 1' },
                { text: 'Quote 2', author: 'Author 2' }
            ];

            const result = validateQuotes(validQuotes);
            expect(result.isValid).toBe(true);
            expect(result.errors).toHaveLength(0);
        });

        it('should return invalid for non-array', () => {
            const result = validateQuotes('not an array');
            expect(result.isValid).toBe(false);
            expect(result.errors).toContain('Quotes must be an array');
        });

        it('should return invalid for empty array', () => {
            const result = validateQuotes([]);
            expect(result.isValid).toBe(false);
            expect(result.errors).toContain('Quotes array must not be empty');
        });

        it('should identify invalid quotes with specific indices', () => {
            const invalidQuotes = [
                { text: 'Valid', author: 'Valid' },
                { text: '', author: 'Invalid' },
                { text: 'Invalid', author: '' }
            ];

            const result = validateQuotes(invalidQuotes);
            expect(result.isValid).toBe(false);
            expect(result.errors).toHaveLength(2);
            expect(result.errors[0]).toContain('index 1');
            expect(result.errors[1]).toContain('index 2');
        });

        it('should validate the actual quotes array successfully', () => {
            const result = validateQuotes(quotes);
            expect(result.isValid).toBe(true);
            expect(result.errors).toHaveLength(0);
        });
    });
});
