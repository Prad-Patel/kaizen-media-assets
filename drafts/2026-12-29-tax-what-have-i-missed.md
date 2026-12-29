# Tax return video: "Don't ask AI to do your tax return. Ask it what you've missed."

Not published. Film: `hyperframes/tax-missed/`. Keyword: TAX.

## The simple prompt (video, slides and captions)

Upload your bank statements, receipts, calendar and a few notes about how you work, then paste:

> I'm self-employed in the UK. Don't fill in my tax return. Tell me what I might have missed. For each one, show what you found, roughly what it could save me, and the exact question to ask my accountant.

The detailed prompt is on our blog.

## The detailed prompt (blog, and the reply to anyone who comments TAX)

> **Your job:** you are helping me prepare for a meeting with my accountant. You are not completing my tax return and you are not giving me tax advice.
>
> **About me**
> - What I do, and the date I started: [ ]
> - Is this my first tax return? If not, what did I claim last year, including for my vehicle? [ ]
> - Where I work, and how many hours a month I do admin at home: [ ]
> - My vehicle, who owns it, and roughly how far I drive for work: [ ]
> - Married or in a civil partnership? Partner's rough income: [ ]
> - Any other job, pension or income: [ ]
> - Where I live (Scotland has different income tax rates): [ ]
>
> **What I've uploaded:** bank statements, receipts, calendar. Tax year 6 April 2025 to 5 April 2026.
>
> **Before you start:** ask me up to five questions about anything that would change your answer. Do not guess.
>
> **Then give me a table:** what I might have missed, the evidence you found in my files, roughly what it could save me and how you worked that out, how sure you are, and the exact question to ask my accountant.
>
> **Rules**
> - Use the rates for the 2025 to 2026 tax year, not this year's. Tell me where a rate has changed since.
> - Do not count the same cost twice. If two methods clash, show both.
> - Leave out anything that looks personal, and list what you left out.
> - If you can't find evidence, say so. Never fill a gap with an estimate without telling me.
> - Finish with anything that could make my bill bigger than I expect, and the papers to take with me.

**Before uploading:** remove account numbers, your tax reference (UTR), National Insurance number and customers' full names.

## Did it really work? (tested 29 December 2026)

A made-up mobile hairdresser, a year of made-up records (592 appointments, bank lines, receipts, notes), and the simple prompt with no hints about what to look for. Claude's answer had six findings and two warnings. The film shows four findings and one warning.

| Finding | Claude's figure | Our own sum |
|---|---|---|
| Mileage at 45p instead of petrol | about £468 | (138 days x 38 miles x 45p, less £560) x 26% |
| Working from home flat rate | about £31 | £10 x 12 months x 26% |
| Kit bought before starting | about £195 | £750 x 26% |
| Marriage Allowance | £252 | fixed amount, up to £252 |

It also found supplies and insurance, and a share of phone and broadband. It has only been run once, so expect answers to vary.

## Checked on GOV.UK, 29 December 2026

- Flat rate for cars and vans is 45p for the first 10,000 miles before 6 April 2026, and 55p from then. It replaces fuel, insurance, repairs and servicing. It can't be used for a vehicle whose costs or capital allowances were already claimed. `gov.uk/simpler-income-tax-simplified-expenses`, HMRC manual BIM75005.
- HMRC wants mileage records made at the time (BIM75005). A calendar helps, but the miles still need checking. Trips from home to many different clients can count when home is the base (BIM37620). A regular commute can't (BIM37605).
- Working from home: £10 a month for 25 to 50 hours. Same guide.
- Marriage Allowance: up to £252. The lower earner makes the claim. Can be backdated to 6 April 2022. `gov.uk/marriage-allowance`
- Costs before trading: up to seven years back, treated as paid on the first day (BIM46351, BIM46355). **Weakest point:** no page we read says outright that equipment counts this way under the cash basis, so the film only says to ask.
- Payments on account: half of this year's bill, paid towards next year's, due 31 January and 31 July. Not if the bill is under £1,000 or over 80% was taxed elsewhere. `gov.uk/understand-self-assessment-bill/payments-on-account`
- 26p saved per £1: 20% Income Tax plus 6% Class 4, for profits between £12,570 and £50,270.
- Return and payment due 31 January 2027. `gov.uk/self-assessment-tax-returns/deadlines`
