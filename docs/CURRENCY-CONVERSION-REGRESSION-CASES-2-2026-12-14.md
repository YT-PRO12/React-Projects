# Currency conversion regression cases

- Reject negative, non-finite, and non-decimal amount inputs.
- Reject zero, negative, and non-finite exchange rates.
- Preserve two-decimal output formatting for ordinary values.
- Guard multiplication overflow before formatting the result.
- Keep rate validation separate from amount parsing.

Review note: these are regression expectations. They are not a claim that the checks have been executed.
