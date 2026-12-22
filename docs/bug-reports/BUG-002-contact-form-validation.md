# Defect Report: BUG-002 - Contact Form Accepts Empty Submissions and Invalid Email Formats

## 1. Defect Information

- **Defect ID:** BUG-002
- **Title:** Contact Form Accepts Empty Submissions and Invalid Email Formats Without Validation or Backend Submission
- **Module:** Contact Modal (`#exampleModal`)
- **Related Test Cases:** 
  - TC-043 (`Submit Contact Form with Empty Fields`)
  - TC-044 (`Submit Contact Form with Invalid Email`)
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
2. User navigates to the homepage (`https://www.demoblaze.com/`).
3. User opens the Contact modal (`#exampleModal`) by clicking the **Contact** link in the top navigation bar.

---

## 4. Steps to Reproduce

### Scenario A: Empty Form Submission
1. Open the Contact modal (`#exampleModal`).
2. Leave all fields (`Contact Email`, `Contact Name`, `Message`) blank.
3. Click the **Send message** button.

### Scenario B: Invalid Email Submission
1. Open the Contact modal (`#exampleModal`).
2. Enter an invalid email format into the `Contact Email` field (e.g. `invalidemail`).
3. Enter valid text into `Contact Name` and `Message` fields.
4. Click the **Send message** button.

---

## 5. Expected Result

*(Identified Expected Behavior based on standard Web Quality Assurance guidelines)*:
- **Client-Side Validation:** The application should validate input fields prior to submission.
  - If required fields are blank, an error message should instruct the user to complete all mandatory fields.
  - If the email field contains an invalid format (missing `@` or domain), a validation message should require a valid email address format.
- **Backend Transmission:** Valid messages should be transmitted to the backend server via an API request (e.g., `POST /contact`).

---

## 6. Actual Result

- **No Field Validation:** Submitting the form with all fields blank or with an invalid email format (e.g., `invalidemail`) immediately displays a success alert message: `Thanks for the message!!`.
- **No Network Request:** No HTTP network request is dispatched to the backend server upon clicking **Send message**.
- **Modal Dismissal:** `#exampleModal` is automatically closed/hidden after accepting the alert.

---

## 7. Evidence and Source Investigation

### A. Frontend Source Code Analysis (`https://www.demoblaze.com/js/index.js`, lines 167–174)
Direct inspection of the application's frontend JavaScript file reveals that the `send()` handler contains no input validation or API request logic:
```javascript
function send() {
  document.getElementById("recipient-email").value = "";
  document.getElementById("recipient-name").value = "";
  document.getElementById("message-text").value = "";
  alert('Thanks for the message!!');
  $('#exampleModal').modal('hide');
  location.reload();
}
```

### B. HTML Markup Inspection (`index.html`, lines 311–313)
Inspection of the DOM input markup shows that the email input uses `type="text"` rather than `type="email"` and lacks the `required` HTML attribute:
```html
<div class="form-group">
  <label for="recipient-name" class="form-control-label">Contact Email:</label>
  <input type="text" class="form-control" id="recipient-email">
</div>
```

### C. Automated Test Results (`tests/contact.spec.js`)
Execution of **TC-043** and **TC-044** confirmed that clicking **Send message** in both scenarios triggers `alert("Thanks for the message!!")` without network traffic or form rejection.

### D. Captured Verified Evidence Files
- **Empty Contact Modal Screenshot:** [contact-empty-form-verified.png](../../test-evidence/BUG-002/contact-empty-form-verified.png)
- **Empty Form Submission Result Log:** [contact-empty-submission-verified.txt](../../test-evidence/BUG-002/contact-empty-submission-verified.txt)
- **Invalid Email Contact Modal Screenshot:** [contact-invalid-email-form-verified.png](../../test-evidence/BUG-002/contact-invalid-email-form-verified.png)
- **Invalid Email Submission Result Log:** [contact-invalid-email-submission-verified.txt](../../test-evidence/BUG-002/contact-invalid-email-submission-verified.txt)
- **Playwright Trace Archive:** [contact-empty-submission-trace.zip](../../test-evidence/BUG-002/contact-empty-submission-trace.zip)

---

## 8. Impact

Users can submit blank or malformed contact messages without receiving feedback, while legitimately intended contact messages are never actually transmitted to a server or stored in a database.

---

## 9. Severity and Priority

- **Severity:** **Medium (initial assessment)** — The Contact modal provides dummy UI feedback (`Thanks for the message!!`) without processing data or enforcing input rules.
- **Priority:** **Medium (initial assessment)** — Affects customer contact functionality on the store website.

---

## 10. Status

- **Status:** Open
- **Owner / Reporter:** QA Automation Team
