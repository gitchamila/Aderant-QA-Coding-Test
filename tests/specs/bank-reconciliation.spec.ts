import { test, expect } from '@playwright/test';
import { BankReconciliationPage } from '../pages/bank-reconciliation.page';

test.describe('Bank Reconciliation - Basic Testing', () => {
  
  test('should display bank transactions correctly', async ({ page }) => {
    const bankPage = new BankReconciliationPage(page);
    
    // TODO: Implement this test
    // 1. Navigate to the bank reconciliation page
    // 2. Verify the page loads correctly  
    // 3. Check that transactions are displayed
    // 4. Verify row count shows correct number
    
    // Example assertions you might use:
    // await expect(bankPage.dataGrid).toBeVisible();
    // await expect(bankPage.rowCount).toContainText('1000');

    // await bankPage.navigateTo();
    // await expect(bankPage.dataGrid).toBeVisible();


    const rowCount = await bankPage.getInitialVisibleRowCount();
    expect(rowCount).toBeGreaterThan(9);

    const allRowCount = await bankPage.getRowCount();
    expect(allRowCount).toBe(1000);

    const firstTransaction = await bankPage.getTransactionAtIndex(0);
    expect(firstTransaction.id).toMatch(/^TXN-/);
    expect(firstTransaction.date).toBeTruthy();
    expect(firstTransaction.description).toBeTruthy();
  })

  test('search should show one row for valid ID and no data for invalid ID', async ({ page }) => {
    const bankPage = new BankReconciliationPage(page);
    await bankPage.navigateTo();
  
    // Found
    await bankPage.searchTransactions('TXN-000001');
    expect(await bankPage.getVisibleGridRowCount()).toBe(1);
    await expect(bankPage.dataGrid.locator('[data-id="TXN-000001"]')).toBeVisible();
    await expect(bankPage.noDataOverlay).toBeHidden();
  
    // Not found
    await bankPage.searchTransactions('TXN-999999');
    expect(await bankPage.getVisibleGridRowCount()).toBe(0);
    await expect(bankPage.noDataOverlay).toBeVisible();
    await expect(bankPage.noDataOverlay).toContainText('No transactions found');
  

    await bankPage.searchTransactions('');
    expect(await bankPage.getVisibleGridRowCount()).toBeGreaterThan(0);
  });


  test.skip('live debugging session', async ({ page }) => {
    const bankPage = new BankReconciliationPage(page);
  });
});
