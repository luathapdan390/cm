
export type CashflowDirection = 'positive' | 'negative';

export interface FinancialItem {
  name: string;
  partner: string;
  amount: number;
  direction: CashflowDirection;
}

export interface StatementData {
  income: number;
  expense: number;
  assets: string[];
  liabilities: string[];
}
