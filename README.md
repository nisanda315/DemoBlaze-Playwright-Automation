
# DemoBlaze Automation Testing with Playwright

## 1. Project Overview

This repository contains an end-to-end (E2E) automated testing suite for the [DemoBlaze](https://www.demoblaze.com/) e-commerce web application built using **Microsoft Playwright**.

The test suite covers 50 automated test cases verifying core web store workflows, including catalog navigation, user authentication, product details, shopping cart management, checkout processes, user registration, contact messaging, and media modal playback.

- **Website Under Test:** [https://www.demoblaze.com/](https://www.demoblaze.com/)
- **Testing Framework:** Playwright (`@playwright/test` v1.66.1)
- **Language & Runtime:** JavaScript (Node.js v18+)
- **Module System:** CommonJS
- **Browser Engine:** Chromium (Desktop Chrome)

---

## 2. Project Objectives

- **Comprehensive E2E Test Coverage:** Automate and validate essential user journeys across the DemoBlaze application.
- **Maintainable Test Architecture:** Refactor monolithic test suites into modular, feature-based spec files with centralized helpers and test data fixtures.
- **Defect Identification & Evidence Collection:** Identify web application defects, capture network trace evidence, and document findings in structured bug reports.
- **Secure Configuration Management:** Ensure test credentials and local secrets are loaded via environment variables without hardcoding sensitive data in tracked source files.

---

## 3. Application Under Test

- **Application Name:** DemoBlaze E-Commerce Store
- **URL:** [https://www.demoblaze.com/](https://www.demoblaze.com/)
- **Application Type:** E-Commerce Web Application
- **Key Modules Tested:** Homepage & Catalog, Authentication (Login/Logout), Product Details, Cart Management, Checkout & Place Order, User Sign Up, Contact Form, and About Us Modal.

---

## 4. Tools and Technologies

- **Microsoft Playwright** (`^1.66.1`) — E2E automation testing framework
- **Node.js** — JavaScript runtime environment
- **dotenv** (`^18.0.10`) — Environment variable management module
- **Git & GitHub** — Version control system and remote repository hosting

---

## 5. Project Structure

```text
DemoBlaze-Playwright-Automation/
├── .env.example                   # Environment variables template (tracked)
├── .gitignore                     # Git ignore rules (ignores .env, test-results, etc.)
├── package.json                   # Project dependencies and metadata
├── package-lock.json              # Lockfile for exact dependency versions
├── playwright.config.js           # Playwright test runner configuration
├── README.md                      # Project documentation
├── docs/
│   └── bug-reports/
│       ├── BUG-001-pagination-previous.md      # Bug report for TC-018
│       └── BUG-002-contact-form-validation.md  # Bug report for TC-043/TC-044
├── test-evidence/
│   ├── playwright-ui-testing-final-compressed.mp4  # Final demonstration video
│   ├── BUG-001/
│   │   ├── pagination-api-response.md          # Confirmed API response log
│   │   ├── pagination-failure.png             # Failure screenshot
│   │   └── pagination-trace.zip               # Playwright trace archive
│   └── BUG-002/
│       ├── contact-empty-form-verified.png     # Screenshot of empty Contact modal
│       ├── contact-empty-submission-trace.zip  # Playwright trace archive
│       ├── contact-empty-submission-verified.txt # Logged empty form alert
│       ├── contact-empty-success.png          # Post-submission screenshot
│       ├── contact-invalid-email-form-verified.png # Screenshot of invalid email input
│       ├── contact-invalid-email-submission-verified.txt # Logged invalid email alert
│       └── contact-invalid-email-success.png  # Post-submission screenshot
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
        └── test-helpers.js       # Reusable interaction helper functions
```

---

## 6. Prerequisites

Before cloning and running the test suite, ensure the following software is installed on your local machine:

- **Node.js** (v18.0.0 or higher recommended). Verify installation:
  ```bash
  node -v
  ```
- **npm** (v9.0.0 or higher). Verify installation:
  ```bash
  npm -v
  ```
- **Git**. Verify installation:
  ```bash
  git --version
  ```

---

## 7. Installation and Setup

1. **Clone the Repository:**
   ```bash
   git clone https://github.com/nisanda315/DemoBlaze-Playwright-Automation.git
   ```
2. **Navigate to the Project Directory:**
   ```bash
   cd DemoBlaze-Playwright-Automation
   ```
3. **Install Package Dependencies:**
   ```bash
   npm install
   ```
4. **Install Playwright Browser Binaries:**
   ```bash
   npx playwright install chromium
   ```

---

## 8. Environment Variables and Credential Security

Authentication tests load user login credentials securely from environment variables using `dotenv`.

### Environment Configuration Steps

1. Copy the example environment configuration template:
   ```bash
   cp .env.example .env
   ```
2. Open `.env` and fill in your test account credentials:
   ```ini
   TEST_USERNAME=your_test_username
   TEST_PASSWORD=your_test_password
   ```

### Credential Security Rules

- **`.env` is ignored by Git:** Listed in `.gitignore` to prevent committing local passwords or secrets to version control.
- **`.env.example` is trackable:** Tracked in GitHub as a safe template containing empty placeholders (`TEST_USERNAME=` and `TEST_PASSWORD=`).
- **Dynamic Getters:** Test fixtures in [`tests/fixtures/test-data.js`](./tests/fixtures/test-data.js) access `process.env.TEST_USERNAME` and `process.env.TEST_PASSWORD` via getter methods without hardcoding fallback secrets.

---

## 9. Running Tests

### Run Full Test Suite
Run all 48 test cases sequentially:

```bash
npx playwright test --workers=1
```

### Run Tests in Parallel
Run tests across multiple worker processes:

```bash
npx playwright test
```

### Run a Specific Spec File
Execute tests for a single feature module:

```bash
# Authentication tests
npx playwright test tests/auth.spec.js

# Cart tests
npx playwright test tests/cart.spec.js

# Checkout tests
npx playwright test tests/checkout.spec.js

# Homepage tests
npx playwright test tests/homepage.spec.js
```

### Run Tests in Headed Mode
Watch browser interactions visually during test execution:

```bash
npx playwright test --headed
```

### Run Tests in Interactive UI Mode
Launch Playwright UI Mode for visual step-by-step debugging:

```bash
npx playwright test --ui
```

### Open the HTML Test Report
View the generated HTML test report in your browser:

```bash
npx playwright show-report
```

---

## 10. Test Coverage and Test Case Summary

The test suite consists of **50 test cases** distributed across 8 feature spec files:

| Spec File | Test Cases Included | Module & Scenario Coverage |
| :--- | :--- | :--- |
| [`tests/homepage.spec.js`](./tests/homepage.spec.js) | **TC-001, TC-013 – TC-020** *(9 tests)* | Homepage catalog loading, navbar links, category filtering (Phones, Laptops, Monitors), pagination (Next/Previous), and image carousel navigation. |
| [`tests/auth.spec.js`](./tests/auth.spec.js) | **TC-002 – TC-006, TC-050** *(6 tests)* | Login modal opening, valid user login, invalid password login, empty credentials login, user logout, and character category acceptance testing. |
| [`tests/product.spec.js`](./tests/product.spec.js) | **TC-007, TC-027 – TC-029** *(4 tests)* | Product detail page viewing, detailed product info, product image rendering, and adding cross-category products to cart. |
| [`tests/cart.spec.js`](./tests/cart.spec.js) | **TC-008–010, TC-012, TC-030–033** *(8 tests)* | Add to cart, view cart items, remove cart items, multi-product cart total calculation, duplicate item addition, empty cart verification. |
| [`tests/checkout.spec.js`](./tests/checkout.spec.js) | **TC-011, TC-035 – TC-040, TC-052** *(8 tests)* | Place order modal, valid checkout completion, empty field submission validation, modal dismissal, whitespace-only name rejection, and 500-character input rejection. |
| [`tests/signup.spec.js`](./tests/signup.spec.js) | **TC-021 – TC-026** *(6 tests)* | Sign up modal opening, valid registration, duplicate username validation, empty submission validation, username-only submission, modal dismissal. |
| [`tests/contact.spec.js`](./tests/contact.spec.js) | **TC-041 – TC-045** *(5 tests)* | Contact modal opening, valid message submission, empty form submission, invalid email format submission, modal dismissal. |
| [`tests/about-us.spec.js`](./tests/about-us.spec.js) | **TC-046 – TC-049** *(4 tests)* | About us modal opening, video player container & poster visibility, modal dismissal, return to homepage navigation. |

---

## 11. Playwright Configuration

Framework configuration settings defined in [`playwright.config.js`](./playwright.config.js):

- **Base URL:** `https://www.demoblaze.com/`
- **Parallel Execution:** `fullyParallel: true`
- **Workers:** `workers: 2` (default execution)
- **Retries:** `2` in CI environment, `0` locally
- **Reporter:** `html`
- **Failure Artifacts:**
  - `screenshot: 'only-on-failure'`
  - `trace: 'retain-on-failure'`

---

## 12. Regression Testing Results

Summary of the recorded full regression suite execution (configured with `fullyParallel: true`, `workers: 2`):

| Metric | Count / Status |
| :--- | :---: |
| **Total Registered Tests** | **50** |
| **Passed** | **47** |
| **Failed** | **1** (Known Application Defect: **TC-018** / **BUG-001**) |
| **Skipped** | **0** |
| **Flaky** | **0** |

*Note: These metrics represent a previously recorded full regression run and do not constitute a new test execution performed during documentation updates.*

---

## 13. Bug Reports

Structured defect documentation maintained under [`docs/bug-reports/`](./docs/bug-reports/):

### **[BUG-001: Previous Pagination Displays an Incorrect Product List](./docs/bug-reports/BUG-001-pagination-previous.md)**
- **Related Test:** TC-018 (`tests/homepage.spec.js`)
- **Module:** Homepage – Product Pagination
- **Description:** Navigating Next then Previous on the product catalog drops `Samsung galaxy s6` from Page 1 and includes `Apple monitor 24` upon returning. The test assertion intentionally remains unweakened to track this application defect.

### **[BUG-002: Contact Form Accepts Empty Submissions and Invalid Email Formats](./docs/bug-reports/BUG-002-contact-form-validation.md)**
- **Related Tests:** TC-043, TC-044 (`tests/contact.spec.js`)
- **Module:** Contact Modal (`#exampleModal`)
- **Description:** Submitting blank input fields or an invalid email string displays the alert `Thanks for the message!!` and closes the modal without performing client-side input validation.

---

## 14. Test Evidence

Evidence files gathered during testing are stored under [`test-evidence/`](./test-evidence/):

### **BUG-001 Evidence (`test-evidence/BUG-001/`):**
- **`pagination-api-response.md`** — Documented HTTP 200 payload comparison.
- **`pagination-failure.png`** — Screenshot showing the mismatched product list on returning to Page 1.
- **`pagination-trace.zip`** — Playwright trace recording for TC-018.

### **BUG-002 Evidence (`test-evidence/BUG-002/`):**
- **`contact-empty-form-verified.png`** — Screenshot of empty Contact modal.
- **`contact-empty-submission-trace.zip`** — Playwright trace archive recording Contact form interaction.
- **`contact-empty-submission-verified.txt`** — Text log of observed alert message on empty submission.
- **`contact-empty-success.png`** — Screenshot of post-submission modal state.
- **`contact-invalid-email-form-verified.png`** — Screenshot of Contact modal filled with `invalidemail`.
- **`contact-invalid-email-submission-verified.txt`** — Text log of observed alert message on invalid email submission.
- **`contact-invalid-email-success.png`** — Screenshot of invalid email post-submission state.

---

## 15. Test Execution Video

A full compressed demonstration video recording the test suite execution is located at:

- **[`test-evidence/playwright-ui-testing-final-compressed.mp4`](./test-evidence/playwright-ui-testing-final-compressed.mp4)** *(File size: ~25.0 MB)*

---

## 16. Limitations or Known Issues

1. **State Persistence in Guest Carts:** DemoBlaze assigns guest session GUIDs via browser cookies (`user`). Tests run in isolated `BrowserContext` instances to ensure clean guest session states.
2. **Contact Form Validation (BUG-002):** The Contact modal frontend JavaScript handler (`send()`) displays `Thanks for the message!!` and closes the modal upon submission without validating whether input fields are empty or formatted correctly.
3. **Previous Pagination Product Discrepancy (BUG-001):** Navigating Next then Previous on the product catalog drops `Samsung galaxy s6` from Page 1 and includes `Apple monitor 24` upon returning to the first page.

---

## 17. Author / Project Information

- **GitHub Repository:** [nisanda315/DemoBlaze-Playwright-Automation](https://github.com/nisanda315/DemoBlaze-Playwright-Automation.git)
- **Repository Owner:** nisanda315
