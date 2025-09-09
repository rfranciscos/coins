import { UserAccount } from './core/userAccount.entity';

export interface RawEvent {
  event: 'amount_received' | 'amount_requested',
  user_id: number,
  amount: number
}

export interface EventResponse {
  user_id: number,
  coins_balance: number
}


export class Main {
  clients: Record<string, UserAccount> = {};

  public getClient(userId: string) {
    if (this.clients[userId]) return this.clients[userId];
    this.clients[userId] = new UserAccount(userId);
    return this.clients[userId];
  }


  public handleEvent(input: RawEvent): EventResponse {
    const client = this.getClient(String(input.user_id));
    if (input.event === 'amount_received') {
      client.add(input.amount);
    } else {
      client.subtract(input.amount);
    }

    return {
      user_id: Number(client.userId),
      coins_balance: client.balance
    };

  }


  public execute(input: RawEvent): EventResponse | { error: string } {
    try {
      return this.handleEvent(input);
    } catch (e) {
      return {
        error: (e as any).message
      }
    }
  }
}
