import { expect, test } from '@jest/globals';
import { Main, RawEvent } from '../src';


test('Ensure that is possible to get a client', () => {
  const sut = new Main();
  const userId = '1';
  expect(sut.getClient(userId).userId).toBe(userId);
  expect(sut.getClient(userId).balance).toEqual(0);
});


test('Ensure the event handle find the correct calculation', () => {
  const sut = new Main();
  const event: RawEvent = {event: 'amount_received', user_id: 132, amount: 110};
  const proceedEvent = sut.handleEvent(event)
  expect(proceedEvent.user_id).toBe(event.user_id);
  expect(proceedEvent.coins_balance).toEqual(event.amount);
});

test('Ensure the event handle find the correct calculation', () => {
  const sut = new Main();
  const addEvent: RawEvent = {event: 'amount_received', user_id: 132, amount: 150};
  const subtractEvent: RawEvent = {event: 'amount_requested', user_id: 132, amount: 110};
  sut.handleEvent(addEvent);
  const proceedEvent = sut.handleEvent(subtractEvent)
  expect(proceedEvent.user_id).toBe(subtractEvent.user_id);
  expect(proceedEvent.coins_balance).toEqual(addEvent.amount - subtractEvent.amount);
});


test('Ensure the event handle find the correct calculation', () => {
  const sut = new Main();
  const subtractEvent: RawEvent = {event: 'amount_requested', user_id: 132, amount: 110};
  const proceedEvent = sut.execute(subtractEvent)
  expect(proceedEvent).toStrictEqual({"error": 'user_has_insufficient_funds'});
});

test('Ensure the event handle returns a error message for limit', () => {
  const sut = new Main();
  const subtractEvent: RawEvent = {event: 'amount_requested', user_id: 132, amount: 1001};
  const proceedEvent = sut.execute(subtractEvent)
  expect(proceedEvent).toStrictEqual({"error": 'transaction_is_higher_your_limit'});
});

test('Ensure the event handle returns a error message for limit', () => {
  const sut = new Main();
  const subtractEvent: RawEvent = {event: 'amount_received', user_id: 132, amount: 5001};
  const proceedEvent = sut.execute(subtractEvent)
  expect(proceedEvent).toStrictEqual({"error": 'transaction_is_higher_your_limit'});
});
