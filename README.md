# Playwright Test Suite – Todo App

## 📊 Summary of Features

- Cross-browser E2E Playwright tests (Chromium, Firefox, WebKit)
- Page Object Model (POM) for todos, login, admin, etc.
- Parallel and headless test execution
- Data-driven and parameterized scenarios
- Playwright HTML reporting and trace artifacts

---

## 📁 Project Structure

| Path                 | Purpose                                     |
|----------------------|---------------------------------------------|
| `tests/`             | Playwright spec files (e.g. `*.spec.ts`)    |
| `pages/`             | Page-object models (POMs) for each app page |
| `models/`            | Domain/data model classes (Todo, User, etc) |
| `test-data/`         | Structured JSON for test parameterization   |
| `playwright-report/` | HTML reports generated after each run        |
| `.gitignore`         | See below for ignore rules                  |

```
.
├── pages/
│   ├── CreateTodoPage.ts
│   ├── DeleteTodoPage.ts
│   ├── HomePage.ts
│   ├── LoginPage.ts
│   ├── RegisterUserPage.ts
│   └── UpdateTodoPage.ts
├── models/
│   └── User.ts
├── tests/
│   ├── todo-crud-user.spec.ts
│   ├── todo-other-operations.spec.ts
│   ├── user-registration-approval.spec.ts
│   └── ...
├── test-data/
│   ├── login-users.json
│   ├── todo-other-operations.json
│   └── ...
└── ...
```

---

## 🛠️ Prerequisites

* **Node.js 18 LTS or later**
* npm 9+ (bundled with Node)

---

## 🚀 Getting Started

```bash
# 1. Install dependencies
npm ci

# 2. Run all cross-browser tests (chromium, firefox, webkit)
npx playwright test

# 3. Open the HTML report
npx playwright show-report
```

### Running a Single Spec

```bash
npx playwright test tests/todo-crud-user.spec.ts
```

---

## 🏷️ Test Tagging & Filtering

Tests can be filtered by tags placed in the test title (e.g., `@smoke`, `@regression`). Use Playwright's `--grep` flag:

```bash
npx playwright test --grep "@smoke"
npx playwright test --grep "@regression"
```

---

## 🧪 Data-Driven & Parameterized Tests

Test data for users and todos is maintained under `test-data/`. Many test suites loop through this data to create parameterized cases.

---

## 🤖 CI & Reporting

- Headless tests run on all major browsers by default (Chromium, Firefox, WebKit)
- Playwright HTML and trace reports available after each test execution

---

## 📐 Diagrams

See **`test-flow-diagram.md`** for:
1. Flowchart of major test flows
2. UML of Playwright specs, page objects, and models

---

## 📝 .gitignore Highlights

- node_modules/, OS junk files, editor settings, Playwright outputs, build artifacts, environment files, etc.

---

## 🤝 Contributing

Open issues or PRs! Run the full test suite before submitting.

---

## 📄 License

MIT License.
