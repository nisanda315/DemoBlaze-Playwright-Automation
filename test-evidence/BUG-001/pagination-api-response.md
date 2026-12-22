# API Evidence: BUG-001 Pagination Responses

## Summary of API Observations

During the execution of **TC-018** (`Navigate Next then Previous and compare returned product set`), the client issued `POST` requests to `https://api.demoblaze.com/pagination`. Both network requests succeeded with HTTP status `200 OK`, but the data returned upon navigating back to the first page differed from the initial homepage payload.

---

## Confirmed Execution Evidence

### 1. Initial Homepage Load (Page 1)
- **Endpoint:** Initial load via `/`
- **Product Count:** 9 items
- **Displayed Products (Alphabetical Order):**
  - HTC One M9
  - Iphone 6 32gb
  - Nexus 6
  - Nokia lumia 1520
  - **Samsung galaxy s6** *(present initially)*
  - Samsung galaxy s7
  - Sony vaio i5
  - Sony vaio i7
  - Sony xperia z5

### 2. Next Button Action (`POST /pagination`)
- **Endpoint:** `https://api.demoblaze.com/pagination`
- **Request Method:** `POST`
- **Payload Sent:** `{"id": "2"}` or `{"id": "next"}`
- **HTTP Response Status:** `200 OK`
- **Product Count:** 6 items (Page 2 product set)

### 3. Previous Button Action (`POST /pagination`)
- **Endpoint:** `https://api.demoblaze.com/pagination`
- **Request Method:** `POST`
- **Payload Sent:** `{"id": "1"}` or `{"id": "prev"}`
- **HTTP Response Status:** `200 OK`
- **Product Count:** 9 items
- **Returned Products (Alphabetical Order):**
  - **Apple monitor 24** *(unexpectedly added)*
  - HTC One M9
  - Iphone 6 32gb
  - Nexus 6
  - Nokia lumia 1520
  - Samsung galaxy s7
  - Sony vaio i5
  - Sony vaio i7
  - Sony xperia z5

---

## Discrepancy Comparison

| Item | Initial Load (Page 1) | Returned Load (Prev Action) | Status |
| :--- | :--- | :--- | :--- |
| **Samsung galaxy s6** | Present | **Missing** | Discrepancy |
| **Apple monitor 24** | Absent | **Present** | Discrepancy |
| **HTTP Status Code** | 200 OK | 200 OK | Normal |
| **Total Product Count** | 9 | 9 | Matching count, mismatched content |

---

*Note: Raw trace payload details can be inspected by opening `pagination-trace.zip` in Playwright Trace Viewer (`npx playwright show-trace test-evidence/BUG-001/pagination-trace.zip`).*
