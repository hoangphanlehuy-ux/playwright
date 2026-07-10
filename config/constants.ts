export const ROUTES = {
  LOGIN: '/',
  INVENTORY: '/inventory.html',
  CART: '/cart.html',
} as const;

export const TIMEOUTS = {
  DEFAULT: 5_000,
  NAV: 15_000,
} as const;

export const PRODUCTS = {
  BACKPACK: 'Sauce Labs Backpack',
} as const;

export const ERROR_MESSAGES = {
  INVALID_CREDENTIALS:
    'Epic sadface: Username and password do not match any user in this service',
} as const;
