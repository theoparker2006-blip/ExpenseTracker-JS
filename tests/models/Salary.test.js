import { describe, it, expect, beforeEach } from 'vitest';
import { Salary } from '../../src/models/Salary.js';

// TODO: Import expect and beforeEach from 'vitest'.
// TODO: Import Salary.

describe('Salary', () => {
  // TODO: Create a valid salary in beforeEach, as in Expense.test.js.
  let salary;
  
  beforeEach (() => {
    salary = new Salary({ amount: 17.38, date: '2025-09-10' });
  });

  // TODO: Replace each it.todo with an it test. Add any other cases you think of.
  it('stores the amount and pay date', () => {
  
  });
  it('rounds the amount to 2 decimal places', () => {
      salary.amount = 3.1415;
  });

  describe('validate()', () => {
    it('returns no errors for a valid salary', () => {
      expect(salary.validate()).toEqual([]);
    });
    it('rejects an amount of zero', () => {
      salary.amount = 0;
      expect(salary.validate()).toEqual(['amount must be a number greater than 0']);
    });
    it('rejects a negative amount', () => {
      salary.amount = -8;
      expect(salary.validate()).toEqual(['amount must be a number greater than 0']);
    });
    it('rejects a pay date in the wrong format', () => {
      salary.date = '10-8-2025'
      expect(salary.validate()).toEqual(['date must be a valid date in the format YYYY-MM-DD']);
    });
    it('rejects a pay date that does not exist', () => {
      salary.date = '2013-6-31'
      expect(salary.validate()).toEqual(['date must be a valid date in the format YYYY-MM-DD']);
    });
  });
});