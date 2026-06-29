# MacroMate — Launch, SEO & Monetization Guide

This is your step-by-step playbook to take the site live, get it indexed, earn AdSense approval, add affiliate income, and rank in Google. Work top to bottom.

---

## 0. What you have

A complete, fast, mobile-first static website:

```
macromate/
├── index.html              ← the macro calculator (your money page)
├── about.html              ← required trust page
├── contact.html            ← required trust page (with form)
├── privacy-policy.html     ← required for AdSense
├── terms.html              ← required for AdSense
├── ads.txt                 ← AdSense ownership file (edit after approval)
├── robots.txt              ← lets search engines crawl + finds sitemap
├── sitemap.xml             ← list of all pages for Google
├── assets/
│   ├── style.css           ← all styling
│   └── calculator.js       ← calculator logic + mobile menu
└── blog/
    ├── index.html          ← guides hub
    ├── how-to-count-macros.html
    ├── protein-intake-guide.html
    └── tdee-explained.html
```

No build step, no server, no database. It works by opening `index.html` in any browser.

---

## 1. Pick a domain name

The whole site uses the placeholder domain **macromate.app**. You can keep that idea or choose your own.

- Buy from Namecheap, Cloudflare, or Porkbun (~$10–15/year). A **paid domain markedly improves AdSense approval odds** — avoid free subdomains.
- A `.com` is best for trust; `.app`, `.io`, `.co` also work.
- **After buying, find-and-replace `www.macromate.app` with your real domain** in every file. Quick way: open the folder in a code editor (VS Code) and use "Find in Files" (Ctrl+Shift+H).

Files that contain the domain: every `.html` (canonical + Open Graph tags), `sitemap.xml`, `robots.txt`.

---

## 2. Deploy it (free hosting)

Pick one. All give free HTTPS, which AdSense requires.

**Easiest — Netlify Drop (no account skills needed):**
1. Go to app.netlify.com/drop
2. Drag the entire `macromate` folder onto the page.
3. It's live instantly on a `*.netlify.app` URL.
4. In Site settings → Domain management, add your custom domain and follow the DNS steps.

**Alternatives:** Vercel (vercel.com) or Cloudflare Pages — same idea. GitHub Pages also works if you're comfortable with Git.

After deploying, confirm `https://yourdomain/sitemap.xml` and `/robots.txt` and `/ads.txt` all load in a browser.

---

## 3. Get indexed by Google (do this on day one)

1. Create a free **Google Search Console** account (search.google.com/search-console).
2. Add your domain as a property and verify ownership (DNS TXT record or the HTML file method).
3. Submit your sitemap: in Search Console → Sitemaps → enter `sitemap.xml` → Submit.
4. Use **URL Inspection** on your homepage → "Request Indexing." Repeat for each blog post.
5. Also set up **Bing Webmaster Tools** (bing.com/webmasters) — you can import directly from Search Console in two clicks. Bing/DuckDuckGo traffic is free upside.

Indexing can take a few days to a few weeks. Don't panic if it's not instant.

---

## 4. Add Google Analytics (free traffic data)

1. Create a Google Analytics 4 property (analytics.google.com).
2. Copy your Measurement ID (looks like `G-XXXXXXX`).
3. Paste this snippet just before `</head>` in **every** HTML file (replace the ID):

```html
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXX');
</script>
```

---

## 5. Apply for Google AdSense

**You generally need real, original content and some traffic before applying.** This site already meets the structural requirements (privacy policy, terms, about, contact, original guides, HTTPS, responsive, fast). To strengthen approval:

- Let the site collect a little organic traffic first (even 10–50 visitors/day signals it's a real site).
- Ideally publish a few more articles over the first weeks (aim toward ~15–25 quality posts; 800–1,500+ words each). See the content ideas in Section 8.

**Then:**
1. Sign up at adsense.google.com with your domain.
2. AdSense gives you a verification snippet — paste it before `</head>` on every page (same spot as Analytics).
3. Wait for review (a few days to ~2 weeks).
4. **Once approved**, open `ads.txt` and replace `pub-0000000000000000` with your real publisher ID. This is important — it protects your ad revenue.

**Placing ads after approval:** the site already has reserved ad slots marked with the `ad-slot` class (homepage leaderboard + in-article, blog posts, etc.). Replace each placeholder `<div class="ad-slot">…</div>` with your AdSense ad unit code, or simply turn on **Auto Ads** in AdSense and Google fills them automatically. Don't overload pages — the current slot count is healthy.

---

## 6. Set up affiliate income

The homepage "Tools to hit your macros" section and the article callouts contain affiliate link placeholders (`href="#"` with `rel="sponsored nofollow"`).

1. **Amazon Associates** (affiliate-program.amazon.com) is the easiest start — approval requires a working site and usually a few qualifying sales within 180 days. Great fit for the food scale, protein powder, and meal-prep containers already featured.
2. Once approved, replace every `href="#"` in the product cards with your affiliate links.
3. **Higher-commission options** to add later: supplement brands (Transparent Labs, MyProtein), fitness app referral programs (e.g., macro-tracking apps), and meal-kit services — many pay far more per sale than Amazon.
4. Keep the affiliate disclosure visible (it's already on the page and in your Terms) — the FTC requires it and AdSense/Amazon expect it.

**Tip:** the calculator is the perfect funnel. People who just got their protein target are primed to buy a protein powder right below the result. You can add a small affiliate card directly under the results panel later.

---

## 7. On-page SEO (already done + how to extend)

Built in for you:
- Unique title + meta description on every page, targeting real keywords (macro calculator, TDEE, protein intake).
- Canonical tags, Open Graph/Twitter cards.
- Schema.org structured data: `WebApplication` + `FAQPage` on the homepage, `Article` on each post (helps you win rich results).
- Semantic headings, fast load (no heavy frameworks), mobile-first responsive layout.
- Internal linking between calculator ↔ articles (great for SEO and time-on-site).

When you add a new page, copy an existing one and update: `<title>`, meta description, canonical URL, the H1, and add it to `sitemap.xml`.

---

## 8. Content plan to grow traffic (your #1 growth lever)

Calculators rank, but **articles bring the search traffic** that feeds the calculator. Publish 1–2 posts a week targeting questions people already type into Google. High-value, low-competition ideas:

- "How many calories should I eat to lose weight?"
- "Macro calculator for cutting / bulking"
- "Best high-protein foods (with macros)"
- "Reverse dieting explained"
- "How to calculate macros for keto"
- "Calorie deficit: how big should it be?"
- "BMR vs TDEE: what's the difference?"
- "How to track macros while eating out"
- "Macro meal prep for beginners"

For each: write 1,000–1,500 useful words, answer the question directly near the top, link to the calculator, and add an affiliate product where it fits naturally.

---

## 9. Off-page / promotion

- Share guides in relevant Reddit communities (r/fitness, r/loseit — read each sub's self-promo rules first), Pinterest (fitness content performs very well there), and short-form video (a 30-second "how to calculate your macros" clip linking back).
- Answer macro/calorie questions on Quora with a helpful reply and a link.
- These early backlinks and referral visits accelerate Google indexing and ranking.

---

## 10. Realistic expectations

- **Weeks 1–4:** indexing, first trickle of visitors, AdSense application.
- **Months 2–4:** articles start ranking, traffic compounds, first ad + affiliate earnings (usually small).
- **Months 6–12:** with consistent content, traffic and revenue can grow meaningfully. SEO is a slow-compounding asset, not overnight income.

The single biggest predictor of success is **publishing helpful content consistently.** The tool is your hook; the content is your engine.

---

## Quick checklist

- [ ] Buy domain, find-and-replace placeholder domain in all files
- [ ] Deploy to Netlify/Vercel/Cloudflare (HTTPS on)
- [ ] Verify sitemap.xml, robots.txt, ads.txt load
- [ ] Set up Google Search Console + submit sitemap + request indexing
- [ ] Set up Bing Webmaster Tools
- [ ] Add Google Analytics snippet to every page
- [ ] Publish a few more articles, gather some traffic
- [ ] Apply for AdSense → paste verification → wait for approval
- [ ] After approval: update ads.txt with your publisher ID, place ad units
- [ ] Apply for Amazon Associates → replace affiliate placeholder links
- [ ] Keep publishing 1–2 posts/week

Good luck — you've got a solid foundation. The work now is consistency.
