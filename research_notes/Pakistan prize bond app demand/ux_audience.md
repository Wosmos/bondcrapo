# UX and accessibility for a mass-audience Pakistani public-information site/app (BondCheck widening), as of December 2026

Method note: about 15 tool calls (web search plus one page fetch). Search results were summarised by the tool; I did not open most primary pages. Items marked "unverified" came from search snippets or my own knowledge and should be checked before being quoted. Observations of Easypaisa, JazzCash, Daraz, Careem, Dawn, Geo and Raast were not obtained (see Gaps).

## 1. Navigation and information architecture

### Takeaway
Visible navigation beats hidden navigation (NN/g), and Android guidance caps a bottom bar at 3-5 destinations. For this audience, use a 4-5 item bottom bar on the app and a home screen of large labelled tiles, with plain-word bilingual labels. Pak ID (NADRA) moved to bilingual English/Urdu labels in 2025 for rural users, which supports labelling every item in both languages.

### Cited Findings
- NN/g tested six live sites with 179 participants (Dec 2015): hidden navigation was less discoverable than visible or combination navigation; on mobile, task time was 26s hidden vs 24s combo. NN/g did not fully test visible-only on mobile. — [NN/g hidden navigation methodology](https://www.nngroup.com/articles/hidden-navigation-methodology/), [NN/g hamburger menus](https://www.nngroup.com/articles/hamburger-menus/)
- NN/g mobile guidance: prefer visible or combination navigation, give navigation a larger footprint, make it sticky. — [NN/g find navigation on mobile](https://www.nngroup.com/articles/find-navigation-mobile-even-hamburger/)
- NN/g says the hamburger icon is now widely recognised, but the 2015 study cannot say whether task times have changed since. — [NN/g hamburger icon recognizability](https://www.nngroup.com/articles/hamburger-menu-icon-recognizability/)
- Android guidance: a navigation bar holds 3-5 destinations at the same hierarchy level; Material says more than five puts tap targets too close together. — [Android Developers, navigation bar](https://developer.android.com/develop/ui/compose/components/navigation-bar), [Material bottom navigation](https://material.io/components/bottom-navigation)
- NN/g (Nielsen, 2013) on older users: avoid pull-down and hierarchical "walking" menus and moving elements; prefer static controls; avoid drastic navigation changes, because about half of seniors keep written lists of steps for frequently used sites. — [NN/g usability for seniors, 2013](https://www.nngroup.com/articles/usability-seniors-improvements/)
- NN/g low-literacy guidance: single main column, avoid multi-level flyout menus and text that moves or changes. — [NN/g writing for lower-literacy users](https://www.nngroup.com/articles/writing-for-lower-literacy-users/), [USF summary of Nielsen](https://etc.usf.edu/techease/4all/web-accessibility/writing-for-the-web-and-people-with-low-literacy/)
- Seniors used web search engines 51% more than younger users to complete tasks; seniors were forgiving-input victims (typos, hyphens in numbers). Supports having a visible search box that tolerates typos. — [NN/g 2013](https://www.nngroup.com/articles/usability-seniors-improvements/)
- Pak ID app v5.0.0 (Sept 2025): all features labelled in English and Urdu; NADRA framed this as helpful for rural users. Features include inbox-style application tracking, appointment booking, fee payment. Some App Store reviewers report server errors. — [Gulf News on Pak ID update](https://gulfnews.com/world/asia/pakistan/pakistan-id-card-services-made-easier-with-upgraded-pak-id-mobile-app-1.500268595), [TechJuice, Urdu menus added](https://www.techjuice.pk/nadra-adds-urdu-menus-to-pak-id-mobile-app-in-major-update/), [ProPakistani, Sept 2025](https://propakistani.pk/2025/09/08/nadras-pak-id-app-gets-new-features/)
- Easypaisa's public site lists bill payments for 200+ billers, mobile load, insurance, loans, savings and account upgrades. The only Easypaisa home-screen material found was third-party redesign concepts (filled home icon marks the active bottom tab), not the shipped app. — [Easypaisa site](https://easypaisa.com.pk/?p=7), [UXCel concept](https://app.uxcel.com/showcase/easypaisa-redesign-homepage-359)
- UrduPoint gold pages: per-tola and per-10-gram table, 10-day history table and a graph, with source named as Karachi Sarafa Association, plus sidebar news blocks. Hamariweb gold page: 24K/22K/21K/20K/18K grid, 24K graph, archive table, comments, disclaimer. — [UrduPoint gold page](https://www.urdupoint.com/business/24k-gold-rate-in-pakistan.html), [Hamariweb gold](https://hamariweb.com/finance/gold_rate/)

### Inferences
- Inference: the app should use a bottom bar (visible, thumb reachable, static) and the web site a visible top row or sticky bottom bar on mobile, not a hamburger-only menu. Put a hamburger only for rare items (About, Language, Privacy), always with the word "Menu".
- Inference: the 2013 "avoid redesign churn" finding matters because BondCheck is widening; keep "Prize Bonds" and "Gold" in fixed positions as new sections are added, and add new items under a "More" or inside existing tabs rather than reordering.
- Inference: with 7+ content areas (bonds, gold/silver, currency, grocery, fuel/LPG, savings rates, notices, fees) 5 bar slots are not enough; use a home-screen tile grid as the second layer, with the bar kept to 4-5 stable items.
- Inference: both Hamariweb and UrduPoint pair each rate with a history table and graph on the same page; users expect that depth, but BondCheck should show the "today" number first.

### Gaps
- No verified description of Easypaisa, JazzCash, Daraz, Careem, Dawn, Geo or Raast navigation; searches returned only redesign concepts or nothing. Someone should install these on an Android phone and screenshot them.
- Hamariweb/UrduPoint mobile ad density and ad placement not found; the Hamariweb snippet was a cached August 2026 copy.
- No Pakistan-specific test comparing bottom bar vs tile grid vs hamburger found.
- Item count: no source gives a hard limit beyond Android's 3-5 for a bar; "tile grid of 6-8" is my judgement.

## 2. Home page / dashboard for daily "today's numbers"

### Takeaway
No Pakistan-specific research found. Existing Pakistani rate pages put a dated rate table first with history below; the evidence-based direction is a single column, one main number per card, and a visible date. Details below are mostly inference.

### Cited Findings
- UrduPoint and Hamariweb lead with a current-rate table and put history and graph below it (see section 1 sources).
- NN/g low-literacy research: single-column layout reduces hunting; a rewritten site raised low-literacy task success from 46% to 82% (and from 68% to 93% for others) in the 2005 study. — [NN/g, 2005](https://www.nngroup.com/alertbox/20050314.html)
- Google's research on emerging-market design: make offline a normal state, not an error (YouTube Go). — [Google Design, Making YouTube Go](https://design.google/library/making-youtube-go)

### Inferences
- Inference: home = a stack of "today" cards (gold 24K per tola in selected city, USD buy/sell, petrol per litre, flour 20 kg), each with value, change vs yesterday in words, and a "as of" date, then tiles for the rest. Show the user's saved city, not a national average, as soon as it is chosen.
- Inference: put "My bonds" (wallet status, next draw date) at the top for returning users; it is the retention feature.
- Inference: do not auto-refresh or animate numbers; static content suits older users (NN/g 2013 avoids moving elements).

### Gaps
- No usage data on which daily numbers matter most to Pakistani users; the team's own analytics should decide the card order.

## 3. Presenting numbers and price data to non-experts

### Takeaway
Little direct evidence was found. Cards for the headline number plus a compact table for the many-item or many-city lists is my recommendation; charts should be simple 7-30 day lines with a text summary. Do not rely on red/green alone.

### Cited Findings
- UrduPoint shows per-tola and per-10-gram units side by side, with a 10-day history table and graph; Hamariweb shows each carat. — [UrduPoint](https://www.urdupoint.com/business/24k-gold-rate-in-pakistan.html), [Hamariweb](https://hamariweb.com/finance/gold_rate/)
- Pakistani market media report gains/losses as "green" and "red" (PSX coverage); PSX's own pages state no colour rule. — [Dunya News](https://dunyanews.tv/en/Business/921580-pakistan-stock-exchange-ends-in-red-investors-lose-millions), [Tribune, Jan 2026](https://tribune.com.pk/story/2578129/psx-stumbles-as-selling-pressure-mounts)
- Red-green colour blindness is common; designers pair colour with arrows, signs or shapes. Cultural reversal (red = gain) exists in East Asia; I could not confirm South Asian usage from sources (unverified, general knowledge). — search result summary above, no primary source
- WCAG 2.2 AA includes use of colour not being the only means (SC 1.4.1, part of WCAG 2.0 baseline; unverified in this search, general knowledge).
- GOV.UK Home Office guidance on limited English: short sentences averaging about 15 words, active voice, and it cannot replace testing with real users. — [Home Office content style guide](https://design.homeoffice.gov.uk/content-style-guide/designing-for-limited-english)
- NN/g 2013: forgiving input; do not penalise formatting of numbers. — [NN/g 2013](https://www.nngroup.com/articles/usability-seniors-improvements/)

### Inferences
- Inference: change indicator = arrow glyph + sign + words + amount ("Up Rs 1,200 since yesterday" / "kal se Rs 1,200 mehnga"), with colour as a third cue. In Urdu write "پچھلے ہفتے سے ۵٪ مہنگا" style phrasing (check with a native editor).
- Inference: for prices, "up" is bad for a buyer of flour and good for a holder of gold; use neutral colour (blue/dark grey) for change on essentials, and reserve green/red for gold and currency if used at all. This avoids implying judgement on grocery inflation.
- Inference: show the unit in the label ("per tola", "per 10 g", "per kg", "per litre", "per 12 kg cylinder") and put one primary unit first; tola is the Pakistani trade unit for gold.
- Inference: for 51 items x 17 cities, default to the saved city with a list of 10-15 key items, a "see all 51" link, and sort by "biggest weekly change". Comparisons: vs last week, vs last month, vs last year, as plain words.
- Inference: charts = one line, 7 / 30 / 90 day buttons, first and last value labelled, a one-sentence text summary below, and a "view as table" fallback. Avoid tooltips-only (hover-less touch).
- Inference: remember city in local storage and let the user change it from the card header; use the city name, not a dropdown of codes.
- Inference: avoid showing the full 17-city table on mobile; allow horizontal scroll only as a last resort.

### Gaps
- No Pakistan-specific study on chart comprehension, tola vs gram preference, or red/green meaning; needs user testing.
- No NN/g or Baymard article fetched on tables vs cards for price data.

## 4. Accessibility for older users and low literacy

### Takeaway
NN/g (2013) recommends at least 12 pt default text, resizable, large spaced targets, plain language; WCAG 2.2 AA minimum target is 24x24 CSS px but 44-48 px is the safer target for this audience. Pakistan's main digital barrier is literacy and digital skills (GSMA), so write at roughly a 6th-grade level and bilingual.

### Cited Findings
- Older adults (65+) were 43% slower than ages 21-55 on websites, with 55.3% task success vs 74.5%; seniors blamed themselves for problems 90% of the time vs 58% for younger users; 45% hesitated to try new things. — [NN/g 2013](https://www.nngroup.com/articles/usability-seniors-improvements/)
- NN/g 2013: default at least 12 pt; let users enlarge text; large links and buttons separated by white space; clearly different visited and unvisited link colours; clear error messages near the problem. — [NN/g 2013](https://www.nngroup.com/articles/usability-seniors-improvements/)
- NN/g tested 12 websites and 6 apps with 18 older adults in 2018-19 and published an updated article ("Usability for Older Adults: Challenges and Changes"); I did not open it. — [NN/g seniors report page](https://www.nngroup.com/reports/senior-citizens-on-the-web/)
- NN/g low literacy: such users read slowly and satisfice; Nielsen recommended a 6th-grade reading level for the home page and key sections; the 30% low-literacy estimate and 43% US figure come from 2005-era data and may not transfer to Pakistan. — [NN/g 2005](https://www.nngroup.com/alertbox/20050314.html), [NN/g writing for lower-literacy](https://www.nngroup.com/articles/writing-for-lower-literacy-users/)
- US HHS Health Literacy Online covers limited-literacy users and mobile (not opened in detail). — [health.gov](https://odphp.health.gov/healthliteracyonline/2016/what-we-know/full/)
- US National Institute on Aging "Making your website senior friendly": plain language, minimal jargon, simple layouts, clear labels. — [NIA archived tip sheet](https://webarchive.library.unt.edu/web/20120915102518/http://www.nia.nih.gov/health/publication/making-your-website-senior-friendly)
- WCAG 2.2: SC 2.5.8 Target Size (Minimum), Level AA, 24x24 CSS px unless spacing, inline, or essential exceptions; 44x44 is the AAA level (2.5.5). SC 3.2.6 Consistent Help (Level A) and SC 3.3.8 Accessible Authentication (Level AA) are new in 2.2 (one source, AbilityNet, conflicts on 3.2.6; W3C lists it). — [W3C What's new in WCAG 2.2](https://w3.org/WAI/standards-guidelines/wcag/new-in-22/), [W3C Understanding 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum)
- GSMA: Pakistan mobile internet usage gap was 52% of total population in the 2025 report (37% on an adult basis); 29% used mobile internet in 2024 with 68% smartphone adoption and 81% coverage; literacy and digital skills are the leading barrier for women and men (2026 findings); affordability and network quality limit use among existing users. Figures come from different reports and bases. — [GSMA Unlocking Pakistan's digital future, 2025](https://www.gsma.com/about-us/regions/asia-pacific/wp-content/uploads/2025/07/Unlocking-Pakistan-digital-future-FINAL.pdf), [GSMA Digital Pakistan 2030, 2026](https://www.gsma.com/about-us/regions/asia-pacific/wp-content/uploads/2026/07/Digital-Pakistan-2030-The-Next-Phase-of-Digital-Transformation-PRINT.pdf)
- W3C Urdu Layout Requirements and Gap Analysis exist; Arabic-script ascenders and descenders extend much further than Latin, so mixed-script lines need care; browsers have no way to fall back to Nastaliq rather than Naskh, rated high priority. — [W3C Urdu layout requirements](https://www.w3.org/TR/arab-ur-lreq/), [W3C Urdu gap analysis](https://www.w3.org/TR/arab-ur-gap)
- Google Fonts: Nastaliq takes more vertical space than Naskh; Google Fonts offers Noto Nastaliq Urdu (variable) and Gulzar. — [Google Fonts blog, 2023](https://fonts.googleblog.com/2023/03/why-are-there-so-few-digital-nastaliq.html)
- A Dawn opinion piece argues Naskh is more readable than Nastaliq; this is opinion, not a study. — [Dawn](https://www.dawn.com/news/1959564)

### Inferences
- Inference (targets): make tap targets at least 48 dp / 44-48 CSS px with 8 px spacing; 24 px is only the legal floor. Material's 48 figure was not verified on a current Material 3 page.
- Inference (type): body text 16-18 CSS px minimum on web (larger than NN/g's 12 pt since the screens are small and the audience is older), prices at 24-32 px bold; support browser/OS font scaling up to 200% without breaking layout (WCAG 1.4.4 and 1.4.10 reflow, general knowledge, unverified here). Nastaliq needs larger size and much more line height than Latin or Naskh: I suggest Urdu body 1.3-1.5x the Latin size and line-height roughly 2.0 for Nastaliq vs 1.6-1.8 for Naskh; these values are my estimate, not from a source, and need to be tested on real phones.
- Inference (font choice): use Nastaliq for headings and editorial text if branding wants it, but use a clear Naskh-style or low-contrast-stroke face for numbers, tables, labels and buttons, where small Nastaliq is hard to read. Consider shipping subsetted fonts only (Nastaliq fonts are heavy; check file size).
- Inference (numerals): offer one numeral set consistently; Western digits (0-9) are what prices on Pakistani sites and banknotes mostly use; do not mix Eastern Arabic-Indic and Western digits in one number. Test with users. Use thousand separators in the local style (1,23,456 vs 123,456) consistently; Pakistan commonly uses lakh/crore grouping, which is a decision to make with users.
- Inference (RTL pitfalls): mirror layout (back arrows, progress, chevrons, bottom-bar order) in Urdu; keep numbers, "Rs", and Latin brand terms in correct bidi order (use `dir="auto"`, `<bdi>`, CSS logical properties); do not mirror charts' time axis unless users expect it (inference, test); check punctuation and "Rs 1,200" ordering in mixed strings.
- Inference (WCAG 2.2 AA items that matter most here): 1.4.3 contrast (4.5:1), 1.4.1 not colour alone, 1.4.4 resize text, 1.4.10 reflow, 2.5.8 target size, 3.2.6 consistent help (same place for "Help/Contact" on every page), 3.3.8 accessible authentication (no CAPTCHA puzzles or memory tests for login; phone OTP with paste allowed), 3.1.1/3.1.2 language of page and of parts (tag Urdu with `lang="ur"`), 2.4.7 focus visible. Items other than 2.5.8, 3.2.6 and 3.3.8 are from general knowledge.
- Inference (language): short sentences (about 15 words per the Home Office guide), no financial jargon ("profit rate" fine, "yield" avoid; "draw" fine; explain "premium bond" vs "prize bond" only once). Write Urdu natively, not as a translation of English, and have an Urdu editor review.
- Inference (forms): accept spaces, hyphens, Urdu or English digits for bond numbers; show a clear message if a number is not found, naming which draw dates were checked.

### Gaps
- Google's own older-adult guidance (Android accessibility / Material accessibility pages) was not fetched; nothing here is cited from it.
- No measured readability study of Nastaliq vs Naskh on screen; no recommended line-height or size for Nastaliq (search confirmed this gap).
- No Pakistani older-adult usability study found; NN/g and NIA data are US/Western and 2005-2013 for the numbers.
- GOV.UK service manual pages on tables and numbers not opened; only plain-English reading-age guidance (9-year-old reading age) was confirmed. — [GOV.UK Writing for GOV.UK](https://www.gov.uk/guidance/content-design/writing-for-gov-uk)
- Raast app interface and language support not found.

## 5. Performance and trust on low-end Android

### Takeaway
Low-end devices are the majority in developing markets, so budget JavaScript tightly and make offline a normal state. Trust is built by a source and "as of" date on every number.

### Cited Findings
- Academic study: in 2019, low-end devices (0.5-1 GB RAM) were 57% of the market in developing regions vs 20% in developed; under low memory page load times rose about 28% and 6.3% of pages crashed. — [LUMS/CMU, SIGCOMM CCR 2020](https://web.lums.edu.pk/~zafar/sigcomm-ccr-20.pdf)
- Addy Osmani (Chrome team) guidance: 50 KB initial resource budget (PRPL-50), 30 KB JS for feature phones, lazy route chunks under about 35 KB; JS-heavy sites can take roughly six times longer to process on low-end devices. — [Addy Osmani, DEV](https://dev.to/addyosmani/loading-web-pages-fast-on-a-20-feature-phone-8h6)
- Android (Go edition) targets phones with 4 GB RAM or less; users in emerging markets avoid big app downloads because of 2G/3G or pay-per-byte plans. — [Android Go](https://developer.android.com/about/android-go), [Android Developers blog, Go optimisation, 2022](https://android-developers.googleblog.com/2022/09/optimize-for-android-go-lessons-from-google-apps-part-2.html)
- Google "framework for technology design for emerging markets" (Sambasivan et al., Interactions 2017): nine dimensions (6 C's, 3 S's) including connectivity, cost, battery; literacy addressed with strong visuals. — [Google Research](https://research.google/pubs/a-framework-for-technology-design-for-emerging-markets/)
- GSMA: network quality and data affordability limit use among existing users in Pakistan. — [GSMA 2025](https://www.gsma.com/about-us/regions/asia-pacific/wp-content/uploads/2025/07/Unlocking-Pakistan-digital-future-FINAL.pdf)
- Hamariweb carries a disclaimer that it does not guarantee data accuracy; UrduPoint names its rate source (Karachi Sarafa Association). — [Hamariweb](https://hamariweb.com/finance/gold_rate/), [UrduPoint](https://www.urdupoint.com/business/24k-gold-rate-in-pakistan.html)

### Inferences
- Inference (budgets): first load of the home page under about 150 KB transferred (HTML, CSS, JS, fonts, images), JS under about 50-100 KB compressed, one Urdu font file subset to the glyphs used; this is my target, not from a source. Avoid carousels, auto-play, web-font flash, third-party ad scripts above the numbers.
- Inference (offline): cache the last-fetched numbers (service worker on web, local DB in the app) and show "Last updated 3 Dec, 6:30 pm. You are offline." instead of an error. Prize bond wallet must open offline.
- Inference (data saving): a "light mode" with no images and small charts; send compact JSON; push alerts instead of polling; avoid autoplay media.
- Inference (trust signals): every number carries source name (for example PBS, SBP, OGRA, State Bank, National Savings, Karachi Sarafa), the date of the data and the time BondCheck fetched it; link to the official source; state plainly "not official; check with the issuer" where needed; label stale data (older than its normal refresh) in words.
- Inference (no clickbait or clutter): no "shocking" headlines, no pop-ups, ads clearly labelled and kept away from the number, no ad that looks like a button. Because the product handles money, scam-adjacent patterns (fake "winner" messages, prize bond "guaranteed number" ads) must be excluded.

### Gaps
- No Pakistan-specific page-weight data for Hamariweb, UrduPoint, or the user's current site; run Lighthouse on a throttled mid-range Android profile.
- No source on the share of Pakistani users in "data saver" mode.
- No trust study specific to Pakistani information sites found.

## 6. Visual design direction

### Takeaway
No Pakistan-specific research on visual trust was found. Based on NN/g and WCAG guidance, plain high-contrast layouts with calm colour and clear structure fit; the rest below is my inference.

### Cited Findings
- NN/g 2013: avoid moving elements and hover menus; use large, spaced links; clearly different visited link colours. — [NN/g 2013](https://www.nngroup.com/articles/usability-seniors-improvements/)
- Pakistani business media report market direction as red and green (PSX coverage); the colour convention is therefore familiar. — [Dunya News](https://dunyanews.tv/en/Business/921580-pakistan-stock-exchange-ends-in-red-investors-lose-millions)
- Google Fonts and W3C notes on Nastaliq (above) bear on visual choices for Urdu.

### Inferences
- Inference (palette): a deep green or navy primary (official, calm; green is also associated with Pakistan and finance), white/off-white background, one warm accent for key actions; text at 7:1 contrast where possible; avoid pale grey on white for secondary text.
- Inference (colour meaning): green/red only for up/down on gold, currency and savings, always with arrow plus words; use neutral colour for essential-goods prices; amber for "stale data"; do not use red for anything that is not an error or loss.
- Inference (tone): "official but friendly" = plain headline, a government-style source line, rounded buttons, simple line icons paired with a text label, no mascots or stock photos of money. Each tile uses icon plus word; icons are never the only label.
- Inference (avoid): green flag/crescent imagery that may imply government endorsement (the site is not official; a state-looking emblem is a trust and legal risk), glossy gradients, countdown timers, "win big" language, dark patterns around push permission (ask only after the user saves a bond), dense data tables on mobile, tiny Nastaliq.
- Inference (dark mode): offer it but default to light; high-contrast light theme tends to be safest for older readers (not sourced).

### Gaps
- No evidence on colour symbolism specific to Pakistani users beyond media convention; needs user testing.
- No usability test results for trust in Pakistani rate/utility sites.

## Prioritised design rules (inference, built from the findings above)

1. Put the number, its unit, its change in words and its "as of" date and source on every card. (P0)
2. Use visible navigation only: bottom bar in the app, visible tiles on home; never hamburger-only. (P0)
3. Every label is plain words in English and Urdu; icons support, never replace, text. (P0)
4. Body text at least 16 px (Urdu larger, with generous line height); tap targets at least 44-48 px; respect system font scaling. (P0)
5. Do not rely on colour: arrow + sign + words for every change. (P0)
6. First load under about 150 KB, minimal JS, subset fonts, works offline with last-known data clearly labelled. (P0)
7. Ask for city once; remember it; show it in every card header with a one-tap change. (P1)
8. Keep the top-level structure stable as sections are added; add content inside existing tabs. (P1)
9. Single column, one idea per card, sentences about 15 words, plain Urdu written by an Urdu editor. (P1)
10. Charts: simple 7/30/90 day line, labelled start and end, text summary, table fallback. (P1)
11. Handle RTL properly: mirrored layout, `lang`/`dir` attributes, consistent numerals. (P1)
12. No ads near numbers, no clickbait, no pop-ups; label stale data; do not imitate government branding. (P1)
13. Test with 5-8 real users (older, Urdu-first, low-end Android) before launch of each section. (P1)

## Recommended navigation structure (inference)

Bottom bar (app) / sticky top-or-bottom row (web mobile), 5 items, fixed order (reverse order in Urdu RTL):

| # | English label | Urdu label (check with a native editor) | Contents |
|---|---|---|---|
| 1 | Home | ہوم / مرکزی صفحہ | "Today" cards for saved city, tiles to all sections |
| 2 | Prize Bonds | پرائز بانڈ | Results, number checker, my bonds (wallet), alerts |
| 3 | Prices | قیمتیں | Gold and silver, dollar and currency, petrol and LPG, groceries |
| 4 | Savings | بچت | National Savings profit rates, (later) calculators |
| 5 | Government | سرکاری | Official notices, service fees |

Plus, in the header on every screen: a search box labelled "Search" / "تلاش", a language switch showing the word "اردو" or "English", and a city chip ("Lahore" / "لاہور"). "More" (settings, alerts, about, sources, contact) goes behind a visibly labelled "More" / "مزید" item or in the header, not as a sixth bar item.

Home page tiles (2 columns, large icon plus word), mirroring the bar's second layer: Prize Bond Results (انعامی بانڈ نتائج), Check my number (نمبر چیک کریں), My Bonds (میرے بانڈ), Gold (سونا), Dollar (ڈالر), Petrol (پیٹرول), Gas cylinder (گیس سلنڈر), Flour and groceries (آٹا اور راشن), Savings rates (بچت کے منافع), Notices (سرکاری نوٹس), Fees (سرکاری فیس).

Note: the Urdu labels are my drafts; naming (for example "انعامی بانڈ" vs "پرائز بانڈ", "قیمتیں" vs "ریٹ") should be tested with real users.
