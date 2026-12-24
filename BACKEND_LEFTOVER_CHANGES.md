# Backend, Server & Infrastructure Leftover Changes

**Project:** PJSoftTech Website (`New_Pjsofttech_com_Frontend-main` — Next.js 16)  
**Target Production Domain:** `https://www.pjsofttech.com`  
**Generated:** 2026-12-24  

This document lists the remaining backend API, web server / reverse proxy, DNS, security, and search console tasks that live outside the Next.js frontend codebase.

---

## 1. Backend Application & API Tasks (Java / Spring Boot / Node Services)

### 1.1 Replace Hardcoded `http://localhost:8081` Login Endpoint
- **Frontend reference:** `components/LoginPage/LoginPage.js` (lines 244–246)
- **Current behavior:** Sends credentials via query parameters over HTTP to `http://localhost:8081/institutelogin?institutecode=...&emailaddress=...&password=...`.
- **Required backend change:**
  - Expose the institute login API on HTTPS production (e.g., `https://api.pjsofttech.com/institutelogin` or `https://pjsofttech.com/api/institutelogin`).
  - Change the endpoint to accept `institutecode`, `emailaddress`, and `password` inside a JSON `POST` request body instead of URL query strings (URL query strings get logged in browser history, proxies, and access logs).
  - Return clean HTTP status codes (`200`, `401`, `404`), issue secure `HttpOnly; Secure; SameSite=Lax` cookies or signed short-lived tokens, and configure CORS for `https://www.pjsofttech.com`.

### 1.2 Implement Registration & Payment Checkout API (`/next-page`)
- **Frontend reference:** `components/CreateAccountPlans/CreateAccountForm.js` (lines 81–86)
- **Current behavior:** Validates form inputs (email, password, phone, institute name, address, Aadhaar, PAN card, GST No, PIN code) and only logs to `console.log(...)` — no API call or payment checkout is wired up.
- **Required backend change:**
  - Create account onboarding & plan checkout endpoints (e.g. create order, verify payment signature via webhook/server-side Razorpay/gateway SDK, provision tenant account).
  - Encrypt or avoid storing raw Aadhaar/PAN data unless strictly required and compliant with applicable Indian IT / DPDP regulations.

### 1.3 Proxy `:16443` Backend APIs Over Standard HTTPS Port `443`
Many institutional, school, and corporate networks block outbound traffic on non-standard port `16443`. Put all backend services behind a standard HTTPS reverse proxy (`443`), such as `https://api.pjsofttech.com/...` or `https://www.pjsofttech.com/api/...`, with valid TLS and strict CORS headers (`Access-Control-Allow-Origin: https://www.pjsofttech.com`).

Current endpoints referenced by the frontend:
- `POST https://pjsofttech.com:16443/save` — `components/ContactUs/ContactUs.js`, `components/Home/PopupForm.js`, `components/SecondContact/SecondContact.js`
- `POST https://pjsofttech.com:16443/addPartner` — `components/Become/Become.js`
- `GET https://pjsofttech.com:16443/blogs/getAllBlogs` — `components/Blogs/Blogs.js`, `components/Blogs/BlogContent.js`
- `GET https://pjsofttech.com:16443/getAllCourses` — `components/Courses/Courses.js`
- `GET https://pjsofttech.com:16443/getCourseById/{id}` — `components/Courses/CourseContent.js`
- `POST https://pjsofttech.com:16443/createCourseInquiry` — `components/Courses/CourseContent.js`
- `POST https://pjsofttech.com:16443/createScheme` — `components/Home/Schorlarship.js`
- `POST https://pjsofttech.com/chatbot/api/message` — `components/Chatbot/Chatbot.js` (ensure CORS allows requests from `https://www.pjsofttech.com`)

### 1.4 Server-Side Validation, Rate Limiting & Anti-Spam Protection
- Add CAPTCHA / Cloudflare Turnstile token verification on public submission routes (`/save`, `/addPartner`, `/createCourseInquiry`, `/createScheme`).
- Enforce server-side schema validation, sanitization, and IP-based rate limiting to prevent automated form spam and DB abuse.

### 1.5 Data Deletion & Marketing Email Compliance
- `components/Footer/Privacy.js` states users can request deletion or withdraw consent via `info@pjsofttech.com`. Ensure a documented backend workflow exists to fulfill deletion/access requests and record consent.
- If promotional or onboarding emails are triggered from inquiries, ensure every marketing email contains a working one-click unsubscribe mechanism.

### 1.6 Automated Backups & Monitoring
- Enable automated daily encrypted backups for all production databases (CRM leads, blogs, courses, tenant accounts) and test restore procedures before go-live.

---

## 2. Web Server & Reverse Proxy Security / Performance Tasks
*(Checklist items `#3`, `#9`, `#30`, `#36` from `seo-fixes-pjsofttech.com.md`)*

### 2.1 Disable Directory Browsing (`#3`)
Prevent directory listing on `/static/` and all public directories:
- **Apache:** `Options -Indexes`
- **Nginx:** `autoindex off;`

### 2.2 Remove / Block Exposed Sensitive Files (`#9`)
Ensure none of `wp-config.php`, `.env`, `phpinfo.php`, `.git/config`, `.sql`, `.bak`, or `.log` files exist in the web root, and explicitly deny access with `404`/`403` in Apache/Nginx rules.

### 2.3 Hide Server Software & Version Headers (`#30`)
Next.js already disables `X-Powered-By` via `poweredByHeader: false` in `next.config.mjs`. At the reverse proxy / Apache / PHP layer, disable server banner disclosure:
- **Apache:** `ServerTokens Prod` and `ServerSignature Off`
- **Nginx:** `server_tokens off;`
- **PHP (if present):** `expose_php = Off`

### 2.4 Enable HTTP/2 or HTTP/3 & Compression (`#36`, `#46`)
- Enable HTTP/2 (or HTTP/3) on the production TLS listener (`Protocols h2 http/1.1` in Apache `mod_http2` or `http2 on;` in Nginx).
- Enable gzip/Brotli compression on `text/html`, `text/css`, `application/javascript`, `application/json`, and `image/svg+xml`.

### 2.5 Domain Canonicalization & Header Preservation
- Force HTTP → HTTPS (`301`) and apex `pjsofttech.com` → `www.pjsofttech.com` (`301`) to match `canonical` tags and `sitemap.xml` (`https://www.pjsofttech.com`).
- Verify the reverse proxy passes through the security headers already configured in `next.config.mjs` (`Strict-Transport-Security`, `Content-Security-Policy`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Opener-Policy`, `Cross-Origin-Resource-Policy`) without stripping or duplicating them.

---

## 3. DNS & Webmaster Configuration Tasks
*(Checklist items `#4`, `#18`, `#51`, `#54` from `seo-fixes-pjsofttech.com.md`)*

### 3.1 Consolidate Duplicate SPF Records (`#4`)
- `pjsofttech.com` previously reported 2 separate SPF TXT records (`v=spf1 include:mailchannels.net include:spf.pjsofttech.com -all` and `v=spf1 include:mailchannels.net -all`), which mail servers treat as invalid.
- Delete the redundant record and keep **one** valid SPF TXT record listing only active mail senders.

### 3.2 Add DMARC Policy (`#18`)
- Create TXT record at `_dmarc.pjsofttech.com`:
  ```text
  v=DMARC1; p=none; rua=mailto:dmarc@pjsofttech.com
  ```
- Review DMARC reports for 2–4 weeks, then tighten to `p=quarantine` / `p=reject`. Ensure DKIM is also enabled for all outbound mailers.

### 3.3 Add DNS CAA Record (`#51`)
- Add `CAA` records on `pjsofttech.com` restricting certificate issuance to your authorized Certificate Authority (e.g. `letsencrypt.org` / `sectigo.com`).

### 3.4 Search Console & Bing Webmaster Setup (`#54`)
- Submit `https://www.pjsofttech.com/sitemap.xml` and verify `https://www.pjsofttech.com/robots.txt` in **Google Search Console**.
- Add and verify the domain in **Bing Webmaster Tools** (supports ChatGPT search & Microsoft Copilot), submit the sitemap, and enable IndexNow.

---

## Appendix: Remaining Optional Frontend / Content Cleanup Before Go-Live
*(Not backend tasks, recorded here for pre-launch sign-off)*
1. **Broken WhatsApp Country Prefix (`91`):** `components/Footer/Footer.js` (lines 481, 841) and `components/ScrollToTopButton.js` (line 26) use `https://wa.me/9923570901` / `https://wa.me/7020615206` instead of `https://wa.me/91...` (unlike `CareerPost.js`, which uses `https://wa.me/919923570901`).
2. **Legal Page Typos / Placeholders:**
   - `components/Footer/Refund.js`: contains `[sales@pjsofttech]` (missing `.com`) and bracketed placeholders (`[7 days]`, `[3-5 business days]`, `[7]`, `[9923570901]`).
   - `components/Footer/Privacy.js` & `Terms.js`: contain bracketed `[+919923570901]` and address typo `Shrukravar Peth`.
3. **Cookie Consent Banner:** `Privacy.js` discloses cookies/tracking technologies, and contact pages embed Google Maps `<iframe>`s, but no cookie consent banner gates non-essential tracking/embeds.
4. **External Stock Image Sizing & Licensing (`#44`):** `components/Home/Slideshow1.js` (line 9) loads an external Freepik `w=740` image at ~100×100, and multiple service pages link `img.freepik.com` URLs — confirm commercial attribution/licenses and resize/self-host.
5. **Secondary Route `<h1>` Hierarchy (`#2`):** `/` has `H1=1`, while secondary components left untouched have `H1=2` (`about`) or `H1=0` (`pricing`, `school-new-management-system`).
