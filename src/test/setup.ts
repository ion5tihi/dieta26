import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach } from 'vitest';

import { SHOPPING_STORAGE_KEY } from '../domain/persistence';
import { defaultShoppingStorageAdapter } from '../shopping/ShoppingContext';

afterEach(() => {
  cleanup();
  window.localStorage.removeItem(SHOPPING_STORAGE_KEY);
  defaultShoppingStorageAdapter.resetCache();
});
