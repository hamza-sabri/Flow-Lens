# Clarifying questions

Pick at most 4 for the first round. Choose the ones whose answers would change the map or the verdict most. Make the options concrete, built from names you saw in the code, and leave room for the person's own answer. Skip anything the code, the docs or the conversation already answers.

## Always ask

- Do you want a flow map in the report? Suggest yes for pipelines and data flows (sources to outputs), no for a code review, a single service or a question without a flow. Skip it if the person already said.

## The business and the market

- What does this data become for the business? A price a customer sees, an invoice, a report, a model input, a dashboard?
- Who are the customers or users, and what decision do they make with it?
- What do the domain terms mean here? Teams often define words like "active user", "order", "session" or "customer" their own way. Ask before counting anything.
- Which segments matter most (top markets, products, regions, customer tiers)? Loss there outranks loss elsewhere.
- Of the problems already suspected, which one hurts the business most? It leads the top cards.
- Who owns the fixes: which team or person for each part of the code? Ask after tracing, with the names you saw in CODEOWNERS, commit history or docs as options.
- Are there outside rules on this data: regulation, contracts, SLAs, published methodology?

## The codebase

- Which branch or deployment runs in production? Name the candidates you found.
- Which of these look-alike tables, jobs or services is live, and which is legacy? Name the pairs you found.
- Where does the flow start for this map: the vendor feed, the raw landing table, or the first cleaned table?
- Where does it end: the database, the API, the UI, an export?
- Is any part owned by another team, or out of scope by agreement?
- Is there code you can't see that matters (another repo, a vendor system, manual steps, spreadsheets)?

## What "correct" means

- Which filters, caps and windows are intended, and which are suspected bugs? Name the ones you found.
- Should every input row reach the output, or is some loss expected (dedup, outlier removal)? How much is normal?
- What unit, currency, rounding and time zone should the output use?
- Is "latest wins" right for duplicates, or should they be combined?

## Expectations and numbers

- Are there known numbers to compare against: row counts, totals, vendor claims, an earlier report, a stakeholder's figure? Where are they?
- Is there a recent measurement file, dashboard or log with daily counts I can cite?
- What prompted this: an incident, a complaint, a migration, an audit? What does the person already suspect?

## Limits

- May I run queries? Any cost limits (for example, large warehouse scans), read-only rules, or environments that are off-limits?
- Is there anything I must not open or quote, such as credentials, personal data or customer names?

## The audience

- Who will read the lens: engineers fixing it, a manager deciding priority, a customer-facing team? This sets the headline, the depth and the wording.
- Will it be shared beyond people allowed to read this code? If so, keep code out and say so.
