import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import {
    isValidEmail,
    truncateText,
    capitalizeFirst,
    debounce,
    formatPhoneNumber,
    isMobileViewport,
    generateId,
    safeJsonParse,
    smoothScrollTo,
    calculateReadingTime,
    getRelativeTime
} from './utils.js';

describe('utils module', () => {
    describe('isValidEmail', () => {
        it('should return true for valid email addresses', () => {
            expect(isValidEmail('test@example.com')).toBe(true);
            expect(isValidEmail('user.name@domain.co.uk')).toBe(true);
            expect(isValidEmail('first+last@example.org')).toBe(true);
        });

        it('should return false for invalid email addresses', () => {
            expect(isValidEmail('invalid')).toBe(false);
            expect(isValidEmail('invalid@')).toBe(false);
            expect(isValidEmail('@example.com')).toBe(false);
            expect(isValidEmail('test@.com')).toBe(false);
            expect(isValidEmail('test @example.com')).toBe(false);
        });

        it('should return false for non-string inputs', () => {
            expect(isValidEmail(123)).toBe(false);
            expect(isValidEmail(null)).toBe(false);
            expect(isValidEmail(undefined)).toBe(false);
            expect(isValidEmail({})).toBe(false);
        });
    });

    describe('truncateText', () => {
        it('should not truncate text shorter than maxLength', () => {
            expect(truncateText('Hello', 10)).toBe('Hello');
            expect(truncateText('Test', 5)).toBe('Test');
        });

        it('should truncate text longer than maxLength', () => {
            expect(truncateText('Hello World', 8)).toBe('Hello...');
            expect(truncateText('This is a long text', 10)).toBe('This is...');
        });

        it('should handle edge cases', () => {
            expect(truncateText('', 5)).toBe('');
            expect(truncateText('Test', 0)).toBe('');
            expect(truncateText('Test', -1)).toBe('');
        });

        it('should return empty string for non-string inputs', () => {
            expect(truncateText(123, 5)).toBe('');
            expect(truncateText(null, 5)).toBe('');
            expect(truncateText(undefined, 5)).toBe('');
        });
    });

    describe('capitalizeFirst', () => {
        it('should capitalize first letter of string', () => {
            expect(capitalizeFirst('hello')).toBe('Hello');
            expect(capitalizeFirst('test')).toBe('Test');
        });

        it('should handle already capitalized strings', () => {
            expect(capitalizeFirst('Hello')).toBe('Hello');
        });

        it('should handle single character strings', () => {
            expect(capitalizeFirst('a')).toBe('A');
        });

        it('should handle empty strings', () => {
            expect(capitalizeFirst('')).toBe('');
        });

        it('should handle non-string inputs', () => {
            expect(capitalizeFirst(123)).toBe(123);
            expect(capitalizeFirst(null)).toBe(null);
        });
    });

    describe('debounce', () => {
        beforeEach(() => {
            vi.useFakeTimers();
        });

        afterEach(() => {
            vi.restoreAllMocks();
        });

        it('should delay function execution', () => {
            const mockFn = vi.fn();
            const debouncedFn = debounce(mockFn, 100);

            debouncedFn();
            expect(mockFn).not.toHaveBeenCalled();

            vi.advanceTimersByTime(100);
            expect(mockFn).toHaveBeenCalledTimes(1);
        });

        it('should cancel previous calls', () => {
            const mockFn = vi.fn();
            const debouncedFn = debounce(mockFn, 100);

            debouncedFn();
            debouncedFn();
            debouncedFn();

            vi.advanceTimersByTime(100);
            expect(mockFn).toHaveBeenCalledTimes(1);
        });

        it('should pass arguments to debounced function', () => {
            const mockFn = vi.fn();
            const debouncedFn = debounce(mockFn, 100);

            debouncedFn('arg1', 'arg2');
            vi.advanceTimersByTime(100);

            expect(mockFn).toHaveBeenCalledWith('arg1', 'arg2');
        });
    });

    describe('formatPhoneNumber', () => {
        it('should format 10-digit phone numbers', () => {
            expect(formatPhoneNumber('1234567890')).toBe('(123) 456-7890');
            expect(formatPhoneNumber('9876543210')).toBe('(987) 654-3210');
        });

        it('should format phone numbers with various separators', () => {
            expect(formatPhoneNumber('123-456-7890')).toBe('(123) 456-7890');
            expect(formatPhoneNumber('(123) 456-7890')).toBe('(123) 456-7890');
            expect(formatPhoneNumber('123.456.7890')).toBe('(123) 456-7890');
        });

        it('should return empty string for invalid inputs', () => {
            expect(formatPhoneNumber('123')).toBe('');
            expect(formatPhoneNumber('12345678901')).toBe('');
            expect(formatPhoneNumber('')).toBe('');
            expect(formatPhoneNumber('abc')).toBe('');
        });

        it('should handle non-string inputs', () => {
            expect(formatPhoneNumber(123)).toBe('');
            expect(formatPhoneNumber(null)).toBe('');
            expect(formatPhoneNumber(undefined)).toBe('');
        });
    });

    describe('isMobileViewport', () => {
        it('should return true for mobile widths', () => {
            expect(isMobileViewport(320)).toBe(true);
            expect(isMobileViewport(768)).toBe(true);
            expect(isMobileViewport(600)).toBe(true);
        });

        it('should return false for desktop widths', () => {
            expect(isMobileViewport(769)).toBe(false);
            expect(isMobileViewport(1024)).toBe(false);
            expect(isMobileViewport(1920)).toBe(false);
        });
    });

    describe('generateId', () => {
        it('should generate ID of specified length', () => {
            expect(generateId(8)).toHaveLength(8);
            expect(generateId(16)).toHaveLength(16);
            expect(generateId(4)).toHaveLength(4);
        });

        it('should generate unique IDs', () => {
            const id1 = generateId(10);
            const id2 = generateId(10);
            expect(id1).not.toBe(id2);
        });

        it('should only contain alphanumeric characters', () => {
            const id = generateId(100);
            expect(id).toMatch(/^[A-Za-z0-9]+$/);
        });

        it('should use default length of 8', () => {
            const id = generateId();
            expect(id).toHaveLength(8);
        });
    });

    describe('safeJsonParse', () => {
        it('should parse valid JSON', () => {
            expect(safeJsonParse('{"key":"value"}')).toEqual({ key: 'value' });
            expect(safeJsonParse('[1,2,3]')).toEqual([1, 2, 3]);
        });

        it('should return fallback for invalid JSON', () => {
            expect(safeJsonParse('invalid', null)).toBe(null);
            expect(safeJsonParse('{broken}', {})).toEqual({});
            expect(safeJsonParse('', 'default')).toBe('default');
        });

        it('should use null as default fallback', () => {
            expect(safeJsonParse('invalid')).toBe(null);
        });
    });

    describe('smoothScrollTo', () => {
        beforeEach(() => {
            // Setup DOM
            document.body.innerHTML = `
                <div id="test-element">Test</div>
            `;

            // Mock scrollIntoView
            Element.prototype.scrollIntoView = vi.fn();
        });

        afterEach(() => {
            vi.restoreAllMocks();
        });

        it('should return true when element is found', () => {
            const result = smoothScrollTo('#test-element');
            expect(result).toBe(true);
        });

        it('should return false when element is not found', () => {
            const result = smoothScrollTo('#non-existent');
            expect(result).toBe(false);
        });
    });

    describe('calculateReadingTime', () => {
        it('should calculate reading time correctly', () => {
            const text = 'word '.repeat(200); // 200 words
            expect(calculateReadingTime(text)).toBe(1);
        });

        it('should round up partial minutes', () => {
            const text = 'word '.repeat(250); // 250 words
            expect(calculateReadingTime(text)).toBe(2);
        });

        it('should handle empty text', () => {
            expect(calculateReadingTime('')).toBe(0);
        });

        it('should handle custom words per minute', () => {
            const text = 'word '.repeat(100); // 100 words
            expect(calculateReadingTime(text, 100)).toBe(1);
        });

        it('should handle non-string inputs', () => {
            expect(calculateReadingTime(null)).toBe(0);
            expect(calculateReadingTime(undefined)).toBe(0);
        });
    });

    describe('getRelativeTime', () => {
        beforeEach(() => {
            vi.useFakeTimers();
            vi.setSystemTime(new Date('2024-01-01T12:00:00'));
        });

        afterEach(() => {
            vi.useRealTimers();
        });

        it('should return "just now" for recent times', () => {
            const date = new Date('2024-01-01T11:59:30');
            expect(getRelativeTime(date)).toBe('just now');
        });

        it('should return minutes for times within an hour', () => {
            const date = new Date('2024-01-01T11:30:00');
            expect(getRelativeTime(date)).toBe('30 minutes ago');
        });

        it('should return hours for times within a day', () => {
            const date = new Date('2024-01-01T09:00:00');
            expect(getRelativeTime(date)).toBe('3 hours ago');
        });

        it('should return days for times within a month', () => {
            const date = new Date('2023-12-29T12:00:00');
            expect(getRelativeTime(date)).toBe('3 days ago');
        });

        it('should return formatted date for older times', () => {
            const date = new Date('2023-11-01T12:00:00');
            const result = getRelativeTime(date);
            expect(result).toMatch(/\d{1,2}\/\d{1,2}\/\d{4}/);
        });

        it('should handle invalid dates', () => {
            expect(getRelativeTime('invalid')).toBe('Invalid date');
        });

        it('should handle singular units', () => {
            const date1 = new Date('2024-01-01T11:59:00');
            expect(getRelativeTime(date1)).toBe('1 minute ago');

            const date2 = new Date('2024-01-01T11:00:00');
            expect(getRelativeTime(date2)).toBe('1 hour ago');

            const date3 = new Date('2023-12-31T12:00:00');
            expect(getRelativeTime(date3)).toBe('1 day ago');
        });
    });
});
