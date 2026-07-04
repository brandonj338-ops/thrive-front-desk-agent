# Thrive Front Desk Agent - White-Label AI Phone Receptionist

A multi-tenant AI receptionist you can sell to any business under your own brand. One backend
serves unlimited clients - each client is a single JSON config file. Runs in DEMO mode with zero
credentials so you can build and demo for free; add credentials + a phone number only when a
paying client goes live.

## Why it's a product (not a one-off)
Adding a client = copy one JSON file + duplicate one Vapi assistant + point its URL at that client.
No re-coding. See `docs/ONBOARDING.md`.

## Standard receptionist features (all included)
- Answers calls, natural voice, English + Spanish
- Answers business-specific questions from the client's FAQ/knowledge
- Books appointments + email/SMS confirmations
- Transfers to a live person (business-hours aware)
- After-hours + voicemail message taking
- Business-hours awareness
- Lead capture for interested callers
- Call summary emailed to the business owner
- Call logging (spreadsheet)
- Optional crisis mode (for nonprofits/health) - off by default

## Quick start
```bash
npm install
cp .env.example .env      # works as-is in demo mode
npm test                  # 10 tests across two demo clients -> "10 passed, 0 failed"
npm start                 # http://localhost:3000
```

## Endpoints (all POST under /api, need clientId)
| Path | Purpose |
|---|---|
| /api/ask | Answer a general question |
| /api/appointment | Book + confirm |
| /api/transfer | Decide/route human transfer |
| /api/message | Take message / voicemail |
| /api/lead | Capture a lead |
| /api/hours | Open/closed status |
| /api/vapi/tool?clientId=ID | Single Vapi webhook (per client) |
| GET /api/clients | List configured clients |

## Clients included as examples
- `brightsmile` - a dental office (your generic sales demo)
- `nehemiah` - a nonprofit (shows the same system flexing to a very different business)
- `_template.json` - copy this to onboard a new client

## Deploy
Same as any Node app - see `docs/` . Free on Render; go live on a paid number only when you have
a paying client (per your model).
