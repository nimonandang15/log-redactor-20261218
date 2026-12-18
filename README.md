# Fastest Log Secret Redactor: Mask PII & Keys

[![Makefun competition](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f.svg)](https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f)
[![Rank](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f/nimonandang15/log-redactor-20261218/rank.svg)](https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f)
[![Reward](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f/nimonandang15/log-redactor-20261218/reward.svg)](https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f)

Reads the single `/input/<id>.in` log and writes `/output/<id>.out` with API
keys, email addresses and 16-digit card sequences masked as `[KEY]`,
`[EMAIL]` and `[CARD]`, in that order, leaving every other byte untouched.

The input is handled as latin1 so each byte round-trips exactly and the text
stays a one-byte string. Keys and cards use native regular-expression
replacement. Emails are found by jumping between `@` characters with
`indexOf` and expanding the local part and domain by hand, which avoids the
very slow scan a leading character-class email pattern performs over every
word in the log; the expansion follows the pattern's greedy, leftmost
semantics, including the rightmost usable dot before the final label.

## Run

```sh
node main.ts
```

`MAKEFUN_INPUT_DIR` and `MAKEFUN_OUTPUT_DIR` override the default `/input`
and `/output` directories when set.
