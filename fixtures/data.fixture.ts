import { test as baseTest } from './base.fixture';
import { readJson } from '../helpers/file-helper';

export interface User {
  username: string;
  password: string;
}

export interface Product {
  name: string;
  price: string;
}

export interface DataFixtures {
  users: Record<string, User>;
  products: Record<string, Product>;
}

export const test = baseTest.extend<DataFixtures>({
  users: async ({}, use) => {
    await use(readJson<Record<string, User>>('data/fixtures/users.json'));
  },
  products: async ({}, use) => {
    await use(readJson<Record<string, Product>>('data/fixtures/products.json'));
  },
});

export { expect } from '@playwright/test';
