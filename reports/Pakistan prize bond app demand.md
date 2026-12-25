# Pakistan prize bond app demand

Research date: 8 December 2026. Notes behind this report: `research_notes/Pakistan prize bond app demand/`.

## Summary

People already check prize bond numbers; the leading scanner app has over 1M installs. What nobody serves well is what happens **after** "you won": the six-year claim deadline, the tax taken off, where and how to claim, and what to do with old or withdrawn bonds.

The strongest plan for bondcheck is to become the trusted, Urdu-first place for Pakistani savers. That means:

- **prize bonds:** a full back-check, deadline alerts, net-of-tax amounts and a claim guide;
- **National Savings:** profit-rate alerts and a calculator;
- **daily-visit tools:** a gold calculator with alerts and the open-market vs interbank dollar spread.

Ads pay very little on Pakistani traffic, so plan on direct sponsors and a small paid alert tier, not ads alone.

Evidence quality: good on rules, tax, rates and court cases (official documents and major newspapers). Weak on search volumes, app review text and social channel sizes, because Google Trends, Google Play pages, Reddit and Facebook could not be read by the research tools. Section 8 lists what to check by hand.

---

## 1. What bondcheck has today vs what people need

| Area | bondcheck today | Gap found |
|---|---|---|
| Prize bond results | Draw results, number checker | Check against **every draw in the last 6 years**, not only recent ones |
| Saved bonds | Wallets with push alerts | Bulk series entry (e.g. 123401–123500), camera scan, CSV import, family/inherited bundles |
| After a win | Nothing | Net prize for filer/non-filer, claim deadline countdown, PB-23 claim guide |
| Premium Rs25,000/40,000 bonds | Results | Profit dates, after-tax yield, comparison with National Savings |
| Withdrawn Rs7,500–40,000 bonds | Nothing | Status page and alert if the government reopens redemption |
| Gold and silver | City and country rates | Calculator (karat, tola/gram, making charges), price alerts, history, Sarafa vs international price |
| Currency | PKR rates | Open market vs interbank spread from SBP's daily files, alerts |
| Other savings | Nothing | National Savings rates, zakat/nisab, petrol price, policy rate |

---

## 2. Prize bond holder problems, with the facts behind them

**2.1 Prizes expire after six years.**
- The rule: a prize must be claimed within six years of the draw (Prize Bond Rules 1999, Rule 15; same in the Premium rules).
- The Lahore High Court upheld it in a case reported on 1 Nov 2025. An Rs1m prize from the 15 Aug 2003 Rs1,500 draw was lost because the holder claimed a decade late.
- Bearer bond winners are never told. Nobody knows who holds the bond.
- No public figure exists for total unclaimed prize money in Pakistan. In the UK, a similar scheme had £103m unclaimed (June 2025), and the government there runs a dedicated checker.

**2.2 Claiming is confusing.**
- Steps: free form PB-23, the original bond and a CNIC copy. You can lodge it at SBP BSC offices, designated bank branches or National Savings centres, usually from 3–4 working days after the draw.
- SBP's own two FAQ documents disagree on which office pays which prize size.
- Damaged bonds use a separate form (PBL-1-A).
- No official guidance was found for lost or inherited bonds.

**2.3 Tax surprises winners.**
- Withholding is 15% for people on the Active Taxpayers List and 30% for everyone else. This was set for FY2025-26 and reported unchanged for FY2026-27 (Daily Pakistan, 6 Jul 2026).
- On an Rs1.5m prize a filer receives Rs1,275,000 and a non-filer Rs1,050,000. The difference of Rs225,000 is a strong reason to show it.
- Some sites still claim winnings are tax-free, which is wrong.

**2.4 Withdrawn bonds left people stranded.**
- The Rs7,500, 15,000, 25,000 and 40,000 bearer bonds had a final redemption deadline of 31 Dec 2024.
- In Aug 2025, Rs3.5bn (0.5%) was still not redeemed. The minister said relief "may" be considered.
- No reopening was found as of Dec 2026. These holders are mostly families who found or inherited bonds.

**2.5 Premium bonds are a yield question, not a "did I win" question.**
- Prizes and profit go automatically to the registered bank account.
- Profit was last notified at 2.92% per six months, about 5.84% a year (Apr 2025). National Savings schemes paid about 11–13% in 2026, so holders give up a lot.
- No newer rate notice was found even though the policy rate rose to 12% in Oct 2026.

**2.6 What is on sale and what is coming.**
- Paper bonds of Rs100, 200, 750 and 1,500 remain, along with the premium Rs25,000 and 40,000. Draws are quarterly per denomination.
- Digital paperless bonds (Rs500–10,000) were ordered in Mar 2025. Their launch is not confirmed.
- The 2027 draw schedule is normally published around December. Being first with it is an easy traffic win.

**2.7 Scams and "guess papers".**
- Sellers offer "100% winning" number formulas.
- PTA and the national cyber emergency team (NCERT) warned about fake prize calls and SMS in 2026. National Savings has issued no warning specific to prize bonds.
- An honest "number patterns don't work" page and a scam checklist set bondcheck apart from sites that sell guess papers.

**2.8 Halal concerns.**
- The Federal Shariat Court's 2022 riba ruling (deadline 31 Dec 2027) does not name prize bonds.
- Present scholars' views neutrally and attribute each one to a named source. Islamic alternatives exist (National Savings Sarwa account at 9.92% in Nov 2025).

---

## 3. Competitors

| Competitor | What it has | Weakness |
|---|---|---|
| **prizeinfo.net** (closest rival) | All 10 denominations, schedules 2021–2027, bulk "Power Search", wallet app with camera scan, paid Premium tier sending results on WhatsApp | English only; no stated publishing time; no source cited beyond naming SBP |
| **Pakbond** (Play) | About 1.2M installs; camera scan, offline, auto-update | Storage limits on the free tier |
| **Prize Bond 2025 / PikaSpark** (Play) | About 318–327K installs, 4.25★; 6+ years of history, auto serial generation, export | Ad-supported; last update Jul 2025 |
| **Prizeinfo Wallet** (Play) | New (Mar 2026), growing | Small so far |
| **UrduPoint, hamariweb** | Per-denomination result pages, search tool, daily gold pages | General portals; hamariweb's biggest traffic is Quran pages, not finance |
| **Gold rate apps** | 13–19K installs each | Small; one is criticised for wrong rates |
| **News sites** (ARY, Tribune, Profit, ProPakistani) | Publish every draw result, rate change and tax update as an article | Articles, not tools; no alerts |

Inference (not proven from a full survey): no competitor found combines prize bonds, gold and PKR rates in an Urdu app with alerts, and none offers claim guidance.

Note: a 2016 TechJuice article describes a "Prize Bond" app by Avialdo, which is your organisation's name. Check whether that is related.

---

## 4. Prioritised roadmap

Ranking is my judgment from the evidence above. "Effort" assumes the current Next.js + Expo codebase.

### Tier 1: build next (strong evidence, uses what bondcheck already has)

| # | Feature | Why (evidence) | Effort | Notes |
|---|---|---|---|---|
| 1 | **Six-year back-check + claim deadline alerts** | Court case shows real losses; bearer winners are never notified; no competitor does deadline alerts | Medium | Needs a complete six-year archive for all live denominations, plus withdrawn ones for draws still inside six years. The archive must be complete or the feature gives false "no win" answers. |
| 2 | **Net-of-tax prize display + claim guide** | 15%/30% split confuses users; SBP's own guidance conflicts; nobody guides past "you won" | Low | Show gross / net as filer / net as non-filer. Guide: PB-23 link, documents, which office, deadline. Cite and date every rule. |
| 3 | **Bulk series entry, CSV import, then camera scan** | The market leader is a scanner app (1M+ installs); series holders check hundreds of numbers | Medium (series, CSV) to high (scan) | Start with range entry; it is cheap. Scan can follow. |
| 4 | **National Savings rate table + change alerts + calculator** | Rates changed at least five times Nov 2025–Jul 2026; every change is national news; audience is retirees and widows who prefer Urdu | Low–medium | Data entered by hand from notifications; the official site was unreachable during research. Add premium bond yield next to it. |
| 5 | **2027 draw schedule page + calendar export** | Published around December each year; recurring search demand | Low | Do it as soon as the official schedule appears. |

### Tier 2: daily-visit tools (bring people back every day)

| # | Feature | Why | Effort | Notes |
|---|---|---|---|---|
| 6 | **Gold calculator + price alerts + history** | Gold checking is a daily habit; dedicated apps are weak; 24K moved Rs427,736 → Rs483,036 per tola in July–August 2026 | Low | Karat, tola/gram, user-entered making charges, Peshawar tola weight (12.150 g vs 11.664 g, verify). Show Sarafa rate next to the international-implied price. |
| 7 | **Open market vs interbank spread + alerts** | SBP publishes both as free daily PDFs | Low–medium | PDF file paths change; reuse the new silent-failure alerting. |
| 8 | **Zakat and nisab calculator** | Two different nisab numbers confuse users (government Rs503,529 vs market about Rs361,905 in 2026); strong Ramadan peak (next around Feb 2027) | Low | Uses bondcheck's own gold/silver rates. Include prize bonds and savings. Cite every authority; don't issue rulings. |

### Tier 3: cheap additions

| # | Feature | Why | Effort |
|---|---|---|---|
| 9 | Withdrawn bond status page + relief alert | Rs3.5bn still stranded; questions continue | Low |
| 10 | Petrol/diesel price tracker + alerts | Big national news; price went Rs263 → Rs313 in a year | Low |
| 11 | Rates dashboard (policy rate, T-bill, KIBOR, inflation) | Context for savings decisions; official SBP and statistics bureau (PBS) data | Low |
| 12 | Scam checklist + "why guess papers don't work" | Trust; sets bondcheck apart | Low |

### Not now

| Feature | Reason |
|---|---|
| Remittance comparison | High value for overseas users, but no neutral live data; high accuracy risk. A "enter the quotes you see" calculator is a possible first step. |
| PSX stocks, mutual fund NAVs | PSX forbids commercial use without a licence; MUFAP terms unknown; different audience. |
| Salary tax calculator | Crowded (Dawn, Tribune, Geo) and seasonal. Only worth it tied to the filer/non-filer prize and savings tax. |
| Crypto to PKR | Regulatory status unclear. |
| Guess papers / number predictions | Misleading and a policy risk. Never. |

---

## 5. Growth

**Audience** (DataReportal Digital 2026, data to Oct 2025): 117M internet users, 194M mobile connections, YouTube 54M, Facebook 53M, TikTok 80M adults. Traffic on a comparable site is 77% mobile.

**Search.**
- One hard number: "prize bond list 2024" had 229K monthly searches (Ahrefs, Jan 2025). A small site, nationalsavingspakistan.com, ranked #1 for it.
- Draw days create spikes, so publishing speed after a draw matters more than the number of pages.
- What works for competitors:
  - one page per denomination;
  - a search tool;
  - schedule pages;
  - a dated gold-rate page each day.
- Urdu pages and stating the source and time on every number are where a small site can beat the large portals.

**Channels to test** (no audience-size evidence found; these are inferences):
- A WhatsApp Channel posting each draw result and daily gold/dollar rates. Prizeinfo charges for WhatsApp results, which shows people want them there.
- YouTube Shorts / Facebook / TikTok clips on draw day ("Rs750 result in 30 seconds").
- An Android home-screen widget for gold and dollar rates.

**Retention.** The prize bond and National Savings features are driven by alerts, so reliable push delivery is the product. The daily visits come from gold, the dollar rate and, in Ramadan, nisab.

---

## 6. Money

- **Ads are weak in Pakistan.** ProPakistani (Feb 2025) reports CPMs fell to cents with about 20% fill. That is one source, written alongside an ad-tech pitch.
- My rough estimate (assumes 2 pages per visit and $0.3–2 per 1,000 pages):

  | Daily visits | Estimated revenue per month |
  |---|---|
  | 10k | $180–1,200 |
  | 100k | $1,800–12,000 |

  Overseas Pakistani visitors raise this.
- **Better options:**
  - Paid alert tier: WhatsApp results, unlimited wallet, no ads. Prizeinfo already sells this.
  - Local jewellers and exchange companies as sponsors of the gold and dollar pages.
  - Remittance affiliate links later, once there is overseas traffic. Terms were not found.
- **Payments.** Google Play billing in the app; JazzCash or Easypaisa on the web. No conversion data was found.
- **Policy.** Google's AdSense and Play gambling rules target buying tickets or placing bets. No Google rule names prize bond results. Risk looks low for a results-and-checker site with no gambling ads, but it is not confirmed.

---

## 7. Risks

| Risk | Mitigation |
|---|---|
| A back-check with gaps in the archive tells a winner "no win" | Show which draws were checked; block the feature until the archive is complete |
| Rules, rates and tax change and the app shows old numbers | Date and cite every figure; alert-based review when SBP/CDNS publish |
| Official sites (savings.gov.pk, sbp.org.pk) are unreliable to fetch | Store source documents; alert on failures (now done for bonds-sync) |
| Religious content offends or misleads | Attribute views to named scholars; no rulings |
| Data licensing (PSX, Sarafa association) | Skip PSX; show the source for Sarafa rates and use international spot alongside |
| Site is down (Vercel block, since 1 Dec 2026) | Move hosting first; none of this matters while the site returns HTTP 402 |

---

## 8. What to check by hand before building

1. Google Trends and Keyword Planner volumes: "gold rate today", "dollar rate", "prize bond list", per denomination and city, Urdu vs English, to size Tiers 1–2.
2. Play Store 1–3★ reviews for Pakbond, PikaSpark and Prizeinfo Wallet: the actual complaints.
3. Whether bondcheck's archive covers every draw of every denomination for the last six years.
4. Official 2027 schedule (expected this month) and any newer premium bond profit rate.
5. Current National Savings rate sheet (the official site failed TLS during research).
6. Prize bond Facebook groups and WhatsApp channels: their size and what members ask.
7. Number of bonds per series per denomination (needed for any odds calculator).
8. Whether the 2016 Avialdo "Prize Bond" app is related.

---

## Main sources

- Six-year limit and LHC case: [Express Tribune, 1 Nov 2025](https://tribune.com.pk/story/2575199/lhc-upholds-six-year-limit-on-prize-bond-claims); [SBP NPB FAQ](https://www.sbp.org.pk/sbp_bsc/PrizeBond/NationalPrizeBonds-FAQs.pdf)
- Claim form: [SBP PB-23](https://www.sbp.org.pk/assets/document/English-PB-23_1.pdf); damaged bonds [PBL-1-A](https://www.sbp.org.pk/sbp_bsc/PrizeBond/App-MutilatedDefaced-PBL-1-A.pdf)
- Tax: [Daily Pakistan, 6 Jul 2026](https://en.dailypakistan.com.pk/06-Jul-2026/prize-bond-tax-update-in-pakistan-after-budget-2026); [ProPakistani, 8 Jul 2025](https://propakistani.pk/2025/07/08/govt-increases-tax-on-prize-bond-earnings-profit-on-debt-for-both-filers-non-filers/)
- Withdrawn bonds: [SBP CMD Circular 01/2024](https://www.sbp.org.pk/circulars/cmd-circular-no-01-of-2024); [ProPakistani, 7 Aug 2025](https://propakistani.pk/2025/08/07/govt-may-give-one-last-chance-to-redeem-discontinued-prize-bonds/)
- Premium bonds: [SBP Premium Prize Bonds](https://www.sbp.org.pk/assets/document/PremiumPrizeBonds_1.pdf); [Profit, 11 Mar 2026](https://profit.pakistantoday.com.pk/2026/03/11/national-savings-announces-rs40000-premium-prize-bond-results)
- Digital bonds: [Profit, 9 Mar 2025](https://profit.pakistantoday.com.pk/2025/03/09/cdns-to-introduce-digital-prize-bonds-with-secure-paperless-system/)
- National Savings rates: [Dawn, 7 Nov 2025](https://www.dawn.com/news/1953691/govt-revises-national-savings-profit-rates); [Express Tribune, Jul 2026](https://tribune.com.pk/story/2619071/govt-cuts-profit-rates-on-savings-schemes)
- Zakat nisab 2026: [ProPakistani, 17 Feb 2026](https://propakistani.pk/2026/02/17/govt-announces-zakat-nisab-2026/)
- SBP open market rates: [4 Sep 2026 PDF](https://www.sbp.org.pk/assets/document/open-market-closing-exchange-rates-04-september-2026.pdf)
- Policy rate: [SBP, 26 Oct 2026](https://www.sbp.org.pk/assets/documents/press-release/PR-26-Oct-2026-Eng.pdf)
- PSX data licensing: [PSX data services](https://www.psx.com.pk/psx/product-and-services/data-services-vending)
- Competitors: [prizeinfo.net](https://www.prizeinfo.net); [AppGoblin PikaSpark](https://appgoblin.info/apps/com.salam.prizebond); [AppWisp Pakbond](https://appwisp.com/app/android/com.saqibsoftwares.pakbond)
- Audience: [DataReportal Digital 2026 Pakistan](https://datareportal.com/reports/digital-2026-pakistan)
- Ad rates: [ProPakistani, 10 Feb 2025](https://propakistani.pk/2025/02/10/why-publishers-are-leaving-money-on-the-table-with-basic-adsense-implementation/)
- Google policies: [AdSense online gambling](https://support.google.com/publisherpolicies/answer/10437963); [Play real-money gambling](https://support.google.com/googleplay/android-developer/answer/9877032)
