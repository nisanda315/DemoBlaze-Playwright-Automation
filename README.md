
# DemoBlaze Automation Testing with Playwright

## 1. Project Overview

This repository contains an end-to-end (E2E) automated testing suite for the [DemoBlaze](https://www.demoblaze.com/) e-commerce web application built using **Microsoft Playwright**.

The automation test suite covers 48 comprehensive test cases verifying homepage navigation, user authentication, product details, cart management, checkout workflows, user sign-up, contact modal messaging, and about us media playback.

- **Website Under Test:** [https://www.demoblaze.com/](https://www.demoblaze.com/)
- **Testing Framework:** Playwright (`@playwright/test` v1.66.1)
- **Language & Runtime:** JavaScript (Node.js)
- **Module System:** CommonJS
- **Browser Engine:** Chromium (Desktop Chrome)

---

## 2. Tools and Technologies

- **Node.js** — JavaScript runtime environment
- **Playwright** — End-to-end web browser automation testing framework
- **dotenv** — Zero-dependency module that loads environment variables from `.env`
- **Git & GitHub** — Version control and repository hosting

---

## 3. Prerequisites

Before cloning and running this project, ensure you have the following installed on your machine:

- **Node.js** (v18.0.0 or higher recommended). Verify with:
  ```bash
  node -v
  ```
- **npm** (Node Package Manager, v9.0.0 or higher). Verify with:
  ```bash
  npm -v
  ```
- **Git**. Verify with:
  ```bash
  git --version
  ```

---

## 4. Clone Repository

Clone the repository to your local machine and navigate into the project directory:

```bash
git clone https://github.com/nisanda315/DemoBlaze-Playwright-Automation.git
cd DemoBlaze-Playwright-Automation
```

---

## 5. Install Dependencies

Install all required Node.js package dependencies (including `@playwright/test` and `dotenv`):

```bash
npm install
```

---

## 6. Install Playwright Browser

Install the Playwright browser binaries required for test execution:

```bash
npx playwright install chromium
```

*(Optionally, run `npx playwright install` to install all browsers: Chromium, Firefox, and WebKit).*

---

## 7. Environment Variables

Authentication tests require login credentials loaded securely from environment variables.

### Setting Up Environment Variables

1. Copy the template file `.env.example` to create your local `.env` file:
   ```bash
   cp .env.example .env
   ```
2. Open `.env` and fill in your test account credentials:
   ```ini
   TEST_USERNAME=your_test_username
   TEST_PASSWORD=your_test_password
   ```

### Environment Security Rules

- **`.env` is ignored by Git:** The `.env` file contains local secrets and is listed in `.gitignore`. It must **never** be committed to version control.
- **`.env.example` is trackable:** The `.env.example` file is tracked in GitHub as a safe template containing empty placeholders (`TEST_USERNAME=` and `TEST_PASSWORD=`).

---

## 8. Project Folder Structure

```text
DemoBlaze-Playwright-Automation/
├── .env.example                   # Environment variables template (tracked)
├── .gitignore                     # Git ignore rules (ignores .env, test-results, etc.)
├── package.json                   # Project dependencies and package metadata
├── package-lock.json              # Dependency lockfile
├── playwright.config.js           # Playwright framework configuration
├── README.md                      # Project documentation
├── docs/
│   └── bug-reports/
│       ├── BUG-001-pagination-previous.md      # Bug report for TC-018
│       └── BUG-002-contact-form-validation.md  # Bug report for TC-043/TC-044
├── test-evidence/
│   ├── playwright-ui-testing-final-compressed.mp4  # Final compressed demonstration video
│   └── BUG-001/
│       ├── pagination-api-response.md          # Confirmed API evidence log
│       ├── pagination-failure.png             # Failure screenshot
│       └── pagination-trace.zip               # Playwright trace file
└── tests/
    ├── about-us.spec.js           # TC-046 – TC-049 (About Us modal & navigation)
    ├── auth.spec.js              # TC-002 – TC-006 (Login & logout workflows)
    ├── cart.spec.js              # TC-008..010, TC-012, TC-030..033 (Shopping cart)
    ├── checkout.spec.js          # TC-011, TC-035 – TC-040 (Place order & checkout)
    ├── contact.spec.js           # TC-041 – TC-045 (Contact modal & messaging)
    ├── homepage.spec.js          # TC-001, TC-013 – TC-020 (Catalog, categories, carousel)
    ├── product.spec.js           # TC-007, TC-027 – TC-029 (Product details & images)
    ├── signup.spec.js            # TC-021 – TC-026 (User registration modal)
    ├── fixtures/
    │   └── test-data.js          # Centralized test data module
    └── helpers/
        └── test-helpers.js       # Reusable test interaction helpers
```

---

## 9. Test Execution Commands

### Run Full Test Suite
Run all 48 test cases sequentially:

```bash
npx playwright test --workers=1
```

### Run Tests in Parallel
Run tests using multiple worker processes:

```bash
npx playwright test
```

### Run Specific Test Spec File
Run tests from a single spec file:

```bash
# Run Authentication tests
npx playwright test tests/auth.spec.js

# Run Cart tests
npx playwright test tests/cart.spec.js

# Run Checkout tests
npx playwright test tests/checkout.spec.js
```

### Run Tests in Headed Mode
Observe browser actions visually while running tests:

```bash
npx playwright test --headed
```

### Run Tests in UI Mode
Launch Playwright Interactive UI Mode for visual step-by-step debugging:

```bash
npx playwright test --ui
```

---

## 10. HTML Test Report

After test execution, Playwright generates a rich HTML test report.

To view the generated test report in your default browser, run:

```bash
npx playwright show-report
```

The HTML report provides:
- Visual summary of passed, failed, and skipped test cases.
- Step-by-step trace timeline and video playback for failed tests.
- Screenshots captured on assertion failures.

---

## 11. Test Coverage Summary

The project consists of **48 test cases** categorized across 8 feature spec files:

| Spec File | Test Cases Included | Scenario Coverage |
| :--- | :--- | :--- |
| [`tests/homepage.spec.js`](./tests/homepage.spec.js) | **TC-001, TC-013 – TC-020** *(9 tests)* | Homepage loading, navbar links, category filtering (Phones, Laptops, Monitors), pagination, and carousel controls. |
| [`tests/auth.spec.js`](./tests/auth.spec.js) | **TC-002 – TC-006** *(5 tests)* | Login modal opening, valid login, invalid password login, empty credentials login, and user logout. |
| [`tests/product.spec.js`](./tests/product.spec.js) | **TC-007, TC-027 – TC-029** *(4 tests)* | Product detail viewing, detailed product info, product image visibility & rendering, and adding cross-category products. |
| [`tests/cart.spec.js`](./tests/cart.spec.js) | **TC-008–010, TC-012, TC-030–033** *(8 tests)* | Add to cart, view cart items, delete cart items, multi-product total price calculation, duplicate product addition, empty cart verification. |
| [`tests/checkout.spec.js`](./tests/checkout.spec.js) | **TC-011, TC-035 – TC-040** *(7 tests)* | Place order modal, valid checkout completion, empty field submission validation, long text input, modal dismissal. |
| [`tests/signup.spec.js`](./tests/signup.spec.js) | **TC-021 – TC-026** *(6 tests)* | Sign up modal opening, valid registration, duplicate username validation, empty submission validation, username-only submission, modal dismissal. |
| [`tests/contact.spec.js`](./tests/contact.spec.js) | **TC-041 – TC-045** *(5 tests)* | Contact modal opening, valid message submission, empty form submission, invalid email submission, modal dismissal. |
| [`tests/about-us.spec.js`](./tests/about-us.spec.js) | **TC-046 – TC-049** *(4 tests)* | About us modal opening, video player container & poster visibility, modal dismissal, return to home navigation. |

### Regression Suite Status

- **Total Registered Tests:** 48
- **Passed:** 47
- **Failed:** 1 (**TC-018** in `tests/homepage.spec.js`)
- **Known Application Defect:** **TC-018** fails due to an observed backend defect in DemoBlaze's previous-page pagination logic (documented under **BUG-001**). The test assertion intentionally remains unweakened to accurately track this application bug.

---

## 12. Bug Reports and Evidence

Detailed documentation for defects discovered during automated test execution is maintained under [`docs/bug-reports/`](./docs/bug-reports/):

- **[BUG-001: Previous Pagination Displays an Incorrect Product List](./docs/bug-reports/BUG-001-pagination-previous.md)**
  - **Related Test:** TC-018 (`tests/homepage.spec.js`)
  - **Issue:** Navigating Next then Previous on the product catalog drops `Samsung galaxy s6` and includes `Apple monitor 24` upon returning to Page 1.
  - **Evidence:** Failure screenshot, trace archive, and API response logs are stored in [`test-evidence/BUG-001/`](./test-evidence/BUG-001/).

- **[BUG-002: Contact Form Accepts Empty Submissions and Invalid Email Formats](./docs/bug-reports/BUG-002-contact-form-validation.md)**
  - **Related Tests:** TC-043, TC-044 (`tests/contact.spec.js`)
  - **Issue:** Submitting blank input fields or an invalid email string displays `Thanks for the message!!` without client validation or backend network submission.
