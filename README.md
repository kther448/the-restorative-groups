# The Restorative Groups

Static multi-page website for Greater Boston. Deploy the repository root with any static host (no build command). Local preview: `python -m http.server 8000`.

## Before launch
- Replace assets/logo.png with the original high-resolution transparent PNG if desired; initial asset is a reduced-color optimized copy of the supplied logo.
- Confirm every service description, operating coverage, fees, legal business name, licenses and adult foster care provider status with the owner. No unverified approvals or insurance claims are included.
- Create three Zoho Forms (service request, referral, general inquiry), enable HTTPS public links, and paste links in assets/config.js. Configure the service field alias and exact dropdown names to match services. Test prefill, notifications, consent, accessibility and mobile embedding. The unconfigured page intentionally does not collect or pretend to submit requests.
- Add verified phone, address, business email and hours to contact and footer. Confirm privacy notice with owner and counsel as appropriate, especially for regulated or sensitive data; never collect medical records through general forms.
- Connect the purchased domain through the chosen static host, enable HTTPS, add canonical URLs and sitemap once domain is known. Test all links and forms on production.
- Website is English only for now; add translated content if approved.
