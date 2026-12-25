# Pakistan prize bond holders and rate-checkers: unmet needs and adjacent features (as of 8 December 2026)

Scope: what prize bond holders need that "bondcheck" (draw results, number checker, saved wallets with push alerts, gold/silver per city and country, PKR rates, English and Urdu) could serve better, and which adjacent finance features have real demand.

Research method note: ~40 web searches and fetches. sbp.org.pk prize bond pages returned HTTP 403 or redirected to the SBP homepage, and savings.gov.pk failed with a TLS error ("unable to verify the first certificate"). Many official facts below therefore come from SBP PDFs surfaced in search snippets or from news reports quoting them. Google Trends and Google Play were not accessed directly. Install counts come from third-party trackers (AppBrain, AppGoblin).

---

## A1. Unclaimed prizes: size of the stock, claim deadline, how people find old wins

### Takeaway
The claim window is six years from the draw date, and the Lahore High Court upheld it in late 2025. No published Pakistani figure for total unclaimed prize money was found, so the size of the problem cannot be quantified from public sources. "Check all my old bonds against every draw from the last six years" is the clearest unmet need.

### Cited Findings
- Official rule: "Prize money can be claimed within six years from date of the relevant draw" (SBP BSC National Prize Bonds FAQ) — [SBP FAQ PDF](https://www.sbp.org.pk/sbp_bsc/PrizeBond/NationalPrizeBonds-FAQs.pdf) (snippet via search; the page itself redirected).
- The Premium Prize Bond Rules use the same six-year limit, counted from when the amount became due. After that, "the liability of Federal Government to pay such amounts shall be terminated" — [Premium Prize Bond Rules, savings.gov.pk](https://savings.gov.pk/wp-content/uploads/2024/03/Premium-Prize-Bond-Rules.pdf).
- The Lahore High Court upheld the limit; Express Tribune article dated 1 Nov 2025. A division bench headed by Justice Sultan Tanvir Ahmad dismissed an intra-court appeal against Rule 15 of the Prize Bond Rules, 1999. The bond was Rs1,500 No. D433992. It won Rs1 million in the 15 Aug 2003 draw, and the holder tried to claim nearly a decade later. The court held the rule consistent with the Public Debt Act, 1944, saying the government "cannot be expected to honour prize claims indefinitely" — [Express Tribune](https://tribune.com.pk/story/2575199/lhc-upholds-six-year-limit-on-prize-bond-claims).
- Bearer principle: whoever holds the bond is its owner and can claim the prize — [SBP FAQ PDF](https://www.sbp.org.pk/sbp_bsc/PrizeBond/NationalPrizeBonds-FAQs.pdf) (via search snippet).
- No source found that gives total unclaimed prize money for Pakistani prize bonds. A 2022 Zameen piece says people still hold "billions" in prize bonds. That refers to unencashed withdrawn bonds, not unclaimed prizes — [Zameen](https://www.zameen.com/news/prize-bonds-enchantment-march-2022.html).
- UK comparison only (a different product): NS&I reported more than 2.5 million unclaimed Premium Bond prizes worth over £103m as of June 2025, and NS&I runs a dedicated prize checker for them — [NS&I press release](https://www.nsandi.com/about-us/press-releases/2025/166m-reunited-over-52000-nsi-accounts-past-year); [MoneySavingExpert](https://www.moneysavingexpert.com/news/2025/09/premium-bonds-forgotten-prizes/).

### Inferences
- A "six-year back-check" feature is the most direct answer to this pain. It would check every saved bond against every draw in the last six years and show a countdown to each prize's claim deadline ("expires 15 Dec 2032"). It needs a complete six-year archive of winning lists for every live denomination: Rs100, 200, 750, 1,500, and the premium Rs25,000 and Rs40,000. Prizes on withdrawn bearer denominations from draws up to 2019–2021 are still inside six years until about 2025–2027, so those archives matter too.
- The LHC case shows that real losses happen (Rs1m lost). That supports a "your prize expires soon" push alert as a retention and trust feature.
- For bearer bonds, winners are not notified, because there is no registered holder. The app is the only notification channel for those users. Premium bonds pay automatically to the registered account (see A5).

### Gaps
- Size of unclaimed prize money in Pakistan: no SBP, CDNS or news figure found. A Right-to-Information request to CDNS or SBP BSC, or a National Assembly question, would be needed.
- Whether expired prize money returns to the treasury or is published anywhere: not found.

---

## A2. Claim process in 2026: steps, forms, documents, where, how long, complaints

### Takeaway
Claims use free form PB-23 plus the original bond and a CNIC copy. They can be lodged at SBP BSC field offices, designated commercial bank branches and National Savings Centres, usually from 3–4 working days after the draw. SBP's own FAQs disagree on which channel pays which prize size, and that inconsistency is itself a user pain point.

### Cited Findings
- The claim form PB-23 is free. It is available on the SBP website and at SBP BSC counters — [SBP form PB-23](https://www.sbp.org.pk/assets/document/English-PB-23_1.pdf); [SBP forms page](https://www.sbp.org.pk/our-subsidiaries/sbp-bsc/national-prize-bonds-forms).
- Where to lodge: "any SBP BSC field office, designated commercial bank branches and National Saving Centers". One SBP FAQ table limits National Savings Centres to the smallest prizes, while another says all prize claims are paid at SBP BSC counters. These conflict — [SBP BSC Prize Bonds FAQ](https://www.sbp.org.pk/sbp_bsc/SBPBSC-PrizeBonds-FAQs.pdf); [SBP NPB FAQ](https://www.sbp.org.pk/sbp_bsc/PrizeBond/NationalPrizeBonds-FAQs.pdf) (both via search snippet).
- Documents: signed claim form, the original bond, and a copy of a valid CNIC. The full list could not be retrieved — same SBP FAQs (via snippet).
- Timing: a claim can usually be lodged 3–4 working days after the draw. Delays can arise while the bond's genuineness is verified — SBP FAQ (via snippet).
- Damaged bonds: there is an application form for mutilated or defaced prize bonds (PBL-1-A) — [SBP PBL-1-A](https://www.sbp.org.pk/sbp_bsc/PrizeBond/App-MutilatedDefaced-PBL-1-A.pdf). Claims on damaged bonds are "subject to clearance under rules" (SBP FAQ via snippet).
- Purchase and encashment procedure document: [SBP NPB Purchase/Encashment](https://www.sbp.org.pk/sbp_bsc/PrizeBond/NPB-PurchaseEncashment.pdf) (not read in full).
- Geo explainer on claiming prize money (older; date not confirmed) — [Geo](https://www.geo.tv/latest/248783-how-to-claim-your-prize-bond-money-here-is-what-you-need-to-know).
- User anecdote thread on claiming at SBP (PakWheels forum; not read) — [PakWheels](https://pakwheels.com/forums/t/how-to-claim-prize-bond-state-bank-of-pakistan/813576).

### Inferences
- A "how to claim" wizard would close a real gap. Given the winning denomination, prize and city, it would show the right channel, a pre-filled PB-23 to print, the document checklist, the tax to expect (A3) and the deadline (A1), with the nearest SBP BSC office or NSC. No competitor found offers this; checker apps stop at "you won".
- The disagreement between SBP FAQs over which channel pays which amount is a reason to cite the source and date on every claim instruction, and to show a "rules may change — confirm at counter" note.

### Gaps
- Current per-channel payout limits (NSC vs bank vs SBP BSC) as of 2026: the official pages were unreachable (403).
- Real processing times and common complaints (bank branches refusing, verification delays): no 2024–2026 news coverage or forum threads were retrieved. Needs a manual read of Facebook groups and PakWheels/Reddit threads.
- Lost bonds: for bearer bonds there is presumably no replacement, since the holder is the owner, but no official statement was retrieved.
- Legal-heir claims for a deceased holder's prize: no source retrieved.

---

## A3. Tax on winnings (filers vs non-filers)

### Takeaway
Withholding on prize bond prizes is 15% for people on the Active Taxpayers List (ATL) and 30% for non-ATL. This was set for FY2025-26 and reported unchanged for FY2026-27. Premium bond six-monthly profit is taxed at the same 15/30 split. Users see net amounts that differ from the headline prize, so a net-prize display is useful.

### Cited Findings
- FY2025-26: section 156 (prizes and winnings) withholding is 15% for ATL and 30% for non-ATL. The same split applies to profit on debt under section 151 — [ProPakistani, 8 Jul 2025](https://propakistani.pk/2025/07/08/govt-increases-tax-on-prize-bond-earnings-profit-on-debt-for-both-filers-non-filers/); CDNS confirmed new withholding rates from 1 Jul 2025 — [Profit/Pakistan Today](https://profit.pakistantoday.com.pk/?p=203245).
- Conflict: ProPakistani says the 15% filer rate on prizes had been in place "since many years" with no change in budget 2025-26, while ARY and others headlined the 2025 rates as an increase — [ProPakistani](https://propakistani.pk/2025/07/08/govt-increases-tax-on-prize-bond-earnings-profit-on-debt-for-both-filers-non-filers/); [ARY](https://arynews.tv/prize-bond-tax-rates-update-2025). Older background: withholding for non-filers was raised to 25% in an earlier year — [The News](https://thenews.com.pk/print/207050-Withholding-tax-on-prize-bonds-increased-to-25pc-for-non-filers).
- FY2026-27 (article dated 6 Jul 2026): filers "will continue to pay 15%", and non-filers face 30%. "No additional tax burden" was imposed. Worked example on a Rs1,500,000 first prize: a filer pays Rs225,000 and receives Rs1,275,000; a non-filer pays Rs450,000 and receives Rs1,050,000 — [Daily Pakistan](https://en.dailypakistan.com.pk/06-Jul-2026/prize-bond-tax-update-in-pakistan-after-budget-2026).
- Premium Prize Bonds: 15% (ATL) and 30% (non-ATL) apply to both prize money and six-monthly profit (Finance Act 2025). Investment and profit are exempt from compulsory Zakat — [SBP Premium Prize Bond FAQ](https://www.sbp.org.pk/sbp_bsc/prizebond/premium/faqs.pdf) (via snippet).
- No tax is deducted on conversion or encashment of withdrawn bonds at face value — [SBP FAQ on Rs40,000 bonds](https://www.sbp.org.pk/assets/document/FAQs-PBs_-Forty-Thousand-English_1.pdf) (via snippet).
- Misinformation exists: a property-portal guide (Graana) says winnings are tax-free, which contradicts the official position — [Graana](https://graana.com/blog/all-you-need-to-know-about-prize-bonds-in-pakistan).

### Inferences
- Show "gross / net if filer / net if non-filer" on every win result, and let users set their own ATL status. The gap is Rs225,000 on a Rs1.5m prize, which is large enough to motivate a user to become a filer. An ATL-status link (see B5) fits naturally on the win screen.
- Whether the withholding is a final tax was not confirmed. Avoid stating that in the app.

### Gaps
- Whether section 156 withholding is final or adjustable for prize bonds in FY2026-27: not confirmed.
- The exact Finance Act 2026 text: not retrieved; reliance is on news reports.

---

## A4. Withdrawn bearer bonds (Rs7,500, 15,000, 25,000, 40,000)

### Takeaway
The last confirmed deadline for encashment, conversion or replacement was 31 Dec 2024 (grace to 2 Jan 2025). Banks had to surrender the bonds to SBP BSC by 31 Jan 2025. As of August 2025 about Rs3.5bn (0.5%) was still unredeemed, and the government said it "may consider" relief. No 2026 reopening was found. Holders of these bonds are a stranded group with an unanswered question.

### Cited Findings
- Withdrawal dates: Rs40,000 bearer (2019), Rs25,000, Rs15,000 and Rs7,500 (2020–2021). Reports tie the withdrawals to FATF and anti-money-laundering commitments — [Dawn, Rs7,500 withdrawn](https://www.dawn.com/news/1621116/rs7500-denomination-prize-bonds-withdrawn); [The News, Rs15,000/7,500 discontinued](https://thenews.com.pk/latest/828010-govt-announces-discontinuation-of-rs15000-and-rs7500-bonds); FATF link per [ProPakistani, Aug 2025](https://propakistani.pk/2025/08/07/govt-may-give-one-last-chance-to-redeem-discontinued-prize-bonds/).
- Latest deadline: the Finance Division extended the last date for encashment, replacement and conversion of all four denominations to 31 Dec 2024. Banks had to surrender collected bonds to SBP BSC by 31 Jan 2025 — [SBP CMD Circular No. 01 of 2024](https://www.sbp.org.pk/circulars/cmd-circular-no-01-of-2024); [SBP CMD 2024 C1](https://www.sbp.org.pk/CMD/2024/C1.pdf); [The News, last date](https://thenews.com.pk/latest/1061705-sbp-announces-last-date-for-encashment-of-prize-bonds).
- Earlier "final" extension to 30 Jun 2023 — [SBP press release, 1 Jun 2023](https://www.sbp.org.pk/press/2023/Pr-01-Jun-2023.pdf). This shows a history of repeated extensions.
- Options were: convert to registered Premium Prize Bonds (Rs25,000/40,000), switch to Special or Defence Savings Certificates, or encash at face value into a bank account. No cash over the counter. No draws are held for withdrawn denominations — [SBP FAQ, Rs40,000](https://www.sbp.org.pk/assets/document/FAQs-PBs_-Forty-Thousand-English_1.pdf) (via snippet).
- August 2025: Minister of State for Finance Bilal Azhar Kiyani told the National Assembly that Rs738.5bn of Rs742bn had been redeemed, leaving about Rs3.5bn (0.5%). "If a significant number of verifiable applications are received, we may consider appropriate relief measures" — [Profit/Pakistan Today](https://profit.pakistantoday.com.pk/?p=208323); [APP](https://www.app.com.pk/?p=1044987); [ProPakistani](https://propakistani.pk/2025/08/07/govt-may-give-one-last-chance-to-redeem-discontinued-prize-bonds/).
- No 2026 notification reopening the window was found in searches (December 2026).

### Inferences
- Many holders will be families who found these bonds at home, often inherited. A "my Rs40,000 bond — what now?" page should give the status as of a date and track any relief notification. A push alert if relief is announced would be valuable. Prize claims from pre-withdrawal draws may still be inside the six-year window (A1), so checking old draws for these denominations still has value.
- Flag: the status may have changed after Aug 2025. Re-verify against SBP circulars before shipping copy.

### Gaps
- Any 2026 Finance Division or SBP notification on relief for remaining holders: none found. sbp.org.pk notice pages returned 403.

---

## A5. Premium (registered) Rs25,000 and Rs40,000 bonds

### Takeaway
Premium Prize Bonds are registered to a CNIC and bank account. They pay a six-monthly profit at a federally notified rate, about 5.84% a year at the last notification found (April 2025). They also enter quarterly draws, with an Rs80m first prize on the Rs40,000 bond, credited automatically to the registered account. The common user questions are the current profit rate, when it is paid, the after-tax yield, and whether "my bond won" when payment is automatic.

### Cited Findings
- Profit rate: a Finance Division notification dated 8 Apr 2025 set a biannual rate of 2.92% (about 5.84% a year) for bonds issued from 10 Mar 2025. It applies to biannual profit due after 9 Sep 2025, "till further notification" — [SBP Premium Prize Bonds document](https://www.sbp.org.pk/assets/document/PremiumPrizeBonds_1.pdf); [SBP PremiumPrizeBonds.pdf](https://www.sbp.org.pk/sbp_bsc/PrizeBond/PremiumPrizeBonds.pdf) (via snippet).
- Earlier rates: 1.86% biannual (Sep 2021 issues) and 5.70% biannual (issued from 10 Sep 2023, paid after 9 Mar 2024) — [SBP CMD 2022 C1](https://www.sbp.org.pk/cmd/2022/C1.pdf) and same SBP documents (via snippet). Whether rates apply per issue cohort or to all outstanding bonds was not confirmed.
- Draws are quarterly in March, June, September and December, around the 10th. The 10 Mar 2026 Rs40,000 draw paid an Rs80,000,000 first prize to bond 367558 — [Profit/Pakistan Today, 11 Mar 2026](https://profit.pakistantoday.com.pk/2026/03/11/national-savings-announces-rs40000-premium-prize-bond-results); [ARY](https://arynews.tv/rs-40000-prize-bond-march-2026-winners-announced-check-complete-list-of-winners). The June 2026 draw was on 10 Jun in Muzaffarabad — [ARY June 2026](https://arynews.tv/rs-40000-prize-bond-draw-for-june-2026-announced).
- Prize money and profit are credited automatically to the bank account registered at purchase — [Profit/Pakistan Today](https://profit.pakistantoday.com.pk/2026/03/11/national-savings-announces-rs40000-premium-prize-bond-results).
- Tax is 15/30 on both prize and profit, and the bonds are exempt from compulsory Zakat (A3).
- Bank-published FAQ on Premium Prize Bonds (First Women Bank) — [FWBL FAQ](https://fwbl.com.pk/storage/2022/02/FAQs-PPBs-min.pdf) (not read).

### Inferences
- The premium-bond value for an app is not "did I win" but a yield view. It would show profit dates (March/September, aligned to the 10th), the expected six-monthly profit net of tax, and a comparison against National Savings rates. At about 5.84% gross against NSS schemes at roughly 11–13% (B3), the opportunity cost is large. That is useful, neutral information that no checker app provides.
- Even with automatic payment, users still want confirmation, so wallet alerts for premium draws still make sense.

### Gaps
- The Rs25,000 premium bond prize structure for 2026: not retrieved.
- Whether a newer profit-rate notification exists after April 2025, given the policy rate rose to 12% in Oct 2026 (B6): not found.
- Exact purchase channels in 2026 (which banks, whether online through Raast or bank apps): not confirmed.

---

## A6. Denominations on sale, prize structure, 2026–2027 schedule, policy changes (digital bonds, further withdrawals)

### Takeaway
Paper bearer bonds of Rs100, Rs200, Rs750 and Rs1,500 remain, alongside the registered Rs25,000 and Rs40,000 premium bonds. Draws are quarterly per denomination. Digital (paperless, registered) bonds in Rs500–10,000 were directed in March 2025, but no reliable source confirms a retail launch by December 2026.

### Cited Findings
- 2026 schedule as reported by TechJuice (secondary source, not verified on an official site):
  - Rs1,500: 16 Feb (Lahore), 15 May (Sialkot), 17 Aug (Faisalabad), 16 Nov (Hyderabad).
  - Rs750: 15 Jan (Peshawar), 15 Apr (Quetta), 15 Jul (Lahore), 15 Oct (Rawalpindi).
  - Rs200: 16 Mar (Faisalabad), 15 Jun (Karachi), 15 Sep (Muzaffarabad), 15 Dec (Peshawar).
  - Rs100: 16 Feb (Karachi), 15 May (Hyderabad), 17 Aug (Multan), 16 Nov (Faisalabad).
  - Premium Rs40,000: 10 Mar, 10 Jun, 10 Sep (December not in snippet).
  - A draw that falls on a public holiday moves to the next working day.
  - Source: [TechJuice](https://www.techjuice.pk/?p=209372).
- Prize structures, from 2025 draws:
  - Rs750: Rs1.5m first prize (1 winner), Rs500,000 second (3), Rs9,300 third (1,696) — [Express Tribune, Apr 2025](https://tribune.com.pk/story/2539977/rs750-prize-bond-draw-april-2025-results-complete-winners-list).
  - Rs1,500: Rs3m first, Rs1m second, Rs18,500 third (1,696 winners per Tribune; ARY says 1,600 — conflict) — [Express Tribune, Nov 2025](https://tribune.com.pk/story/2578004/rs1500-prize-bond-draw-winners-for-november-2025-announced); [ARY](https://arynews.tv/rs1500-prize-bond-draw-in-pakistan-update-august-2025).
  - Rs200: Rs750,000 first, Rs250,000 second (count varies by source), Rs1,250 third — [ARY](https://arynews.tv/rs-1500-prize-bond-draw-announced/) (via snippet).
  - Rs100: third prize Rs1,000 per UrduPoint; first and second prizes not confirmed — [UrduPoint](https://www.urdupoint.com/business/prize-bonds/1500-draw-result.html).
  - Rs40,000 premium: Rs80m first prize (A5).
  - Official prize table: [SBP BondsPrize.pdf](https://www.sbp.org.pk/sbp_bsc/PrizeBond/BondsPrize.pdf) (not read).
- Eligibility: only bonds bought a set period before a draw qualify for it. The SBP FAQ snippet says "two months prior". Treat as unverified wording — [SBP FAQ](https://www.sbp.org.pk/sbp_bsc/PrizeBond/NationalPrizeBonds-FAQs.pdf).
- Digital bonds: in March 2025 the Finance Division directed CDNS to launch paperless, registered digital prize bonds in Rs500, 1,000, 5,000 and 10,000 denominations, bought and redeemed through an app linked to a bank or CDNS account, for buyers aged 18+. Prizes would be taxable and Zakat-exempt — [Profit/Pakistan Today, 9 Mar 2025](https://profit.pakistantoday.com.pk/2025/03/09/cdns-to-introduce-digital-prize-bonds-with-secure-paperless-system/). A Pakistan Observer explainer on buying digital bonds through an app exists — [Pakistan Observer](https://pakobserver.net/how-to-buy-digital-prize-bonds-your-guide-to-new-app-system). Low-quality sites claim an April 2026 rollout, while another says it is not live for retail. Not confirmed — [prizebondly](https://prizebondly.com/blog/digital-prize-bonds-pakistan-explained); [pakbonds](https://pakbonds.com/blog/registered-vs-bearer).
- No fixed date announced for phasing out the remaining paper denominations (secondary source) — [pakbonds](https://pakbonds.com/blog/registered-vs-bearer).
- No source found linking prize bond changes to IMF programme conditions in 2026.

### Inferences
- If digital bonds launch, holders will be CNIC-registered and paid automatically, as with premium bonds. Checker demand for those would fall, while demand for yield, profit and claim guidance rises. Removing the remaining paper bearer denominations would create another stranded-bond wave like A4, which is another occasion for alerts.
- The 2027 schedule is normally published around December. Being first with a 2027 calendar (an .ics export or calendar sync) is a low-cost acquisition hook.

### Gaps
- Official 2027 draw schedule: not found (likely due in December 2026).
- Official confirmation of the digital bond launch status: not found.
- Official full prize tables for Rs100 and Rs25,000.

---

## A7. Scams: guess papers, paid "lucky number" formulas, fake winning calls and SMS, fake apps

### Takeaway
Guess papers and "100% winning trick" sellers exist, but no prize-bond-specific scam warning from National Savings or SBP was found. Government warnings (PTA, NCERT, Cabinet Division) cover fake prize calls and SMS generally. Unofficial apps disclaim any affiliation with SBP or National Savings.

### Cited Findings
- Guess papers: people sell them online claiming a "100% winning trick" based on past numbers. Guides say "there is no formula… just luck matters" — summarised from [Graana](https://graana.com/blog/all-you-need-to-know-about-prize-bonds-in-pakistan) and [ARY explainer](https://arynews.tv/prize-bonds-pakistan-all-you-need-to-know/) (via search summary; exact quote attribution not confirmed).
- Fake prize SMS: in August 2026 National CERT flagged a fake "Rs13,000 cash prize" SMS and WhatsApp scam using Independence Day as a hook; NCCIA also warned about it — [ProPakistani, 17 Aug 2026](https://propakistani.pk/2026/08/17/fake-rs-13000-cash-prize-scam-targeted-citizens-on-independence-day/); [ARY](https://arynews.tv/rs-13000-cash-prize-scam-warning-issued).
- PTA warned (Feb 2026) about rising scam calls claiming prize winnings to obtain links or personal details — [ProPakistani](https://propakistani.pk/2026/02/06/pta-warns-public-against-rising-scam-calls-and-online-fraud/amp/). A Cabinet Division advisory calls lottery and prize SMS bogus — [ProPakistani, Oct 2023](https://propakistani.pk/2023/10/06/cabinet-division-issues-advisory-against-banking-and-financial-scams/).
- Forged bonds: National Savings directed field offices to refer depositors of forged national bonds to police (Rawalpindi and Chakwal, 2021) — [ProPakistani](https://propakistani.pk/2021/12/27/depositors-of-forged-national-bonds-to-face-legal-action/).
- Unofficial apps: an iOS listing states it is "not affiliated with the State Bank of Pakistan or National Savings Pakistan" — [App Store, Prize Bond Checker – Pakistan](https://apps.apple.com/us/app/id6758575814).

### Inferences
- An in-app "scam check" panel would build trust and fit the Urdu audience. It would say: real wins are never announced by phone call; bearer winners must lodge PB-23 themselves; premium winners are paid to their registered account; nobody needs your OTP or CNIC photo. Avoid publishing "guess papers" or number patterns. A "why number patterns don't work" explainer, showing that draws are random and past results do not predict future ones, differentiates from sites that monetise guess papers.
- Legal and reputational risk: showing guess-paper content could be read as promoting gambling-like behaviour. Avoid it.

### Gaps
- No NS or SBP prize-bond-specific scam advisory was found. Facebook and YouTube scam patterns ("pay a fee to release your prize") were not documented in sources retrieved.
- Fake prize bond apps on Google Play: no reporting found.

---

## A8. Practical problems: many bonds or series, old draws, damaged, lost or inherited bonds, Shariah views, odds vs savings certificates

### Takeaway
Bulk and series entry, six-year back-checks, damaged-bond procedure, inherited-bond guidance and an honest odds and expected-return comparison are all under-served. Shariah status is contested. The 2022 Federal Shariat Court riba ruling (deadline Dec 2027) does not address prize bonds specifically in the sources found.

### Cited Findings
- Odds example: holding a full series of 5,000 Rs100 bonds gives a 6.01% chance of winning any prize, per a business outlet (methodology not given; treat as illustrative) — [Profit/Pakistan Today, 2021](https://profit.pakistantoday.com.pk/2021/08/01/all-you-need-to-know-about-government-prize-bonds).
- Bonds are described as "a lottery ticket where you don't lose principal". Returns are not guaranteed — [Profit/Pakistan Today](https://profit.pakistantoday.com.pk/2021/08/01/all-you-need-to-know-about-government-prize-bonds); [Graana](https://graana.com/blog/all-you-need-to-know-about-prize-bonds-in-pakistan).
- Mutilated or defaced bonds have a dedicated application (PBL-1-A) — [SBP](https://www.sbp.org.pk/sbp_bsc/PrizeBond/App-MutilatedDefaced-PBL-1-A.pdf).
- Shariah: the Federal Shariat Court (28 Apr 2022) declared interest-based banking and laws using "interest" to be riba, including government borrowing at interest, and set 31 Dec 2027 for an interest-free system. Prize bonds are not specifically addressed in sources retrieved — [Dawn](https://www.dawn.com/news/1687237/federal-shariat-court-declares-interest-based-banking-system-against-sharia); [FSC judgment PDF](https://www.federalshariatcourt.gov.pk/Judgments/S-P%2030-L1991%20Riba%20Case-28.04.2022.pdf); [Wikipedia summary](https://en.wikipedia.org/wiki/Federal_Shariah_Court_verdict_on_interest_system_in_Pakistan).
- Islamic alternatives inside National Savings exist: the Sarwa (also spelled Serwa) Islamic Term Account was at 9.92% from 4 Nov 2025 — [Dawn, 7 Nov 2025](https://www.dawn.com/news/1953691/govt-revises-national-savings-profit-rates).
- Expected return: premium bonds pay about 5.84% a year in profit (A5), against National Savings at roughly 11–13% in 2026 (B3). Ordinary bearer bonds pay no profit, so the only return is the chance of a prize.

### Inferences
- Bulk features that matter:
  - series range entry (e.g. 123401–123500);
  - camera or OCR scan of bond serials (the competitor "Prize Bond Scanner – Pakbond" has 1M+ installs, so scanning is a proven want; see B-ranking);
  - CSV import;
  - a family or inherited-bundle mode, with separate wallets per owner and a CNIC-free label.
- An "expected value" calculator would be honest and distinctive. It would compute, per denomination, total prize money per draw ÷ bonds in series × draws per year, net of 15/30 tax, and compare it with NSS rates. It needs series-size data, which was not found.
- Shariah content should present views neutrally: some scholars consider prize bonds impermissible (lottery or riba-like), others permit them. No sourced fatwas were retrieved, so attribute any view to a named scholar or institution if added.

### Gaps
- Number of bonds per series and the number of series per denomination (needed for odds): not retrieved.
- Named fatwas (e.g. Darul Uloom Karachi, Jamia Binoria) on prize bonds: not retrieved.
- Inheritance procedure for bearer bonds and premium bonds: not retrieved.

---

## A9. Recurring questions on Reddit, Quora, Facebook, YouTube and Urdu forums

### Takeaway
Direct forum and social threads could not be retrieved in this run. From the news and FAQ material, the recurring questions are: did I win (including old draws), how much after tax, how and where to claim, what to do with withdrawn Rs40,000 bonds, the premium profit rate, guess papers, and whether prize bonds are halal.

### Cited Findings
- Questions the SBP FAQs treat as frequent: claim period, where to claim, documents, damaged bonds, withdrawn-bond options, tax — [SBP NPB FAQ](https://www.sbp.org.pk/sbp_bsc/PrizeBond/NationalPrizeBonds-FAQs.pdf); [SBP Rs40,000 FAQ](https://www.sbp.org.pk/assets/document/FAQs-PBs_-Forty-Thousand-English_1.pdf).
- News outlets repeatedly publish per-draw "complete winners list", "tax rates" and "schedule" articles, which signals sustained search demand for those queries — e.g. [Express Tribune](https://tribune.com.pk/story/2572711/rs750-prize-bond-draw-october-2025-results-complete-winners-list); [ARY](https://arynews.tv/rs1500-prize-bond-draw-in-pakistan-update-august-2025); [Daily Pakistan](https://en.dailypakistan.com.pk/06-Jul-2026/prize-bond-tax-update-in-pakistan-after-budget-2026).
- PakWheels forum thread on claiming at SBP — [PakWheels](https://pakwheels.com/forums/t/how-to-claim-prize-bond-state-bank-of-pakistan/813576).

### Inferences
- The news-article pattern (winners list, tax, schedule, profit rates) mirrors search demand. Each is a candidate for an evergreen, dated page in English and Urdu.

### Gaps
- Reddit (r/pakistan, r/PakistaniFinance), Quora, Facebook group and YouTube comment mining was not done. Search returned no Reddit threads. Needs manual review or a dedicated scrape.

---

## B1. Gold tools: tola/gram/karat calculator, making charges, zakat on gold, history, alerts, Sarafa vs international

### Takeaway
Gold price checking is a daily habit in Pakistan, and rates moved sharply in 2026 (Rs427,736 to Rs483,036 per tola, July to August). Dedicated gold apps are small (13–19K installs), so demand is served mainly by news sites. A calculator with karat, making charges and the regional tola difference, plus price alerts, is a low-cost extension of bondcheck's existing gold rates.

### Cited Findings
- Prices: 24K at Rs483,036 per tola on 28 Aug 2026 (All Pakistan Sarafa Gems and Jewellers Association, via ARY) — [ARY](https://arynews.tv/gold-prices-today-in-pakistan). 24K opening at Rs427,736 per tola on 27 Jul 2026 — [Pakistan Observer](https://pakobserver.net/?p=767318). December 2026 rate not retrieved.
- Competitor apps (third-party estimates):
  - "Pakistan Gold Rate" (INCPak) about 18.7K installs, trending down — [AppGoblin](https://appgoblin.info/apps/com.pak.goldrate).
  - "Gold Rate Pakistan" about 13.2K installs — [AppGoblin](https://appgoblin.info/apps/io.kodular.samiu8336.Gold_Rate_Pakistan).
  - "Pakistan Daily Gold Price" criticised for inaccurate, un-updated rates — [chrome-stats](https://chrome-stats.com/d/org.ksmobileapps.GoldPakistan).
- Tola definition: INCPak says Peshawar uses 1 tola = 12.150 g against 11.664 g elsewhere (single source; verify) — [INCPak](https://beta.incpak.com/business/gold-rate-pakistan-app-relaunched-now-available-on-play-store).
- Zakat on gold uses the nisab of 7.5 tola gold or 52.5 tola silver. Government bank-deduction nisab is set on the silver basis (B4) — [Pakistan Observer](https://pakobserver.net/per-tola-gold-silver-zakat-rates-in-pakistan-for-ramadan-2026/).

### Inferences
- Demand: high and daily, but not concentrated in apps, which suggests users get rates from news and WhatsApp. Bondcheck's existing city rates plus a calculator and threshold alerts ("tell me when 24K < Rs450,000") would drive repeat visits.
- Data: the Sarafa association rate is published through media. There is no official API. Scraping media or the association carries accuracy risk, and city rates differ. Show the source and timestamp, and show the international-spot-implied PKR price next to the Sarafa rate. The premium or discount between them is a distinctive data point.
- Making charges vary by jeweller (typically quoted per tola or as a %). Let users enter their own rather than publishing rates (accuracy and legal risk).
- Build difficulty: low (calculator, alerts on existing data); history charts need stored daily snapshots.

### Gaps
- Google Trends interest for "gold rate" vs "prize bond" in Pakistan: not accessed.
- Sarafa association data licensing: not found.
- Official Peshawar tola weight: only a single secondary source.

---

## B2. Currency: open market vs interbank vs bank rates, remittance comparison, alerts, converter

### Takeaway
SBP publishes official daily PDFs of ECAP open-market closing rates and of interbank M2M revaluation rates, which are good free sources. Remittance comparison for overseas Pakistanis is served mostly by provider-authored blogs and aggregators (Monito, Finder). The World Bank corridor data is stale (late 2024), so there is room for a neutral PKR-specific comparison, though it is costly to build.

### Cited Findings
- Official open-market data: SBP hosts ECAP open-market closing rate PDFs. On 4 Sep 2026 USD was 278.29 buying and 279.15 selling. On 28 Aug 2026 it was 278.30 and 279.23 — [SBP 4 Sep 2026](https://www.sbp.org.pk/assets/document/open-market-closing-exchange-rates-04-september-2026.pdf); [SBP 28 Aug 2026](https://www.sbp.org.pk/assets/document/open-market-closing-exchange-rates-28-august-2026.pdf). Older ECAP archive: [SBP ECAP 2025](https://www.sbp.org.pk/ecodata/rates/ECAP/2025/Apr/03-Apr-25.pdf).
- Interbank: SBP publishes daily M2M revaluation rate PDFs (e.g. 22 Jun 2026) — [SBP M2M](https://www.sbp.org.pk/ecodata/rates/m2m/2026/Jun/22-Jun-26.pdf).
- Remittance comparison: Remitly's own July 2026 test (US to PK) says Wise had a slightly better rate but Remitly's lower fees gave the recipient more PKR. This is provider-authored — [Remitly blog](https://www.remitly.com/blog/money-transfer/remitly-vs-wise-for-pakistan/). Aggregators: [Monito](https://www.monito.com/send-money/united-states/pakistan/usd/pkr), [Finder](https://www.finder.com/send-money-to-pakistan). World Bank Remittance Prices data for US to Pakistan was last collected in late 2024 — [World Bank RPW](https://remittanceprices.worldbank.org/corridor/United-States/Pakistan).

### Inferences
- Open-market vs interbank spread display and alerts: low build cost, official data, daily repeat visits from traders, travellers and overseas families. Note that SBP's PDF filenames are not uniform (the path changed from /ecodata/rates/ECAP/ to /assets/document/), so a scraper needs monitoring. Bondcheck's recent "bonds sync silent failure" fix is relevant here.
- Remittance comparison: high value for overseas Pakistanis, but data is hard to get. Provider rates need affiliate APIs or scraping, and quotes vary by amount and payout method. Affiliate revenue is possible. Accuracy risk is high. A light first step could be a "total received" calculator where the user enters the quotes they see. Ranking providers neutrally needs live quotes.
- The PRI (Pakistan Remittance Initiative) incentive status was not found.

### Gaps
- December 2026 open-market and interbank rates; the current spread.
- PRI and Roshan Digital incentive status in 2026.
- Which remittance providers offer public or affiliate quote APIs for PKR.

---

## B3. National Savings profit rates (Behbood, Pensioners, Regular Income, Defence, Special, Sarwa) with calculators and alerts

### Takeaway
CDNS revised rates at least five times between Nov 2025 and Jul 2026, with reports of another in October 2026, while the policy rate rose. Frequent, confusing changes affecting a large retiree and widow user base make rate-change alerts and a payout calculator a strong fit, and Urdu matters for this audience. The official site was unreachable over TLS during this research, which is a data-reliability risk.

### Cited Findings
- 4 Nov 2025 revision (Dawn, 7 Nov 2025): RIC 10.80→10.92%; SSC and Special Savings Account 10.40→10.60%; Serwa Islamic Term Account 9.50→9.92%; BSC/PBA/Shuhada 12.96→12.72%; DSC 11.42→11.31% — [Dawn](https://www.dawn.com/news/1953691/govt-revises-national-savings-profit-rates).
- January 2026: CDNS cut rates on most schemes from 5 Jan 2026. Another revision from 23 Jan cut BSC/PBA/Shuhada by 48bp to 12.00% from 12.48% — [Profit/Pakistan Today, 9 Jan 2026](https://profit.pakistantoday.com.pk/2026/01/09/cdns-reduces-profit-rates-on-most-savings-schemes-from-january-5-2026/); [Profit, 24 Jan 2026](https://profit.pakistantoday.com.pk/2026/01/24/national-savings-cuts-profit-rates-across-most-schemes); [ProPakistani, 23 Jan 2026](https://propakistani.pk/2026/01/23/govt-announces-new-profit-rates-on-national-savings-schemes/).
- May 2026: DSC, BSC, PBA and SFWA unchanged at 12% (via search summary of 2026 coverage). June 2026: one ARY report lists 13.20% for BSC and Shuhada effective 10 Jun 2026; other outlets reported a rise ("National Savings raises profit rates") — [ARY](https://arynews.tv/national-savings-schemes-profit-rates-update-june-2026); [Express Tribune](https://tribune.com.pk/story/2610255/national-savings-raises-profit-rates). The ARY 13.20% figure is not corroborated.
- 19 Jul 2026 (Tribune): BSC, PBA and SFWA 12.96% a year; RIC 11.52%; SSC 11.2% for the first six months and 12.6% for the remainder. No effective date given — [Express Tribune](https://tribune.com.pk/story/2619071/govt-cuts-profit-rates-on-savings-schemes).
- A search summary cited a revision effective 21 Oct 2026 with BSC/PBA/SFWA at 12.96% (Rs1,080 a month per Rs100,000). The source page could not be confirmed — [Pakistan Observer](https://pakobserver.net/?p=783092). Flag as unverified.
- Withholding on NSS profit is 15% (ATL) and 30% (non-ATL) under s.151 from 1 Jul 2025 (A3) — [Profit/Pakistan Today](https://profit.pakistantoday.com.pk/?p=203245).
- savings.gov.pk was unreachable (TLS certificate error) when fetched on 8 Dec 2026 (observation from this research).

### Inferences
- Demand evidence: every revision is covered by Dawn, Tribune, ARY, ProPakistani, Profit and Daily Pakistan, which signals strong search interest.
- Features:
  - a dated rate table with history;
  - push alerts on change, which fits the existing alert infrastructure;
  - a calculator: "Rs X in BSC = Rs Y/month after 15%/30% tax";
  - a comparison against premium prize bonds and bank deposits.
- Repeat use: event-driven (roughly monthly) rather than daily, but alerts bring users back.
- Data: official notifications through CDNS (site unreliable) and news; manual entry per revision is feasible. Accuracy risk is moderate. Always show the effective date.

### Gaps
- An authoritative current (December 2026) rate sheet for all schemes, including short-term certificates and the Sarwa range, was not retrieved because the official site was unreachable.
- Number of NSS investors and age profile: not found.

---

## B4. Zakat and nisab calculator with daily PKR nisab; fitrana

### Takeaway
There are two different "nisab" numbers that confuse users. The government's bank-deduction nisab for 2026 was Rs503,529 (notified 16 Feb 2026). A market-calculated silver nisab was about Rs361,905 in June 2026. Demand is strongly seasonal (Ramadan; the next is around February 2027). A daily-updated nisab tied to bondcheck's silver and gold rates is cheap to build.

### Cited Findings
- Nisab for compulsory Zakat deduction from bank accounts, Ramadan 2026: Rs503,529, notified 16 Feb 2026 by the Ministry of Poverty Alleviation. Balances below this on the deduction date are not charged — [ProPakistani, 17 Feb 2026](https://propakistani.pk/2026/02/17/govt-announces-zakat-nisab-2026/); [Profit/Pakistan Today](https://profit.pakistantoday.com.pk/2026/02/17/pakistan-fixes-zakat-nisab-at-rs503529-for-ramadan-2026); [SBP BPRD circular letter](https://www.sbp.org.pk/bprd/2026/CL3-Notification.pdf).
- Some sites still show Rs179,689 (the 2025 figure) as 2026, which is outdated information circulating — per search summary of [toolsfluent](https://www.toolsfluent.com/blog/zakat-calculator-pakistan-2026-complete-guide).
- A market silver-based nisab of about Rs361,905 (June 2026) is lower than the government figure — [toolsfluent guide](https://www.toolsfluent.com/blog/zakat-calculator-pakistan-2026-complete-guide) (secondary).
- Silver about Rs4,304 per tola (27 Nov 2026, international-based tracker) — [meltvalue](https://meltvalue.com/pk/silver-rate).
- Fitrana, Ramadan 2026: minimum Rs300 per person (wheat flour basis) per the Islamic Ideology Council; Rs200 using subsidised flour. Higher tiers: barley Rs1,100, dates Rs1,600 — [Dunya News](https://dunyanews.tv/en/Pakistan/934359-iic-announces-fitrana-fidyah-amounts-for-ramadan-2026); [Express Tribune](https://tribune.com.pk/story/2591585/pakistan-announces-fitrana-fidyah-amounts-for-ramazan-2026). Mufti Muneeb also announces separate rates — [Express Tribune](https://tribune.com.pk/story/2593852/mufti-muneeb-announces-zakat-al-fitr-fidya-rates-for-ramazan).
- Premium prize bonds are exempt from compulsory Zakat deduction (A3).

### Inferences
- A calculator that includes prize bonds (face value counts as zakatable cash for most scholars; attribute this), NSS holdings and gold by karat would use data bondcheck already has. It would explain the "bank-deduction nisab" vs "daily market nisab" difference.
- Repeat use is low most of the year and spikes in Ramadan and early in the Islamic month in which users pay. There is religious-accuracy risk, so cite the authority for every figure and avoid issuing rulings.

### Gaps
- Search-interest data on "zakat calculator" seasonality: not retrieved.
- 2027 nisab: not yet announced (expected early 2027).

---

## B5. Petrol and diesel tracker; salary tax calculator; ATL check; electricity bill links

### Takeaway
Petrol price changes are big national news. Petrol rose from Rs263.45 per litre (Dec 2025) to Rs312–313 (early Dec 2026), and some December 2026 revisions covered periods shorter than a fortnight. The salary tax calculator space is crowded (Dawn, Tribune, Geo) and seasonal (June budget). ATL and electricity bill links are utilities with low build cost.

### Cited Findings
- Petrol at Rs263.45 per litre for the fortnight ending 31 Dec 2025 — [Dawn](https://www.dawn.com/news/1961290/diesel-price-slashed-by-rs14-as-petrol-remains-unchanged).
- December 2026: petrol Rs312 on 3 Dec, with diesel cut Re1 and petrol unchanged "for Dec 2". Then petrol raised Rs2 to Rs313 "till Dec 7" — [Express Tribune, 3 Dec 2026](https://tribune.com.pk/story/2643560/1); [Express Tribune, 5 Dec 2026](https://tribune.com.pk/story/2643941/1). These short-dated periods suggest the normal fortnightly cycle was disrupted. The reason was not confirmed.
- Prices are normally fixed fortnightly — [Arab News](https://www.arabnews.pk/node/2624560).
- Budget 2026-27 (12 Jun 2026): salary slabs restructured from 6 to 8; surcharge above Rs10m removed. Rates cut: Rs2.2–3.2m 23→20%; Rs3.2–4.1m 30→25%; Rs4.1–5.6m 35→29%; Rs5.6–7m 35→32%. No change up to Rs175,000 a month. Tax-free threshold unchanged — [Dawn](https://www.dawn.com/news/2007322); [ProPakistani](https://propakistani.pk/2026/06/12/heres-how-much-tax-youll-be-paying-after-revised-tax-slabs/); [Business Recorder](https://www.brecorder.com/news/amp/40425247); [Express Tribune](https://tribune.com.pk/story/2612818/budget-2026-27-govt-cuts-taxes-ends-surcharge-for-four-salaried-class-income-slabs). Dawn called these proposals pending the Finance Bill, and the final enacted slabs were not confirmed.
- Existing calculators: Tribune, Geo and Dawn published salary tax calculators — [Tribune calculator](https://tribune.com.pk/story/2612852/budget-2026-27-income-tax-calculator-find-out-your-new-take-home-salary); [Geo calculator](https://www.geo.tv/latest/668440-pakistan-income-tax-calculator-2026-27-check-your-salary-tax-cut).

### Inferences
- Petrol tracker: price changes come from government (Finance Division/OGRA) notifications reported in news. Data is easy to enter manually but there is no official API. Alerts on each revision would be valued, particularly with unusual short-period changes in Dec 2026. Repeat use is event-driven.
- Salary tax: a crowded, seasonal space with major outlets as competitors. Low priority unless bundled with "filer vs non-filer" savings on prize bonds and NSS (A3, B3), which no one else connects.
- ATL check and electricity bill links: deep links only (FBR ATL; DISCO bill pages). Very low cost, little differentiation. Useful to cross-link from tax displays.

### Gaps
- Final Finance Act 2026 salary slabs (enacted vs proposed).
- OGRA/Petroleum Division official price-notification URL pattern, and whether pricing moved to weekly in late 2026.
- FBR ATL check channels in 2026 (web, SMS): not retrieved.

---

## B6. PSX index, mutual fund NAVs, policy rate, KIBOR, T-bill, bank deposit comparison, CPI

### Takeaway
The policy rate rose from 10.5% (Jan 2026) to 11.5% (Apr) and 12% (26 Oct 2026), so savers care which product pays best. SBP data is official and free to cite. PSX data needs a licence for commercial use. MUFAP NAVs are public, but no reuse terms were found, so licensing risk is real for stocks and funds.

### Cited Findings
- 2026 MPC decisions: hold at 10.5% (26 Jan); +100bp to 11.5% (27 Apr, citing the Middle East conflict); hold (15 Jun); hold (14 Sep); +50bp to 12% (26 Oct) — [SBP PR 26 Jan 2026](https://www.sbp.org.pk/press/2026/Pr-26-Jan-2026.pdf); [SBP PR 27 Apr 2026](https://www.sbp.org.pk/press/2026/Pr-27-Apr-2026.pdf); [SBP PR 15 Jun 2026](https://www.sbp.org.pk/press/2026/Pr-15-Jun-2026.pdf); [SBP PR 14 Sep 2026](https://www.sbp.org.pk/assets/documents/press-release/PR-14-Sep-2026.pdf); [SBP PR 26 Oct 2026](https://www.sbp.org.pk/assets/documents/press-release/PR-26-Oct-2026-Eng.pdf). Dawn (June 2026) reported that inflation may remain in double digits for some months — [Dawn](https://www.dawn.com/news/amp/2008226).
- PSX: commercial use of PSX data, including internal use or derived-data resale, is prohibited without PSX approval. The contact is marketdatarequest@psx.com.pk — [PSX data services vending](https://www.psx.com.pk/psx/product-and-services/data-services-vending).
- MUFAP NAVs: third-party scrapers (Apify) pull daily NAVs from MUFAP and disclaim affiliation. No MUFAP reuse terms were found — [Apify MUFAP NAVs](https://apify.com/bakos_bence/mufap-mutual-fund-navs). Capitalstake, an authorised PSX feed vendor, offers NAV endpoints updated by 10pm PKT each business day — [Capitalstake docs](https://capitalstake.com/docs/rest/api/mutual-funds/intro).

### Inferences
- The policy rate, T-bill and KIBOR (SBP publications) and CPI (PBS) are low-risk and cheap to show on a "rates dashboard". They give context for NSS and premium bond yields and are updated monthly or every 6–8 weeks.
- A PSX index or stock tickers would need a licence or a vendor like Capitalstake. This is a different audience (traders), with competitors already established (PSX's own app, brokers). Low priority.
- Mutual fund NAVs: moderate interest from savers, licensing unclear. A "best money-market fund yield vs NSS vs premium bond" comparison is the useful slice, not full NAV listings.
- Bank deposit rate comparison: data is scattered across bank websites with no official aggregate. Scraping effort is high and accuracy risk is high.

### Gaps
- November 2026 CPI print and any December MPC date: not retrieved.
- Current T-bill and KIBOR levels: not retrieved.
- MUFAP terms of use: not found.

---

## B7. Others often bundled: bullion bar prices, crypto to PKR

### Takeaway
Not researched in depth. No sourced demand evidence was collected for bullion bars or crypto-to-PKR in Pakistan in this run.

### Cited Findings
- No sources retrieved specific to bullion bar pricing or crypto-PKR demand in Pakistan.

### Inferences
- Bullion bar prices follow from gold per tola × weight × purity plus a dealer premium, so they can be a calculator preset. Crypto carries regulatory uncertainty in Pakistan. Consider it only after checking the current PVARA/SBP stance (not researched here).

### Gaps
- Pakistan crypto regulatory status as of Dec 2026; search demand for "USDT to PKR"; bullion dealer price sources.

---

## B8. Competitive landscape and ranking of adjacent features (demand × data availability × build difficulty)

### Takeaway
Prize bond checking has proven app demand: the leading checker has 1M+ installs, and scanning is a proven feature. Single-purpose gold apps are small. The strongest additions for bondcheck are those that reuse its alert system and its trust angle with older, Urdu-reading savers: six-year back-checks with claim deadlines and net-of-tax amounts, NSS rate alerts with a calculator, gold calculator and alerts, open-market vs interbank spread alerts, and a zakat and nisab calculator.

### Cited Findings
- Prize bond app installs (third-party estimates):
  - "Prize Bond Scanner – Pakbond" 1M+ — [AppBrain](https://www.appbrain.com/dev/Pakbond/).
  - "Prize Bond Checker – Raza" 100K+ — [AppBrain](https://www.appbrain.com/dev/SafiApps/).
  - "Prize Bond 2025 (Bond Checker)" about 318K installs and 31.9K MAU — [AppGoblin](https://appgoblin.info/apps/com.salam.prizebond).
  - "Prize Bond Wallet — Prizeinfo" is new and growing (1.7K installs in 4 weeks) — [AppGoblin](https://appgoblin.info/apps/com.prizeinfo.prize_info_wallet).
  - "Prize Bond Manager" 1K+ — [AppBrain](https://www.appbrain.com/dev/Shujat/).
  - A new iOS "Prize Bond Checker – Pakistan" — [App Store](https://apps.apple.com/us/app/id6758575814).
- Gold rate apps: 13–19K installs (B1).

### Inferences
Ranking (opinion, based on the evidence above; H = high, M = medium, L = low):

| Rank | Feature | Demand evidence | Data source and reuse | Update frequency | Build difficulty | Accuracy/legal risk | Daily repeat? |
|---|---|---|---|---|---|---|---|
| 1 | Six-year back-check plus claim-deadline countdown, net-of-tax prize, claim wizard (PB-23, channel, documents) | H: LHC case shows real losses; 1M+ checker installs; no competitor found doing claim guidance | Own draw archive (SBP/NS lists); rules from SBP FAQ | Per draw | M (needs complete six-year archive) | M (cite and date rules) | No; alert-driven |
| 2 | Bulk/series entry and bond scanning (OCR) | H: the scanner app is the market leader at 1M+ | None needed | n/a | M | L | No |
| 3 | NSS rate table, change alerts, payout calculator (with premium bond yield comparison) | H: 5+ revisions in a year, wide news coverage | CDNS notifications (site unreliable) plus news; manual entry | About monthly | L–M | M (effective dates) | No; alert-driven |
| 4 | Gold calculator (karat, tola/gram, regional tola, making charges entered by user), price alerts, history | H daily habit; weak dedicated apps | Sarafa via media; spot via public feeds | Intraday/daily | L | M (city differences) | Yes |
| 5 | Open-market vs interbank spread and alerts; converter | M–H | SBP ECAP and M2M PDFs (official) | Daily | L–M (PDF parsing) | L | Yes |
| 6 | Zakat/nisab (bank nisab vs daily market nisab) plus fitrana | H in season, L otherwise | Government notification plus own silver/gold rates | Daily/annual | L | M (religious) | Seasonal |
| 7 | Petrol/diesel tracker plus alerts | M–H news interest | Government notifications via news | Fortnightly (shorter in Dec 2026) | L | L | No |
| 8 | Rates dashboard (policy rate, T-bill, KIBOR, CPI) | M | SBP/PBS official | Monthly/6-weekly | L | L | No |
| 9 | Withdrawn-bond status page plus relief alert | M (Rs3.5bn stranded) | SBP circulars | Rare | L | M | No |
| 10 | Remittance comparison | H for overseas users | Provider quotes; no neutral feed | Live | H | H | Weekly-ish |
| 11 | Salary tax calculator, ATL and bill links | M, seasonal; crowded | FBR/Finance Act; deep links | Annual | L | M | No |
| 12 | PSX/MUFAP, bank deposit comparison, crypto | M | PSX licence needed; MUFAP terms unknown | Daily | M–H | H (licensing) | Yes, but a different audience |

- Daily-visit drivers are gold, FX spread and, in season, nisab. Prize bond and NSS features are alert-driven, so their value depends on reliable push delivery and data completeness.

### Gaps
- Google Trends comparisons (prize bond vs gold rate vs dollar rate vs petrol price, PK, 2024–2026): not accessed.
- Official Google Play install counts and the review text of competitors (which reveals complaints): not read.
- User survey or forum evidence for which adjacent features bondcheck's own users want: not available.
