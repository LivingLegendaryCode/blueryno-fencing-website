# Quote request form update

The former calculator JavaScript has been removed. Contact-page and service calls to action lead to `contact.html#request-quote`.

The form collects contact information, project address, preferred material and height, approximate linear feet, gate count, removal needs, timeline, notes, and optional photo previews.

**Prepare Quote Request** opens the customer's email application with a draft addressed to `Bluerhinofence@icloud.com`. The customer must review and send it. Browsers cannot attach selected photos to a mailto draft automatically; the page tells the customer to attach them manually. Photos are previewed locally and are not uploaded. A downloadable text request is available as a fallback. The website never claims a request has been delivered.

This is an email-draft workflow, not an automated submission service. A server-side form endpoint or connected form service is needed for direct website delivery and automatic photo attachments. No customer details are persisted by this form.

## Validation

Two automated checks passed for request contents, unknown measurements, recipient configuration, and calculator removal. Both JavaScript files passed syntax checks. Visual browser and actual email-app handoff testing remain unverified.

Only the quote-request flow was updated. Other original pages, business claims, media, and image references still need the previously discussed review before public launch.

## Local preview

```sh
python3 -m http.server 8000
```

Open http://127.0.0.1:8000/contact.html#request-quote.
