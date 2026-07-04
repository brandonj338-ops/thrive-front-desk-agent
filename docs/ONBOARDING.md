# Onboard a New Client (5 minutes)

Every client is one JSON file in `/clients`. To add a business, copy the template, fill it in,
and give their Vapi assistant a URL with their client id. No code changes.

## Step 1 - Create the client config
1. Copy `clients/_template.json` to `clients/<clientid>.json` (lowercase, no spaces,
   e.g. `clients/joesplumbing.json`).
2. Fill in: business info, hours, greeting, services, FAQs, appointment types, transfer number,
   voicemail prompt, and owner notification email/phone.
3. Commit/upload. That's the whole "build" for a new client.

## Step 2 - Create their Vapi assistant
1. Duplicate your template assistant in Vapi.
2. Paste `docs/VAPI_SYSTEM_PROMPT_TEMPLATE.txt`, replacing {{BUSINESS_NAME}} and {{INDUSTRY}}.
   (Leave out the crisis block unless it's a nonprofit/health client.)
3. Set the First Message to the client's greeting (from their JSON `greeting.en`).
4. Add the 6 tools (see `docs/VAPI_SETUP.md`). For the Server URL, use:
   `https://YOUR-URL/api/vapi/tool?clientId=<clientid>`
   The `?clientId=` part is what makes the same backend serve this specific business.
5. Attach a phone number and publish.

## Step 3 - Test
Call the assistant and run: "What are your hours?", "I'd like to book", "Can I talk to someone?",
"Leave a message." Watch your backend logs for `POST /api/vapi/tool`.

## That's it
New client = 1 JSON file + 1 duplicated assistant + their phone number. This is what makes it a
product you can sell repeatedly instead of a custom build each time.
