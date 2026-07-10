# demoPlayWright

Playwright + TypeScript demo project — scaffolded theo **SA Reference Architecture** (diagram: `Playwright_diagram.drawio`), test trên [saucedemo.com](https://www.saucedemo.com/).

## Kiến trúc thư mục (map với diagram)

| Layer diagram | Folder | Trạng thái |
|---|---|---|
| b0 — Test Suites | `tests/{e2e,smoke,api,visual,performance}` | e2e + smoke có thật; api/visual/performance là stub |
| b1 — Test Setup (DI) | `fixtures/` | base + auth + data implemented; mock là stub |
| b2 — Page Objects | `pages/`, `pages/components/`, `pages/flows/` | LoginPage, InventoryPage, CartPage, HeaderComponent, login.flow |
| b3 — Utility Functions | `utils/` | wait, date, crypto, string |
| b4 — General Helpers | `helpers/` | logger, file-helper thật; api/db là stub |
| b5 — Test Data | `data/{factories,fixtures,schemas}` | users.json, products.json, user.factory, user.schema |
| b6 — Configuration | `config/{env,constants.ts}` | env.ts + constants.ts |
| b7 — Reporting | `reports/html/` | Playwright HTML reporter |
| b8 — ci-cd | — | **Bỏ theo yêu cầu** |

## Chạy

```bash
# Cài dependencies (đã cài sẵn khi scaffold)
npm install

# Cài browsers (đã cài sẵn)
npx playwright install

# Chạy tất cả tests trên chromium
npm run test:chromium

# Chạy riêng từng layer
npm run test:e2e       # 3 scenarios chính
npm run test:smoke     # smoke check

# UI mode (khuyến nghị để debug)
npm run test:ui

# Xem HTML report
npm run report

# Type-check
npm run typecheck
```

## 3 test scenarios

| ID | File | Kịch bản |
|---|---|---|
| TC1 | `tests/e2e/login.spec.ts` | Login `standard_user` → redirect sang inventory, thấy tiêu đề "Products" |
| TC2 | `tests/e2e/login-fail.spec.ts` | Login sai password → hiện error "Username and password do not match" |
| TC3 | `tests/e2e/add-to-cart.spec.ts` | Đã login → add "Sauce Labs Backpack" → cart badge = 1, cart page có 1 item |

Ngoài ra: `tests/smoke/smoke.spec.ts` verify trang login tải được (title = "Swag Labs").

## Extension points (khi mở rộng thật)

- `tests/api/`, `tests/visual/`, `tests/performance/` — mỗi folder có README ghi rõ để làm gì.
- `helpers/db-helper.ts`, `helpers/api-helper.ts` — sẵn stub, chỉ cần điền endpoint thật.
- `fixtures/mock.fixture.ts` — nơi mock Stripe / Plaid / vendor bằng `page.route()`.
- `data/factories/user.factory.ts` — builder pattern có sẵn để sinh test data động.
