// DFF 3441 Real Estate Finance and Investments.
// Plain text and tables come from the supplied lecture material. Anything wrapped in
// extra(...) is additional explanation, and flag(...) marks gaps or figures to confirm.

const table = (head, rows) => `<div class="table-wrap"><table><thead><tr>${head.map(h => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
const list = items => `<ul>${items.map(i => `<li>${i}</li>`).join("")}</ul>`;
const formula = text => `<div class="formula">${text}</div>`;
const extra = html => `<div class="added"><span class="tag">Additional explanation, not from the lecturer's notes</span>${html}</div>`;
const flag = text => `<div class="flag"><strong>Check this:</strong> ${text}</div>`;
// A worked calculation: formula, substitution, working, answer.
const worked = (title, f, sub, working, answer) => `<div class="worked"><h4>${title}</h4><dl><dt>Formula</dt><dd>${f}</dd><dt>Substitution</dt><dd>${sub}</dd><dt>Working</dt><dd>${working}</dd><dt>Answer</dt><dd><strong>${answer}</strong></dd></dl></div>`;

const realEstateTopics = [
{
title: "Introduction to Real Estate Finance and Investments",
short: "The course, the forms of real estate investment and the decisions they involve.",
intro: "See what the unit covers, how it is assessed and the four ways of investing in real estate.",
notes: [
["1. Course objective", "<p>To equip students with fundamental concepts, principles, analytical methods and tools for real estate investment and financing decisions, with emphasis on mortgage financing, valuation, risk analysis and performance evaluation.</p><p>Course facilitator: Dr. Dan Chirchir, CPA, CFA. Prescribed reading: Brueggeman and Fisher, <em>Real Estate Finance and Investments</em>, 14th Edition, McGraw Hill.</p>"],
["2. Course outline and assessment", table(["Course area", "Weeks", "Main coverage"], [["Overview", "1–2", "Investment and legal concepts; notes and mortgages"], ["Mortgage loans", "3–5", "Time value of money, fixed and adjustable rate mortgages; CAT 1"], ["Investment analysis", "7–10", "Classification, valuation, taxation, leverage, financing, risk, disposition, renovation, lease-or-buy; CAT 2"], ["REITs", "12", "Types and valuation"]]) + table(["Assessment", "Weight"], [["Class participation", "10%"], ["CAT", "20%"], ["Final examination", "70%"]])],
["3. Forms of real estate investment", table(["Investment type", "Form"], [["Private equity", "Direct property investment"], ["Public equity", "REITs"], ["Private debt", "Mortgage investments"], ["Public debt", "Mortgage-backed securities (MBS)"]]) + extra("<p>Two questions sort the table. <em>Equity or debt:</em> do you own the property, or lend against it? <em>Private or public:</em> is the investment negotiated directly, or traded on a market?</p>")]
],
defs: [["Real estate", "Land and permanently attached things."], ["Private equity (real estate)", "Direct investment in property."], ["Public equity (real estate)", "Investment through REITs."], ["Mortgage-backed securities", "The public debt form of real estate investment."]],
examples: [extra("<p><strong>Kenyan illustration:</strong> buying a rental flat in Ruaka is private equity; buying units of a listed REIT is public equity; a SACCO lending to a member against a title is private debt.</p>")],
points: ["Know the four quadrants and give an example of each.", "State the course objective in your own words: investment and financing decisions."],
exam: ["Distinguish between private and public real estate investment, giving examples.", "Explain the four forms of real estate investment."],
quiz: [["Which form of real estate investment are REITs?", ["Private debt", "Public equity", "Public debt", "Private equity"], 1, "The notes classify REITs as public equity."], ["Mortgage-backed securities are:", ["Public debt", "Private equity", "Public equity", "Personal property"], 0, "MBS are the public debt form."], ["Direct property ownership is:", ["Public debt", "Public equity", "Private equity", "Private debt"], 2, "Direct investment is private equity."]]
},
{
title: "Real Estate Concepts, Legal Interests and Property Rights",
short: "Real, personal and property rights, and the estates in land.",
intro: "Learn the legal vocabulary that decides what an investor actually owns.",
notes: [
["1. Core concepts", table(["Term", "Meaning"], [["Real estate", "Land and permanently attached things"], ["Personal property", "Movable and intangible items"], ["Real property", "Ownership rights associated with property"], ["Property rights", "Rights of possession, use, enjoyment and disposal"], ["Estate", "Everything a person owns; in real property, the extent of ownership rights"]])],
["2. Estates in land", "<h4>By possession</h4>" + list(["Estates in possession.", "Estates not in possession, including reversions and remainders."]) + "<h4>By duration</h4>" + table(["Estate", "Duration", "Examples"], [["Freehold", "Indefinite", "Fee simple, life estate"], ["Leasehold", "Definite", "Estate for years, estate from year to year"]])],
["3. Terms in plain words", extra(list(["<strong>Fee simple:</strong> the fullest ownership; it can be sold or inherited.", "<strong>Life estate:</strong> ownership that lasts for a person's lifetime.", "<strong>Reversion:</strong> the property returns to the grantor when an estate ends.", "<strong>Remainder:</strong> the property passes to a third party when an estate ends."]))]
],
defs: [["Real property", "Ownership rights associated with property."], ["Personal property", "Movable and intangible items."], ["Freehold estate", "An estate of indefinite duration."], ["Leasehold estate", "An estate of definite duration."], ["Reversion", "An estate not in possession; it reverts to the grantor later."], ["Remainder", "An estate not in possession; it passes to another party later."]],
examples: [extra("<p><strong>Kenyan illustration:</strong> Kenyan titles are commonly freehold or leasehold (for example a long lease with a stated number of years). A buyer should confirm the unexpired term before paying, because it affects both value and borrowing.</p>")],
points: ["Separate real estate (the physical thing) from real property (the rights).", "List the four property rights: possession, use, enjoyment, disposal.", "Freehold is indefinite; leasehold is definite."],
exam: ["Distinguish between real estate, real property and personal property.", "Explain the rights that make up property rights.", "Describe the classification of estates in land."],
quiz: [["Which is a freehold estate?", ["Estate for years", "Life estate", "Estate from year to year", "Purchase option"], 1, "Freehold estates include fee simple and life estates."], ["Real property refers to:", ["Land only", "Movable items", "Ownership rights associated with property", "Buildings only"], 2, "Real estate is the physical thing; real property is the rights."], ["Reversions and remainders are estates:", ["In possession", "Not in possession", "Of personal property", "With no value"], 1, "The notes place them among estates not in possession."], ["A leasehold estate has:", ["Indefinite duration", "No rights", "Definite duration", "No owner"], 2, "Leasehold estates last for a definite period."]]
},
{
title: "Real Estate Investment Characteristics, Motivations and Risks",
short: "What makes property different, why people invest and what can go wrong.",
intro: "Weigh the features, rewards and risks of putting money into property.",
notes: [
["1. Characteristics", list(["Heterogeneity and fixed location.", "High unit value.", "Management-intensive nature.", "High transaction costs.", "Depreciation.", "Need for debt capital.", "Illiquidity.", "Challenges in price determination."]) + extra("<p>These link together: because every property is different and sales are infrequent, prices are hard to determine, and finding a buyer takes time.</p>")],
["2. Motivations", list(["Current income.", "Capital appreciation.", "Inflation protection.", "Diversification.", "Tax benefits."])],
["3. Risks", table(["Risk group", "Risks in the notes"], [["Market and economy", "Business conditions, unexpected inflation, demographic changes"], ["Development and finance", "Development lead time, capital cost and availability, leverage"], ["Property and operations", "Management risks, physical defects, environmental and information risks, illiquidity"], ["Catastrophe", "Natural disasters and terrorism"]]) + extra("<p>The grouping into four rows is a memory aid; the lecturer lists the risks without groups.</p>")]
],
defs: [["Heterogeneity", "No two properties are identical, partly because location is fixed."], ["Illiquidity", "Difficulty converting the investment to cash quickly at a fair price."], ["Capital appreciation", "Growth in the value of the property."], ["Leverage", "Using debt capital to finance an investment."], ["Depreciation", "Loss in the value of a building over time."]],
examples: [extra("<p><strong>Kenyan illustration:</strong> an investor in student hostels near a university earns current income, but faces demographic risk (enrolment changes), management intensity and a slow sale if money is needed urgently.</p>")],
points: ["Give motivations and risks as separate lists, then link one risk to one motivation.", "Explain why illiquidity and price determination follow from heterogeneity."],
exam: ["Discuss the characteristics that distinguish real estate from financial assets.", "Explain five motivations for investing in real estate.", "Discuss the risks facing a real estate investor."],
quiz: [["Which is a motivation for investing?", ["Illiquidity", "Inflation protection", "High transaction costs", "Physical defects"], 1, "Inflation protection is a listed motivation."], ["Heterogeneity means:", ["All properties are alike", "Each property is different", "Property is movable", "Property cannot be financed"], 1, "Properties differ, and location is fixed."], ["Which is a characteristic of real estate?", ["Low unit value", "Instant liquidity", "Need for debt capital", "No management needed"], 2, "High unit value creates a need for debt."], ["Development lead time is listed as a:", ["Motivation", "Risk", "Valuation approach", "Lease type"], 1, "Conditions can change while a project is being built."]]
},
{
title: "Real Estate Financing: Notes and Mortgages",
short: "The promissory note, the mortgage, its clauses and what happens on default.",
intro: "Understand the two documents behind a property loan and the remedies when payments stop.",
notes: [
["1. Promissory note", "<p>A promissory note is evidence of debt and records the loan terms and responsibilities. Its main provisions include:</p>" + list(["Loan amount.", "Interest rate.", "Instalment amounts and dates.", "Number of instalments.", "Maturity date.", "Property security.", "Assumability.", "Non-recourse clause."])],
["2. Mortgage", "<p>A mortgage involves pledging real property as security for a loan. Mortgageable interests include:</p>" + list(["Fee simple, life estates and estates for years.", "Remainders and reversions.", "Leasehold interests and purchase options."]) + extra("<p>The note is the promise to pay; the mortgage is the security for that promise. With a non-recourse clause, the lender's claim is limited to the property.</p>")],
["3. Mortgage clauses", list(["Taxes and insurance.", "Charges and liens.", "Preservation and maintenance.", "Due-on-sale.", "Right of entry and lender in possession.", "Subordination."]) + extra(list(["<strong>Due-on-sale:</strong> the loan becomes payable if the property is sold.", "<strong>Subordination:</strong> a lender agrees that its claim ranks behind another."]))],
["4. Seller financing, default and workouts", "<p>Other concepts in the notes are seller financing, default and foreclosure, and loan workouts:</p>" + list(["Restructuring.", "Transfer of mortgage.", "Voluntary conveyance.", "Friendly foreclosure.", "Prepackaged bankruptcy.", "Short sale."]) + extra(table(["Workout", "Idea"], [["Restructuring", "Change the rate, term or payments"], ["Transfer of mortgage", "A new owner takes over the loan"], ["Voluntary conveyance", "The borrower hands the property to the lender"], ["Friendly foreclosure", "Borrower cooperates with the foreclosure"], ["Prepackaged bankruptcy", "Terms agreed before filing"], ["Short sale", "Property sold for less than the debt, with lender consent"]]))]
],
defs: [["Promissory note", "Evidence of debt that records the loan terms and responsibilities."], ["Mortgage", "The pledge of real property as security for a loan."], ["Due-on-sale clause", "A clause triggered when the property is sold."], ["Foreclosure", "The process by which a lender enforces its security after default."], ["Short sale", "A sale for less than the loan balance, agreed by the lender."]],
examples: [extra("<p><strong>Kenyan illustration:</strong> in Kenyan practice the security over land is usually called a <em>charge</em>. A lender registers it against the title and may exercise its remedies, after the required notices, if the borrower defaults.</p>")],
points: ["Distinguish the note (debt) from the mortgage (security).", "Know at least four clauses and four workout options.", "Explain why a lender may prefer a workout to foreclosure."],
exam: ["Explain the main provisions of a promissory note.", "Discuss the clauses commonly found in a mortgage.", "Describe the alternatives to foreclosure available on default."],
quiz: [["A promissory note is:", ["The security for a loan", "Evidence of debt", "A title deed", "A lease"], 1, "The note records the debt and its terms."], ["A mortgage is:", ["A pledge of real property as security", "A rent agreement", "A share certificate", "A valuation report"], 0, "It pledges property for a loan."], ["Selling property for less than the debt with lender consent is a:", ["Short sale", "Subordination", "Reversion", "Gross lease"], 0, "This workout is a short sale."], ["Which can be mortgaged according to the notes?", ["Only fee simple", "Only freeholds", "Leasehold interests and purchase options as well", "Nothing but land"], 2, "Several interests are mortgageable."]]
},
{
title: "Fixed Interest Mortgage Loans and Amortisation",
short: "Payments, loan balances, the four CPM types, CAM loans and yields.",
intro: "Calculate mortgage payments and schedules, and see how fees change the true cost.",
notes: [
["1. Interest rates", "<p>The notes cover a time value of money recap, market interest rates, lender risk and return, and nominal and real rates:</p>" + formula("(1 + nominal) = (1 + real) × (1 + inflation)") + extra(worked("Nominal rate", "nominal = (1 + real)(1 + inflation) − 1", "(1.04)(1.06) − 1", "1.1024 − 1", "10.24%"))],
["2. Mortgage risks", list(["Default risk.", "Interest rate risk.", "Prepayment risk.", "Liquidity risk.", "Legislative risk."])],
["3. Constant Payment Mortgage (CPM) types", table(["Type", "Payment", "Balance"], [["Fully amortising", "Exceeds accrued interest", "Reduces to zero"], ["Partially amortising", "Exceeds interest", "Residual balance remains"], ["Interest-only", "Equals interest", "Unchanged"], ["Negative amortising", "Below interest", "Increases"]]) + "<p>The loan balance at any time is the present value of the remaining payments.</p>"],
["4. Closing costs and yields", list(["Origination fees cover loan processing.", "Discount fees adjust the lender's yield.", "Origination fees can make the effective yield exceed the contract rate.", "Earlier repayment can increase the effective yield."])],
["5. Constant Amortising Mortgage (CAM)", "<p>Equal principal is repaid each period, so payments fall over time.</p>"]
],
defs: [["Amortisation", "Repayment of loan principal over time."], ["Constant Payment Mortgage", "A loan with a level periodic payment."], ["Constant Amortising Mortgage", "A loan that repays equal principal each period."], ["Origination fee", "A charge to cover loan processing."], ["Effective yield", "The lender's actual return after fees and timing of repayment."]],
examples: [
"<h3>Lecturer's example: KSh 60,000 at 12% for 5 years</h3>" + worked("Fully amortising annual payment", "PMT = Loan × r ÷ [1 − (1 + r)<sup>−n</sup>]", "60,000 × 0.12 ÷ [1 − 1.12<sup>−5</sup>]", "7,200 ÷ (1 − 0.567427)", "KSh 16,645"),
table(["Year", "Opening", "Payment", "Interest", "Principal", "Closing"], [["1", "60,000", "16,645", "7,200", "9,445", "50,555"], ["2", "50,555", "16,645", "6,067", "10,578", "39,977"], ["3", "39,977", "16,645", "4,797", "11,847", "28,130"], ["4", "28,130", "16,645", "3,376", "13,269", "14,861"], ["5", "14,861", "16,645", "1,783", "14,861", "0"]]) + "<p class=\"muted\">Figures are rounded to the shilling, so a row can differ by 1.</p>",
worked("Partially amortising (balloon KSh 40,000)", "PMT = [Loan − FV ÷ (1 + r)<sup>n</sup>] ÷ annuity factor", "[60,000 − 40,000 ÷ 1.12<sup>5</sup>] ÷ 3.604776", "(60,000 − 22,697) ÷ 3.604776", "KSh 10,348"),
worked("Interest-only", "PMT = Loan × r", "60,000 × 0.12", "Balance stays at 60,000", "KSh 7,200"),
worked("Negative amortisation (ends at KSh 80,000)", "PMT = [Loan − FV ÷ (1 + r)<sup>n</sup>] ÷ annuity factor", "[60,000 − 80,000 ÷ 1.12<sup>5</sup>] ÷ 3.604776", "(60,000 − 45,394) ÷ 3.604776", "KSh 4,052"),
"<h3>Lecturer's example: a 3% origination fee</h3>" + worked("Yield if held to maturity", "Net advance = PV of payments at the yield", "58,200 = 16,645 × annuity(y, 5)", "Solve for y by trial and interpolation or a calculator", "13.24%"),
worked("Repaid after three years", "Net advance = PV of 3 payments + PV of balance", "58,200 = 16,645 × annuity(y, 3) + 28,130 ÷ (1 + y)<sup>3</sup>", "Solve for y", "13.51%"),
worked("With a 3% prepayment penalty", "Balance paid = 28,130 × 1.03", "58,200 = 16,645 × annuity(y, 3) + 28,974 ÷ (1 + y)<sup>3</sup>", "Solve for y", "About 14%"),
"<h3>Lecturer's example: CAM</h3>" + worked("Principal each year", "Principal = Loan ÷ n", "60,000 ÷ 5", "Interest is 12% of the opening balance", "KSh 12,000 a year") + table(["Year", "Opening", "Interest", "Principal", "Payment"], [["1", "60,000", "7,200", "12,000", "19,200"], ["2", "48,000", "5,760", "12,000", "17,760"], ["3", "36,000", "4,320", "12,000", "16,320"], ["4", "24,000", "2,880", "12,000", "14,880"], ["5", "12,000", "1,440", "12,000", "13,440"]])
],
points: ["Show the amortisation schedule columns in order: opening, payment, interest, principal, closing.", "Balance = present value of remaining payments.", "Fees raise the yield; early repayment raises it further.", "CAM payments decline; CPM payments are level."],
exam: ["A KSh 60,000 loan at 12% is repayable over five years. Prepare the amortisation schedule.", "Distinguish the four types of constant payment mortgage.", "Compare CPM and CAM loans.", "Explain how origination fees and early repayment affect the effective yield.", "Discuss the risks faced by a mortgage lender."],
quiz: [["In an interest-only mortgage the balance:", ["Falls to zero", "Stays the same", "Doubles", "Falls then rises"], 1, "The payment only covers interest."], ["The annual payment on KSh 60,000 at 12% over 5 years, fully amortising, is about:", ["KSh 12,000", "KSh 19,200", "KSh 16,645", "KSh 10,348"], 2, "This is the lecturer's level payment."], ["The first-year payment under CAM for the same loan is:", ["KSh 19,200", "KSh 16,645", "KSh 13,440", "KSh 7,200"], 0, "12,000 principal plus 7,200 interest."], ["Negative amortisation means:", ["Payment exceeds interest", "Balance increases", "Loan is repaid early", "Rate is zero"], 1, "Unpaid interest is added to the balance."], ["A 3% origination fee on KSh 60,000 makes the net advance:", ["KSh 61,800", "KSh 57,000", "KSh 58,200", "KSh 60,000"], 2, "60,000 minus 1,800."]]
},
{
title: "Adjustable and Floating Rate Mortgage Loans",
short: "PLAM, market-indexed ARMs, caps, floors and hybrid loans.",
intro: "See how lenders pass inflation and interest rate risk to borrowers.",
notes: [
["1. ARM or floating rate?", table(["Loan", "Typical use"], [["Adjustable-rate mortgage (ARM)", "Single-family residential financing"], ["Floating-rate mortgage", "Commercial property financing"]])],
["2. Price Level Adjusted Mortgage (PLAM)", list(["The loan balance is adjusted according to a price index.", "Payments are recalculated on the adjusted balance.", "Inflation risk is shifted towards borrowers."]) + "<h4>Problems with PLAM</h4>" + list(["The balance may exceed the property value.", "Inflation may exceed the borrower's income growth.", "The price index reflects historical price changes."])],
["3. ARM terminology", formula("Composite rate = Index + Margin") + list(["Index, margin and composite rate.", "Reset date.", "Negative amortisation.", "Caps and floors.", "Assumability.", "Discount points.", "Prepayment privilege and lockouts."]) + extra(table(["Term", "Meaning"], [["Index", "A market rate the loan follows"], ["Margin", "The lender's fixed add-on"], ["Reset date", "When the rate is recalculated"], ["Cap / floor", "Highest / lowest allowed rate or payment"], ["Lockout", "A period in which prepayment is not allowed"]]))],
["4. Hybrid mortgages", "<p>3/1, 5/1 and 7/1 loans start with a fixed interest period, after which the rate becomes adjustable and is reset periodically.</p>" + extra("<p>A 5/1 loan is fixed for five years and then resets every year.</p>")],
["5. Risk, yields and other points", list(["Interest-only ARMs.", "Risk premiums and default risk.", "Allocation of interest rate risk between lenders and borrowers.", "ARM payment mechanisms.", "Payment caps can cause negative amortisation; interest rate caps limit the rate.", "Computing yields on ARMs."]) + extra("<p>The more risk the borrower carries (frequent resets, no caps), the lower the starting rate and yield a lender should need. To compute an ARM yield, lay out the expected payments period by period and find the discount rate that equates them with the net amount advanced.</p>") + flag("Your notes contain numerical ARM payment scenarios that were not included in what was supplied. Add them when available.")]
],
defs: [["Adjustable-rate mortgage", "A loan whose rate is reset from time to time, used for single-family homes."], ["Floating-rate mortgage", "The variable-rate loan used for commercial property."], ["PLAM", "A loan whose balance is adjusted by a price index."], ["Composite rate", "Index plus margin."], ["Payment cap", "A limit on how much the payment can rise; unpaid interest may be added to the balance."]],
examples: [
"<h3>Lecturer's PLAM example: Sh. 60,000, 30 years, 4%</h3>" + worked("Monthly payment, year one", "PMT = Loan × i ÷ [1 − (1 + i)<sup>−n</sup>]", "60,000 × (0.04/12) ÷ [1 − (1 + 0.04/12)<sup>−360</sup>]", "i = 0.003333, n = 360", "Sh. 286") + worked("Adjusted balance after a 6% CPI rise", "Adjusted balance = Balance × (1 + CPI change)", "58,943 × 1.06", "Balance after year one is Sh. 58,943", "Sh. 62,480") + extra(worked("Year-two payment", "Recalculate on 62,480 for 348 months", "62,480 × (0.04/12) ÷ [1 − (1 + 0.04/12)<sup>−348</sup>]", "Same 4% real rate", "About Sh. 304")),
"<h3>Lecturer's market-indexed ARM: Sh. 60,000, 30 years</h3>" + worked("Year one at 10%", "PMT = Loan × i ÷ [1 − (1 + i)<sup>−n</sup>]", "i = 0.10/12, n = 360", "Closing balance Sh. 59,666", "Sh. 527 a month") + worked("Year two at 12%", "Same formula on the balance", "59,666, i = 0.12/12, n = 348", "The higher rate is applied to the remaining term", "Sh. 616 a month")
],
points: ["State who bears the risk under each design.", "Composite rate = index + margin.", "Payment caps and negative amortisation go together; interest rate caps do not create it.", "Recalculate on the remaining balance and remaining term at each reset."],
exam: ["Distinguish between an ARM and a floating-rate mortgage.", "Explain the PLAM and its problems.", "A Sh. 60,000 ARM starts at 10% for 30 years and resets to 12%. Compute both monthly payments.", "Explain index, margin, caps and floors.", "Discuss hybrid mortgages."],
quiz: [["The composite rate equals:", ["Index − margin", "Index + margin", "Margin × cap", "Floor + cap"], 1, "Add the margin to the index."], ["A PLAM mainly shifts which risk to the borrower?", ["Inflation", "Terrorism", "Title", "Vacancy"], 0, "The balance rises with the price index."], ["A 5/1 hybrid is:", ["Fixed for 5 years then adjustable", "Adjustable for 5 years then fixed", "A 5% rate for 1 year", "Fixed for 1 year"], 0, "The first number is the fixed period."], ["Floating-rate mortgages are used mainly for:", ["Single-family homes", "Car loans", "Commercial property", "Government bonds"], 2, "ARMs are for single-family homes."]]
},
{
title: "Mortgage Analysis, Refinancing and Incremental Borrowing Costs",
short: "Deciding whether to refinance and what extra borrowing really costs.",
intro: "Compare loans properly: by their cash flows, fees and how long you will keep them.",
notes: [
["1. Topics in the lecture file", list(["Incremental borrowing costs.", "Early mortgage repayment.", "Origination fees.", "Differences in loan maturities.", "Mortgage refinancing."]) + flag("The supplied material names these topics but gives no full notes or figures, and the lecturer's refinancing quiz was not included. This topic needs additional lecture material. The explanations and examples below are additional.")],
["2. Refinancing", extra("<p>Refinance when the present value of the payment savings, over the period you expect to keep the loan, is greater than all costs of switching (new fees plus any penalty on the old loan).</p>" + formula("NPV = PV of payment savings − refinancing costs"))],
["3. Incremental cost of borrowing", extra("<p>When a bigger loan carries a higher rate, the extra money costs more than either rate. Find the rate that equates the extra amount borrowed with the extra payments.</p>" + formula("Extra loan = Extra payment × annuity(r, n)"))],
["4. Loan maturities", extra("<p>When two loans differ in term, the payment differences are not level. Compare the cash flows period by period for the whole of the longer term before solving for the rate.</p>")]
],
defs: [["Refinancing", "Replacing an existing loan with a new one."], ["Incremental borrowing cost", "The effective rate paid on the additional amount borrowed."], ["Prepayment penalty", "A charge for repaying a loan early."]],
examples: [
extra(worked("Refinance? Balance KSh 39,977.5, 3 years left at 12%; new rate 10%", "New PMT = Balance ÷ annuity(10%, 3); NPV = saving × annuity(10%, 3) − costs", "39,977.5 ÷ 2.486852; costs assumed KSh 1,200", "New payment 16,076; saving 16,645 − 16,076 = 569; PV of savings = 1,415", "NPV = KSh 215, so refinance")),
extra(worked("Cost of borrowing 80,000 instead of 70,000 (20 years, annual)", "10,000 = (PMT<sub>80</sub> − PMT<sub>70</sub>) × annuity(r, 20)", "70,000 at 10% pays 8,222; 80,000 at 11% pays 10,046", "Extra payment 1,824; solve 10,000 = 1,824 × annuity(r, 20)", "About 17.5%, far above 11%"))
],
points: ["Include every cost of switching.", "Use the expected holding period, not just the loan term.", "Compare the incremental cost with what the money could cost elsewhere."],
exam: ["Explain the factors to consider before refinancing a mortgage.", "What is the incremental cost of borrowing, and why can it exceed both contract rates?"],
quiz: [["Refinancing is worthwhile when:", ["The new fee is high", "PV of savings exceeds the costs", "The term is longer", "Payments rise"], 1, "The benefit must exceed the cost in present value terms."], ["The incremental borrowing cost is the rate on:", ["The whole loan", "The additional amount borrowed", "The down payment", "The property tax"], 1, "It prices only the extra money."], ["If you expect to sell soon, refinancing costs:", ["Matter more, as there is less time to recover them", "Do not matter", "Are refunded", "Lower the rate"], 0, "A short holding period means fewer savings."]]
},
{
title: "Income-Producing Properties and Market Analysis",
short: "Property classes, value drivers, supply, demand and location.",
intro: "Read a property market before committing money to it.",
notes: [
["1. Property classification", table(["Residential", "Non-residential"], [["Detached houses", "Offices"], ["Cluster developments", "Retail properties"], ["High-rise apartments", "Hotels and motels"], ["Low-rise apartments", "Industrial properties"], ["Garden apartments", "Warehouses"], ["", "Recreational, institutional and mixed-use"]])],
["2. Value determinants and risks", table(["Property", "Main value determinants", "Principal risks"], [["Raw land", "Location, infrastructure, zoning", "Carrying costs"], ["Apartments", "Population, location, convenience, prestige", "Oversupply, poor management, home ownership"], ["Offices", "Economic growth, location, tenant mix, prestige", "Oversupply, poor management, business relocation"], ["Warehouses", "Industrial and commercial activity, transport", "Oversupply and obsolescence"]])],
["3. Demand factors", table(["Property", "Demand factors"], [["Apartments", "Household numbers, ages, income, interest rates, affordability, rents and house prices"], ["Offices", "Professional and service-sector employment"], ["Warehouses", "Wholesaling, trucking, distribution, assembly, manufacturing"], ["Retail", "Household income, age, gender, population, preferences"]])],
["4. Supply factors", list(["Vacancy rates.", "Interest rates and availability of finance.", "Age and composition of the existing stock.", "Construction costs.", "Land costs."])],
["5. Location and user-tenants", "<p>Competition for profitable locations affects rental levels, land values, clustering of similar users, spatial density and the location choices of cost-sensitive firms.</p>"]
],
defs: [["Income-producing property", "Property held to earn rental or operating income."], ["Vacancy rate", "The share of space that is not let."], ["Obsolescence", "Loss of usefulness as needs or designs change."], ["User-tenant", "A business or household that occupies space."]],
examples: [extra("<p><strong>Kenyan illustration:</strong> warehouses near major roads, rail and the airport benefit from transport convenience; a new office block in an area with many vacant floors faces oversupply.</p>")],
points: ["Match each property type to its demand driver.", "Separate demand factors from supply factors.", "Oversupply appears as a risk for apartments, offices and warehouses."],
exam: ["Classify income-producing properties.", "Discuss the demand and supply factors in a property market analysis.", "Explain how location affects rents and land values."],
quiz: [["Office demand depends mainly on:", ["Professional and service employment", "Trucking", "Household gender", "Rainfall"], 0, "As listed in the notes."], ["Which is a supply factor?", ["Household income", "Construction cost", "Population age", "Preferences"], 1, "Costs of building affect supply."], ["The principal risk of raw land is:", ["Tenant mix", "Carrying costs", "Business relocation", "Obsolescence"], 1, "Land costs money to hold and may earn nothing."], ["Which is residential?", ["Hotel", "Warehouse", "Garden apartment", "Office"], 2, "Garden apartments are residential."]]
},
{
title: "Leases, Rental Income and Operating Cash Flows",
short: "Rent structures, expense arrangements, effective rent, load factor and CAM.",
intro: "Turn lease terms into the income a property actually produces.",
notes: [
["1. Base rent and adjustments", "<p>Base rent is the initial rent payable under a lease. Adjustments:</p>" + list(["Flat rents.", "Step-up rents.", "Indexed rents.", "Sales or revenue-based rents."])],
["2. Expense arrangements", list(["Gross or full-service leases.", "Modified gross leases.", "Operating expense recoveries.", "Single, double and triple net leases.", "Common Area Maintenance (CAM)."]) + extra(table(["Lease", "Tenant usually pays, besides rent"], [["Gross", "Little or nothing extra"], ["Single net", "Property taxes"], ["Double net", "Taxes and insurance"], ["Triple net", "Taxes, insurance and maintenance"]]) + "<p>Exact wording of each lease decides this.</p>")],
["3. Effective rent", "<p>Effective rent compares lease arrangements using the present value of expected rental payments, then the equivalent level annual annuity over the lease term. The lecturer's five-year example uses a 10% discount rate:</p>" + table(["Lease alternative", "Effective rent"], [["Net lease with step increases", "11.81"], ["Net lease with CPI adjustment", "11.61"], ["Gross lease with expense stop", "11.50"]]) + flag("The cash flows behind these three figures (and the rent unit) were not supplied, so their working cannot be shown.")],
["4. Rentable area and load factor", formula("Load factor = Rentable area ÷ Usable area") + formula("Rentable area = Usable area × Load factor")],
["5. Anchor and inline tenants", "<p>Anchor tenants are large stores that attract considerable traffic and typically pay lower rents. Inline tenants pay base rent plus escalations and may also pay percentage (overage) rent.</p>"],
["6. CAM recoveries", formula("CAM charge = (Total CAM − Anchor contribution) ÷ Inline rentable area")]
],
defs: [["Base rent", "The initial rent payable under a lease."], ["Effective rent", "The level annual rent equal in present value to the expected lease payments."], ["Load factor", "Rentable area divided by usable area."], ["Anchor tenant", "A large store that draws customer traffic."], ["Percentage rent", "Rent based on the tenant's sales, also called overage rent."], ["NOI", "Net operating income: income after vacancy and operating expenses."]],
examples: [
"<h3>Lecturer's load factor example</h3>" + worked("Load factor", "Rentable ÷ Usable", "20,000 ÷ 18,000", "Total floor area 20,000 sq. ft; usable 18,000", "1.1111") + worked("Tenant's rentable area", "Usable × Load factor", "4,500 × 1.1111", "Tenant uses 4,500 sq. ft", "5,000 sq. ft") + flag("The notes call 20,000 sq. ft the total floor area; the calculation treats it as the rentable area."),
"<h3>Lecturer's shopping mall CAM example</h3><p>Total CAM is Sh. 3 million and anchor tenants pay Sh. 2 per rentable square foot.</p>" + flag("The anchor and inline areas were not supplied, so the lecturer's answer cannot be calculated.") + extra(worked("CAM charge with assumed areas", "(Total CAM − Anchor share) ÷ Inline area", "(3,000,000 − 2 × 300,000) ÷ 200,000; areas are assumed", "2,400,000 ÷ 200,000", "Sh. 12 per sq. ft")),
extra(worked("Effective rent: rents 100, 110, 120, 130, 140 at 10%", "PV of rents, then PV ÷ annuity(10%, 5)", "100/1.1 + 110/1.1² + 120/1.1³ + 130/1.1⁴ + 140/1.1⁵", "PV = 447.70; annuity factor 3.7908", "118.10 a year")),
extra(worked("Operating cash flow", "NOI = Potential income − vacancy + other income − operating expenses", "1,200,000 − 60,000 + 40,000 − 380,000", "Less debt service 500,000 gives cash flow of 300,000", "NOI = KSh 800,000"))
],
points: ["Effective rent needs two steps: present value, then annuity.", "Do not deduct debt service when finding NOI.", "Know the load factor formula both ways.", "Anchors pay less because they bring traffic."],
exam: ["Distinguish gross, modified gross and net leases.", "Explain how effective rent is used to compare leases.", "A building has 20,000 sq. ft rentable and 18,000 usable. Find the rentable area for a tenant using 4,500 sq. ft.", "Explain anchor tenants, inline tenants and CAM recoveries."],
quiz: [["Load factor equals:", ["Usable ÷ Rentable", "Rentable ÷ Usable", "Rent ÷ Area", "CAM ÷ Rent"], 1, "Rentable area divided by usable area."], ["A tenant using 4,500 sq. ft with a load factor of 1.1111 rents about:", ["4,050", "4,500", "5,000", "5,500"], 2, "4,500 × 1.1111."], ["Which tenant typically pays lower rent?", ["Anchor", "Inline", "Every new tenant", "None"], 0, "Anchors attract traffic."], ["In the lecturer's table, the highest effective rent is:", ["Gross lease with expense stop", "Net lease with CPI", "Net lease with step increases", "All equal"], 2, "11.81 against 11.61 and 11.50."]]
},
{
title: "Property Valuation and Investment Analysis",
short: "Market value, appraisal, the valuation approaches and discounted cash flow.",
intro: "Estimate what a property is worth and whether the price makes sense.",
notes: [
["1. Market value", "<p>The most probable price a property should bring in a competitive and open market under fair-sale conditions, with buyer and seller acting prudently and knowledgeably.</p>"],
["2. Appraisal process", "<ol><li>Physical and legal identification.</li><li>Identify the property rights to be valued.</li><li>Specify the purpose of the appraisal.</li><li>Specify the effective valuation date.</li><li>Gather and analyse market data.</li><li>Apply valuation techniques.</li></ol>"],
["3. Sales comparison approach", "<p>Uses recent sales of comparable properties, adjusting for differences in size, scale, location, age and construction quality.</p>"],
["4. Income approach", formula("GIM = Sales price ÷ Gross income") + formula("Property value = NOI ÷ R") + "<p>NOI is net operating income and R is the capitalisation rate. The income approach also includes discounted cash flow (DCF).</p>"],
["5. DCF steps", "<ol><li>Forecast NOI.</li><li>Select the holding period.</li><li>Select the discount rate or required return.</li><li>Calculate the reversion (resale) value.</li></ol><p>Reversion value can be estimated using terminal capitalisation rates, sales of comparable older properties and expected changes in property values.</p>"],
["6. Course areas awaiting notes", flag("The outline also lists investment taxation, leverage and financing alternatives, risk analysis, disposition and renovation, and lease-or-buy. Detailed lecture notes have not been supplied, so these require additional lecture material.")]
],
defs: [["Market value", "The most probable price in a competitive, open market under fair-sale conditions."], ["Appraisal", "A structured estimate of value."], ["Gross Income Multiplier", "Sales price divided by gross income."], ["Capitalisation rate", "The rate that converts NOI into value."], ["Reversion value", "The estimated resale value at the end of the holding period."]],
examples: [
extra(worked("GIM valuation", "Value = GIM × Subject gross income", "Comparable: 6,000,000 ÷ 750,000 = 8; subject income 700,000", "8 × 700,000", "KSh 5,600,000")),
extra(worked("Direct capitalisation", "Value = NOI ÷ R", "480,000 ÷ 0.12", "NOI for one year divided by the cap rate", "KSh 4,000,000")),
extra(worked("Three-year DCF", "Value = Σ NOI<sub>t</sub> ÷ (1+k)<sup>t</sup> + Resale ÷ (1+k)<sup>3</sup>", "NOI 500,000; 515,000; 530,450; year-4 NOI 546,364; terminal cap 11%; k = 13%", "PV of NOI = 1,213,427. Resale = 546,364 ÷ 0.11 = 4,966,941; its PV = 3,442,339", "About KSh 4,655,766"))
],
points: ["Quote the market value definition accurately.", "Give the appraisal steps in order.", "Do not confuse GIM (gross income) with capitalisation (NOI).", "Resale value uses the NOI of the year after the sale."],
exam: ["Define market value and outline the appraisal process.", "Explain the sales comparison and income approaches.", "Describe the steps in a DCF valuation."],
quiz: [["GIM equals:", ["NOI ÷ Price", "Price ÷ Gross income", "Gross income ÷ Price", "Price ÷ NOI"], 1, "Sales price divided by gross income."], ["With NOI 480,000 and R = 12%, value is:", ["KSh 57,600", "KSh 4,000,000", "KSh 5,760,000", "KSh 480,000"], 1, "480,000 ÷ 0.12."], ["The first appraisal step is:", ["Apply valuation techniques", "Physical and legal identification", "Set the price", "Gather sales data"], 1, "Identify the property first."], ["The reversion value is the:", ["Resale value", "Deposit", "Annual rent", "Origination fee"], 0, "It is received at the end of the holding period."]]
},
{
title: "Land Valuation and Highest and Best Use Analysis",
short: "Residual land value and choosing the most valuable use of a site.",
intro: "Value land by what can profitably be built on it.",
notes: [
["1. Residual land value", formula("Residual land value = Total property value − Construction cost")],
["2. Highest and best use", "<p>The lecture file covers:</p>" + list(["Sensitivity analysis of land values.", "Highest and best use of vacant land.", "Highest and best use of improved property.", "Whether an existing warehouse should be demolished and replaced by apartments.", "Comparison of residual land values for office, retail, apartment and warehouse uses."]) + extra("<p>Highest and best use is the legally permitted, physically possible and financially workable use that gives the greatest value. For vacant land, pick the use with the highest residual value. For improved land, redevelop only if the new use is worth more than the existing one after demolition and construction costs.</p>") + flag("The figures for the sensitivity analysis, warehouse case and use comparison were not supplied.")]
],
defs: [["Residual land value", "Total property value less construction cost."], ["Highest and best use", "The use that gives a site its greatest value."], ["Sensitivity analysis", "Testing how the answer changes when assumptions change."]],
examples: [
"<h3>Lecturer's example</h3>" + worked("Value of the completed property", "PV = NOI ÷ (r − g)", "500,000 ÷ (0.13 − 0.03)", "500,000 ÷ 0.10", "KSh 5,000,000") + worked("Land value", "Property value − Construction cost", "5,000,000 − 4,000,000", "Construction cost is KSh 4 million", "KSh 1,000,000"),
extra("<h4>Sensitivity of land value (KSh)</h4>" + table(["Required return", "g = 2%", "g = 3%", "g = 4%"], [["12%", "1,000,000", "1,555,556", "2,250,000"], ["13%", "545,455", "1,000,000", "1,555,556"], ["14%", "166,667", "545,455", "1,000,000"]]) + "<p>A one point change in either rate moves land value sharply, because land receives what is left after construction cost.</p>"),
extra("<h4>Comparing uses (assumed figures)</h4>" + table(["Use", "Property value", "Construction cost", "Land value"], [["Office", "9,000,000", "7,500,000", "1,500,000"], ["Retail", "8,000,000", "6,200,000", "1,800,000"], ["Apartments", "7,000,000", "5,000,000", "<strong>2,000,000</strong>"], ["Warehouse", "4,000,000", "2,800,000", "1,200,000"]]) + "<p>Apartments give the highest residual value, although the office is worth the most when complete.</p>")
],
points: ["Choose the use with the highest land value, not the highest building value.", "State the assumption g &lt; r.", "Include demolition cost when redeveloping."],
exam: ["Expected NOI is KSh 500,000, required return 13%, growth 3% and construction cost KSh 4 million. Find the land value.", "Explain highest and best use for vacant and improved property."],
quiz: [["Residual land value equals:", ["Construction cost − value", "Total property value − construction cost", "NOI × R", "Value + cost"], 1, "Land gets what remains."], ["With NOI 500,000, r = 13% and g = 3%, property value is:", ["3,846,154", "5,000,000", "4,000,000", "1,000,000"], 1, "500,000 ÷ 0.10."], ["If required return rises and nothing else changes, land value:", ["Rises", "Falls", "Stays the same", "Doubles"], 1, "A higher discount rate lowers property value."]]
},
{
title: "Real Estate Investment Trusts (REITs)",
short: "Types and valuation of REITs. Lecture material still needed.",
intro: "REITs are in week 12 of the outline as the public equity form of real estate investment.",
pending: true,
notes: [
["1. What the supplied material says", "<p>REITs are the public equity form of real estate investment. The outline covers their types and valuation.</p>" + flag("Requires additional lecture material. Everything below is general background and may differ from your lecturer's treatment.")],
["2. Background", extra("<p>A REIT pools investors' money to own or finance property and passes income to unit holders.</p>" + table(["Type", "Holds"], [["Equity REIT", "Income-producing property"], ["Mortgage REIT", "Property loans or mortgage securities"], ["Hybrid REIT", "Both"]]) + "<p>In Kenya, REITs are regulated by the Capital Markets Authority, which distinguishes income REITs (I-REITs) from development REITs (D-REITs).</p>")],
["3. Valuation", extra(formula("NAV per unit = (Value of assets − Liabilities) ÷ Units") + formula("Funds from operations (FFO) ≈ Net income + Property depreciation − Gains on property sales") + "<p>Common methods are net asset value, price-to-FFO multiples and discounted dividends.</p>")]
],
defs: [["REIT", "A vehicle through which investors hold real estate as public equity."], ["NAV", "Assets less liabilities (additional)."], ["FFO", "A REIT earnings measure that adds back property depreciation (additional)."]],
examples: [extra(worked("NAV per unit", "(Assets − Liabilities) ÷ Units", "(900,000,000 − 300,000,000) ÷ 30,000,000", "600,000,000 ÷ 30,000,000", "KSh 20 per unit"))],
points: ["REITs give property exposure with easier trading than direct ownership.", "Get the lecturer's notes before relying on this topic for the exam."],
exam: ["Explain the types of REITs.", "Discuss how a REIT may be valued."],
quiz: [["In the supplied notes, REITs are classified as:", ["Private debt", "Public equity", "Private equity", "Public debt"], 1, "This is the lecturer's classification."], ["A mortgage REIT mainly holds (additional):", ["Shops", "Property loans", "Farm produce", "Vehicles"], 1, "It finances property."], ["NAV per unit is (additional):", ["Assets ÷ units", "(Assets − liabilities) ÷ units", "Income × units", "Price ÷ rent"], 1, "Net assets shared across units."]]
}
];
