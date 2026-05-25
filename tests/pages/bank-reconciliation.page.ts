import { Page, Locator, expect } from '@playwright/test';
import { Transaction } from '../types/transaction.types';

export class BankReconciliationPage {
  readonly page: Page;
  readonly dataGrid: Locator;
  readonly rowCount: Locator;
  readonly loadingIndicator: Locator;
  readonly searchInput: Locator;
  readonly noDataOverlay: Locator;


  constructor(page: Page) {
    this.page = page;
    this.dataGrid = page.locator('[data-testid="transactions-grid"]');
    // this.rowCount = page.locator("[data-testid='row-count']");
    this.rowCount = page.locator('.grid-row');
    this.loadingIndicator = page.locator('[data-testid="loading"]');
    this.searchInput = page.locator('[data-testid="search-transactions"]');
    this.noDataOverlay = page.locator('#no-data-overlay');
  };

  navigateTo = async () => {
    // TODO: Navigate to /bank-reconciliation and wait for page to load
    console.log('Navigating to bank-reconciliation');
    await this.page.goto("/");
    await this.page.waitForLoadState('networkidle')
    await expect(this.dataGrid).toBeVisible();
  };

  getInitialVisibleRowCount = async (): Promise<number> => {
    // TODO: Extract the number from row count text
    // HINT: The text shows "Showing 1000 rows" - use regex to extract the number
    console.log('Get Row Count');
    const rows = this.page.locator('.grid-row');
    await expect(rows.first()).toBeVisible();
    return await rows.count();
  };

  getRowCount = async (): Promise<number> =>{
    // TODO: Extract the number from row count text
    // HINT: The text shows "Showing 1000 rows" - use regex to extract the number
    console.log('Get All Row Count');
    const response = await this.page.request.get('/health');
    const body = await response.json();
    return body.transactionCount;
  };

  getTransactionAtIndex = async (index: number,): Promise<Pick<Transaction, 'id' | 'date' | 'description'>> => {
    // TODO: Get the transaction data from the specified row
    // HINT: Use [data-rowindex="${index}"] to find the row
    console.log('Get data from a specific row');
    const row = this.page.locator(`[data-index="${index}"]`);
    await expect(row).toBeVisible();

    const id = (await row.locator('[data-field="id"]').textContent())?.trim() ?? '';
    const date = (await row.locator('[data-field="date"]').textContent())?.trim() ?? '';
    const description = (await row.locator('[data-field="description"]').textContent())?.trim() ?? '';

    return {
      id, date, description,
    }
  };

  searchTransactions = async (query: string): Promise<void> => {
    await this.searchInput.pressSequentially(query);
    await this.page.waitForTimeout(5000); 
  };
  getVisibleGridRowCount = async (): Promise<number> => {
    return await this.dataGrid.locator('.grid-row').count();
  };

  editTransactionAmount = async (transactionId: string, newAmount: number): Promise<void> => {
    const row = await this.getTransactionRow(transactionId);
    const amountCell = row.locator('[data-field="amount"]');

    await amountCell.dblclick();

    const editInput = amountCell.locator('input');
    await expect(editInput).toBeVisible();

    await editInput.fill(newAmount.toString());
    await editInput.press('Enter');

    await expect(editInput).toBeHidden();
  }

  getTransactionRow = async (transactionId: string): Promise<Locator> => {
    const visibleRow = this.dataGrid.locator(`[data-id="${transactionId}"]`);
    const isVisible = await visibleRow.isVisible().catch(() => false);

    if (isVisible) {
      return visibleRow;
    }

    await this.scrollToTransaction(transactionId);
    await expect(visibleRow).toBeVisible();
    return visibleRow;
  }

  scrollToTransaction = async (transactionId: string): Promise<void> => {
    const gridContainer = this.dataGrid.locator('.MuiDataGrid-virtualScroller');
    let attempts = 0;
    const maxAttempts = 10;

    while (attempts < maxAttempts) {
      const targetRow = this.dataGrid.locator(`[data-id="${transactionId}"]`);
      const isVisible = await targetRow.isVisible().catch(() => false);

      if (isVisible) {
        return;
      }

      await gridContainer.evaluate((element) => {
        element.scrollTop += element.clientHeight / 2;
      });

      await this.page.waitForTimeout(200);
      attempts++;
    }

    throw new Error(`Transaction ${transactionId} not found after scrolling`);
  }
};

