/**
 * Calculates totals across all expenses and salaries.
 */
export class SummaryService {
  /**
   * @param {import('../repositories/Ledger.js').Ledger} expenses - Ledger of expenses.
   * @param {import('../repositories/Ledger.js').Ledger} salaries - Ledger of salaries.
   */
  constructor(expenses, salaries) {
    this.expenses = expenses;
    this.salaries = salaries;
  }

  /**
   * Returns the summary totals, each rounded to 2 decimal places.
   *
   * @returns {{ salary: number, basic: number, extra: number, total: number, savings: number }}
   */
  getSummary() {
    // TODO: Add up the amounts of all salaries.
    const eList = this.expenses.findAll();
    const sList = this.salaries.findAll();
    let salarySum = 0;
    for (var i=0;i<sList.length;i++) {
      salarySum += sList[i].amount;
    }
    // TODO: Add up the expense amounts by category (basic and extra),
    //       and the overall total of all expenses.
    let basicSum = 0;
    let extraSum = 0;
    for (var i=0;i<eList.length;i++) {
       if (eList[i].category == 'extra') {
        extraSum += eList[i].amount;
       } else if (eList[i].category == 'basic') {
        basicSum += eList[i].amount;
       }
    }
    let total = basicSum + extraSum;
    // TODO: Calculate savings as total salary minus total expenses.
    let savings = salarySum - total;
    // TODO: Round every total to 2 decimal places.
    return { salary: salarySum, basic: basicSum, extra: extraSum, total: total, savings: savings };
  }
}