import type { Page } from '@playwright/test';
import { LoginPage } from '../login.page';
import { readJson } from '../../helpers/file-helper';

type UserKey = 'standard' | 'lockedOut' | 'invalid';

interface Users {
  [key: string]: { username: string; password: string };
}

export async function loginAs(page: Page, userKey: UserKey): Promise<void> {
  const users = readJson<Users>('data/fixtures/users.json');
  const user = users[userKey];
  const loginPage = new LoginPage(page);
  await loginPage.open();
  await loginPage.login(user.username, user.password);
}
