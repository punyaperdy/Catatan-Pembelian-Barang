// This file contains unit tests for the application logic, ensuring that functions in app.js and utils.js work as expected.

import { addItem, deleteItem, markAsPurchased } from '../src/js/app.js';
import { validateInput } from '../src/js/utils.js';

describe('Shopping List Application', () => {
    describe('addItem', () => {
        it('should add a new item to the shopping list', () => {
            const initialList = [];
            const newItem = { name: 'Milk', purchased: false };
            const updatedList = addItem(initialList, newItem);
            expect(updatedList).toContainEqual(newItem);
        });
    });

    describe('deleteItem', () => {
        it('should remove an item from the shopping list', () => {
            const initialList = [{ name: 'Milk', purchased: false }];
            const updatedList = deleteItem(initialList, 'Milk');
            expect(updatedList).toHaveLength(0);
        });
    });

    describe('markAsPurchased', () => {
        it('should mark an item as purchased', () => {
            const initialList = [{ name: 'Milk', purchased: false }];
            const updatedList = markAsPurchased(initialList, 'Milk');
            expect(updatedList[0].purchased).toBe(true);
        });
    });

    describe('validateInput', () => {
        it('should return true for valid input', () => {
            expect(validateInput('Bread')).toBe(true);
        });

        it('should return false for empty input', () => {
            expect(validateInput('')).toBe(false);
        });
    });
});