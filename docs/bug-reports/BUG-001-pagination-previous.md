# Defect Report: BUG-001 - Previous Pagination Displays an Incorrect Product List

## 1. Defect Information

- **Defect ID:** BUG-001
- **Title:** Previous Pagination Displays an Incorrect Product List
- **Module:** Homepage – Product Pagination
- **Related Test Case:** TC-018 (`Navigate Next then Previous and compare returned product set`)
- **Severity:** Medium (initial assessment)
- **Priority:** Medium (initial assessment)
- **Status:** Open
- **Date Reported:** December 22, 2026

---

## 2. Environment

- **Application Under Test:** DemoBlaze (https://www.demoblaze.com/)
- **Browser:** Chromium (Playwright Desktop Chrome)
- **Viewport:** 1280 x 720
- **Test Automation Framework:** Playwright (`@playwright/test` v1.66.1)
- **Operating System:** macOS

---

## 3. Preconditions

1. DemoBlaze website is accessible and operational.
2. The user navigates to the homepage (`https://www.demoblaze.com/`).
3. Initial page catalog displays the default set of 9 items.

---

## 4. Steps to Reproduce

1. Open DemoBlaze homepage (`https://www.demoblaze.com/`).
2. Record the 9 initial product titles displayed on Page 1:
   - *HTC One M9, Iphone 6 32gb, Nexus 6, Nokia lumia 1520, Samsung galaxy s6, Samsung galaxy s7, Sony vaio i5, Sony vaio i7, Sony xperia z5*.
3. Click the **Next** button (`#next2`) to navigate to Page 2.
4. Wait for the pagination response (`POST https://api.demoblaze.com/pagination`) to complete (6 items displayed).
5. Click the **Previous** button (`#prev2`) to navigate back to Page 1.
6. Wait for the pagination response (`POST https://api.demoblaze.com/pagination`) to complete.
7. Observe and record the returned product titles.

---

## 5. Expected Result

Navigating back to Page 1 via the **Previous** button should restore the original 9 products that were initially displayed on Page 1 (including `Samsung galaxy s6` and excluding `Apple monitor 24`).

---

## 6. Actual Result

When returning to Page 1 via the **Previous** button:
- `Samsung galaxy s6` is **missing** from the product list.
- `Apple monitor 24` **unexpectedly appears** in the product list.
- The pagination API request returns HTTP status `200 OK`, but the returned payload does not match the initial Page 1 content.
- Playwright assertion fails: `expect(returnedTitles).toEqual(initialTitles)`.

---

## 7. Evidence and Observations

### Artifacts & Links
- **Failure Screenshot:** [pagination-failure.png](../../test-evidence/BUG-001/pagination-failure.png)
- **Playwright Trace Archive:** [pagination-trace.zip](../../test-evidence/BUG-001/pagination-trace.zip)
- **API Evidence Summary:** [pagination-api-response.md](../../test-evidence/BUG-001/pagination-api-response.md)

### Detailed Comparison Table

| Product Title | Initial Load (Page 1) | Returned Load (After Prev) | Match Status |
| :--- | :--- | :--- | :--- |
| Apple monitor 24 | Absent | **Present** | Discrepancy |
| HTC One M9 | Present | Present | Match |
| Iphone 6 32gb | Present | Present | Match |
| Nexus 6 | Present | Present | Match |
| Nokia lumia 1520 | Present | Present | Match |
| Samsung galaxy s6 | **Present** | **Absent** | Discrepancy |
| Samsung galaxy s7 | Present | Present | Match |
| Sony vaio i5 | Present | Present | Match |
| Sony vaio i7 | Present | Present | Match |
| Sony xperia z5 | Present | Present | Match |

---

## 8. Initial Analysis

- **API Status:** Both pagination network calls (`POST https://api.demoblaze.com/pagination`) responded with HTTP status `200 OK`.
- **Observed Behavior:** The API payload returned by `POST /pagination` when requesting page 1 via UI navigation is different from the payload rendered during initial client startup (`/` navigation).
- **Root Cause Status:** The exact root cause has not yet been determined. Potential causes may involve backend dataset query ordering, stateless pagination indexing, or database caching differences on DemoBlaze servers.

---

## 9. Impact

Users navigating back and forth through the product catalog using the **Previous** pagination button will see inconsistent product listings. Products visible on initial page load (such as `Samsung galaxy s6`) become inaccessible via pagination controls, hindering product discovery and catalog navigation.

---

## 10. Severity and Priority

- **Severity:** **Medium (initial assessment)** — Pagination functionality operates without throwing system crashes or HTTP errors, but displays inaccurate/inconsistent product data.
- **Priority:** **Medium (initial assessment)** — Affects user navigation experience across the main store catalog.

---

## 11. Status

- **Status:** Open
- **Owner / Reporter:** QA Automation Team
