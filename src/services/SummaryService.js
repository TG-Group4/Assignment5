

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
    var basicSum = 0;
    var extraSum = 0;
    var salarySum = 0;
    var expenseObject =  this.expenses.findAll();
    var salaryObject = this.salaries.findAll();
    
    for (var i = 0; i < Object.keys(salaryObject).length; ++i){
      salarySum += salaryObject[i].amount
    }
    
    for (i = 0; i < Object.keys(expenseObject).length; ++i){
      if (expenseObject[i].category === "basic"){
        basicSum += expenseObject[i].amount;
      }
      else{
        extraSum += expenseObject[i].amount;
      }
    }
    var totalSum = extraSum + basicSum;
    var savings = salarySum - totalSum;

    return {salary: salarySum, basic: basicSum, extra: extraSum, total: totalSum, savings: savings };
  }
}