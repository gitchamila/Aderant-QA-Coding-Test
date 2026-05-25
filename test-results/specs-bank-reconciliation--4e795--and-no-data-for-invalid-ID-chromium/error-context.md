# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: specs\bank-reconciliation.spec.ts >> Bank Reconciliation - Basic Testing >> search should show one row for valid ID and no data for invalid ID
- Location: tests\specs\bank-reconciliation.spec.ts:35:7

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: 1
Received: 10
```

# Page snapshot

```yaml
- generic [ref=e3]:
  - banner [ref=e4]:
    - heading "Bank Reconciliation Dashboard" [level=1] [ref=e5]
    - generic [ref=e6]:
      - button "Refresh" [ref=e7] [cursor=pointer]
      - button "Upload File" [ref=e8] [cursor=pointer]
  - generic [ref=e9]:
    - textbox "Search transactions..." [active] [ref=e11]: TXN-000001
    - generic [ref=e12]:
      - button "Filter" [ref=e13] [cursor=pointer]
      - button "Sort" [ref=e14] [cursor=pointer]
      - button "Export" [ref=e15] [cursor=pointer]
  - grid [ref=e17]:
    - generic [ref=e18]:
      - generic [ref=e19] [cursor=pointer]:
        - generic [ref=e20]: Transaction ID
        - generic [ref=e21]: ⇅
      - generic [ref=e22] [cursor=pointer]:
        - generic [ref=e23]: Date
        - generic [ref=e24]: ⇅
      - generic [ref=e25] [cursor=pointer]:
        - generic [ref=e26]: Description
        - generic [ref=e27]: ⇅
      - generic [ref=e28] [cursor=pointer]:
        - generic [ref=e29]: Amount
        - generic [ref=e30]: ⇅
      - generic [ref=e31] [cursor=pointer]:
        - generic [ref=e32]: Currency
        - generic [ref=e33]: ⇅
      - generic [ref=e34] [cursor=pointer]:
        - generic [ref=e35]: Status
        - generic [ref=e36]: ⇅
      - generic [ref=e38] [cursor=pointer]: Actions
    - generic [ref=e41]:
      - generic [ref=e42]:
        - generic [ref=e43]: TXN-000001
        - generic [ref=e44]: 2026-05-03
        - generic [ref=e45]: Online purchase - supplies
        - generic [ref=e46]: C$CA$6,525.213
        - generic [ref=e47]: CAD
        - generic [ref=e48]: pending
        - button "Edit" [ref=e50] [cursor=pointer]
      - generic [ref=e51]:
        - generic [ref=e52]: TXN-000002
        - generic [ref=e53]: 2026-05-02
        - generic [ref=e54]: Payment received from client
        - generic [ref=e55]: ££9,949.9474
        - generic [ref=e56]: GBP
        - generic [ref=e57]: reconciled
        - button "Edit" [ref=e59] [cursor=pointer]
      - generic [ref=e60]:
        - generic [ref=e61]: TXN-000003
        - generic [ref=e62]: 2026-04-27
        - generic [ref=e63]: Payment received from client
        - generic [ref=e64]: €€2,752.3198
        - generic [ref=e65]: EUR
        - generic [ref=e66]: reconciled
        - button "Edit" [ref=e68] [cursor=pointer]
      - generic [ref=e69]:
        - generic [ref=e70]: TXN-000004
        - generic [ref=e71]: 2026-04-26
        - generic [ref=e72]: Wire transfer - international
        - generic [ref=e73]: ££5,625.4677
        - generic [ref=e74]: GBP
        - generic [ref=e75]: reconciled
        - button "Edit" [ref=e77] [cursor=pointer]
      - generic [ref=e78]:
        - generic [ref=e79]: TXN-000005
        - generic [ref=e80]: 2026-05-09
        - generic [ref=e81]: ATM withdrawal
        - generic [ref=e82]: ££838.5423
        - generic [ref=e83]: GBP
        - generic [ref=e84]: disputed
        - button "Edit" [ref=e86] [cursor=pointer]
      - generic [ref=e87]:
        - generic [ref=e88]: TXN-000006
        - generic [ref=e89]: 2026-05-22
        - generic [ref=e90]: Online purchase - supplies
        - generic [ref=e91]: €€4,448.3183
        - generic [ref=e92]: EUR
        - generic [ref=e93]: pending
        - button "Edit" [ref=e95] [cursor=pointer]
      - generic [ref=e96]:
        - generic [ref=e97]: TXN-000007
        - generic [ref=e98]: 2026-05-03
        - generic [ref=e99]: Direct debit - utilities
        - generic [ref=e100]: $$4,799.2146
        - generic [ref=e101]: USD
        - generic [ref=e102]: pending
        - button "Edit" [ref=e104] [cursor=pointer]
      - generic [ref=e105]:
        - generic [ref=e106]: TXN-000008
        - generic [ref=e107]: 2026-05-19
        - generic [ref=e108]: ATM withdrawal
        - generic [ref=e109]: C$CA$8,874.1531
        - generic [ref=e110]: CAD
        - generic [ref=e111]: reconciled
        - button "Edit" [ref=e113] [cursor=pointer]
      - generic [ref=e114]:
        - generic [ref=e115]: TXN-000009
        - generic [ref=e116]: 2026-05-15
        - generic [ref=e117]: Credit card payment
        - generic [ref=e118]: C$CA$7,673.5507
        - generic [ref=e119]: CAD
        - generic [ref=e120]: pending
        - button "Edit" [ref=e122] [cursor=pointer]
      - generic [ref=e123]:
        - generic [ref=e124]: TXN-000010
        - generic [ref=e125]: 2026-05-24
        - generic [ref=e126]: Direct debit - utilities
        - generic [ref=e127]: ££8,871.4356
        - generic [ref=e128]: GBP
        - generic [ref=e129]: reconciled
        - button "Edit" [ref=e131] [cursor=pointer]
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | import { BankReconciliationPage } from '../pages/bank-reconciliation.page';
  3  | 
  4  | test.describe('Bank Reconciliation - Basic Testing', () => {
  5  |   
  6  |   test('should display bank transactions correctly', async ({ page }) => {
  7  |     const bankPage = new BankReconciliationPage(page);
  8  |     
  9  |     // TODO: Implement this test
  10 |     // 1. Navigate to the bank reconciliation page
  11 |     // 2. Verify the page loads correctly  
  12 |     // 3. Check that transactions are displayed
  13 |     // 4. Verify row count shows correct number
  14 |     
  15 |     // Example assertions you might use:
  16 |     // await expect(bankPage.dataGrid).toBeVisible();
  17 |     // await expect(bankPage.rowCount).toContainText('1000');
  18 | 
  19 |     // await bankPage.navigateTo();
  20 |     // await expect(bankPage.dataGrid).toBeVisible();
  21 | 
  22 | 
  23 |     // const rowCount = await bankPage.getInitialVisibleRowCount();
  24 |     // expect(rowCount).toBeGreaterThan(9);
  25 | 
  26 |     // const allRowCount = await bankPage.getRowCount();
  27 |     // expect(allRowCount).toBe(1000);
  28 | 
  29 |     // const firstTransaction = await bankPage.getTransactionAtIndex(0);
  30 |     // expect(firstTransaction.id).toMatch(/^TXN-/);
  31 |     // expect(firstTransaction.date).toBeTruthy();
  32 |     // expect(firstTransaction.description).toBeTruthy();
  33 |   })
  34 | 
  35 |   test('search should show one row for valid ID and no data for invalid ID', async ({ page }) => {
  36 |     const bankPage = new BankReconciliationPage(page);
  37 |     await bankPage.navigateTo();
  38 |   
  39 |     // Found
  40 |     await bankPage.searchTransactions('TXN-000001');
> 41 |     expect(await bankPage.getVisibleGridRowCount()).toBe(1);
     |                                                     ^ Error: expect(received).toBe(expected) // Object.is equality
  42 |     await expect(bankPage.dataGrid.locator('[data-id="TXN-000001"]')).toBeVisible();
  43 |     await expect(bankPage.noDataOverlay).toBeHidden();
  44 |   
  45 |     // Not found
  46 |     await bankPage.searchTransactions('TXN-999999');
  47 |     expect(await bankPage.getVisibleGridRowCount()).toBe(0);
  48 |     await expect(bankPage.noDataOverlay).toBeVisible();
  49 |     await expect(bankPage.noDataOverlay).toContainText('No transactions found');
  50 |   
  51 | 
  52 |     await bankPage.searchTransactions('');
  53 |     expect(await bankPage.getVisibleGridRowCount()).toBeGreaterThan(0);
  54 |   });
  55 | 
  56 | 
  57 |   test.skip('live debugging session', async ({ page }) => {
  58 |     const bankPage = new BankReconciliationPage(page);
  59 |   });
  60 | });
  61 | 
```