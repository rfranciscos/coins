export class UserAccount {
  userId: string;
  balance: number;

  constructor(userId: string) {
    this.userId = userId;
    this.balance = 0;
  }

  public balanceIsNegative(amount: number) {
    if (this.balance < amount) throw new Error('user_has_insufficient_funds');
  }

  public add(amount: number) {
    this.limitForAmountReceived(amount);
    this.balance += amount;
    return this.balance;
  }

  public subtract(amount: number) {
    this.limitForAmountRequested(amount);
    this.balanceIsNegative(amount);
    this.balance -= amount;
    return this.balance;
  }

  public limitForAmountRequested(amount: number) {
    if (amount > 1000) throw new Error('transaction_is_higher_your_limit');
  }

  public limitForAmountReceived(amount: number) {
    if (amount > 5000) throw new Error('transaction_is_higher_your_limit');
  }
}
