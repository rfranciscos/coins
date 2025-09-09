import { expect, test } from '@jest/globals';
import { UserAccount } from '../../src/core/userAccount.entity';

test('Ensure that UserAccount add value to the balance', () => {
  const userId = '1';
  const sut = new UserAccount(userId)
  expect(sut.add(1)).toEqual(1);
});

test('Ensure that UserAccount subtract value to the balance', () => {
  const userId = '1';
  const sut = new UserAccount(userId);
  sut.add(10)
  expect(sut.subtract(9)).toEqual(1);
});
