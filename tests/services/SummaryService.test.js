import { describe, it } from 'vitest';
import { expect } from 'vitest';
import { SummaryService } from '../../src/services/SummaryService.js';
import { Expense } from '../../src/models/Expense.js';
import { Salary } from '../../src/models/Salary.js';

// TODO: Import expect from 'vitest'.
// TODO: Import SummaryService from '../../src/services/SummaryService.js'.
// TODO: Import Expense from '../../src/models/Expense.js'.
// TODO: Import Salary from '../../src/models/Salary.js'.

describe('SummaryService', () => {
  // TODO: Make a fake ledger for your tests. It only needs a findAll()
  //       method that returns a list of entries. For example:
  //
    const expenses = {
      findAll() {
        return [
          new Expense({ description: 'Rent', amount: 1200, category: 'basic', date: '2026-11-01' }),
          new Expense({ description: 'Movie', amount: 15, category: 'extra', date: '2026-11-05' }),
        ];
      },
    };
  
    const salaries = {
      findAll() {
        return [
          new Salary({ amount: 3000, date: '2026-11-01' }),
          new Salary({ amount: 4000, date: '2025-09-10' })];
        
      },
    };

    const expense0 = {
      findAll() {
        return [
          new Expense({ description: 'Rent', amount: 0, category: 'basic', date: '2026-11-01' }),
          new Expense({ description: 'Movie', amount: 0, category: 'extra', date: '2026-11-05' }),
        ];
      },
    };
  
    const salary0 = {
      findAll() {
        return [new Salary({ amount: 0, date: '2026-11-01' })];
      },
    };

    const decimal = {
      findAll() {
        return [new Salary({ amount: 9999.9999999, date: '2026-11-01' })];
        
      },
    };
  
    const summary = new SummaryService(expenses, salaries).getSummary();
    const broke = new SummaryService(expense0,salary0).getSummary();
    const debt = new SummaryService(expenses,salary0).getSummary();
    const rich = new SummaryService(expenses, decimal).getSummary();
  
  // Here summary.basic is 1200, summary.extra is 15, summary.total is 1215,
  // and summary.savings is 1785.

  // TODO: Replace each it.todo with an it test. Add any other cases you think of.
  describe('getSummary()', () => {
    it('returns all zeros when there are no expenses or salaries', () => {
      expect(broke).toEqual({salary: 0, basic: 0, extra: 0, total: 0, savings: 0 });
      
    });
    it('adds up all salaries', () => {
      expect(summary).toEqual( {salary: 7000, basic: 1200, extra: 15, total: 1215, savings: 5785 });
    });
    it('adds up basic and extra expenses separately', () => {
      expect(summary).toEqual({salary: 7000, basic: 1200, extra: 15, total: 1215, savings: 5785 });
    });
    it('calculates the total of all expenses', () => {
      expect(summary).toEqual({salary: 7000, basic: 1200, extra: 15, total: 1215, savings: 5785 });
    });
    it('calculates savings as total salary minus total expenses', () => {
      expect(summary).toEqual({salary: 7000, basic: 1200, extra: 15, total: 1215, savings: 5785 });
    });
    it('returns negative savings when expenses are higher than salary', () => {
      expect(debt).toEqual({salary: 0, basic: 1200, extra: 15, total: 1215, savings: -1215 });
    });
    it('rounds totals to 2 decimal places', () => {
      expect(rich).toEqual({salary: 10000, basic: 1200, extra: 15, total: 1215, savings: 8785 });
    });
  });
});