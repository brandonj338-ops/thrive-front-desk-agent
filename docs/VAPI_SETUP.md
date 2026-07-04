# Vapi Tools (same 6 for every client)

Server URL for ALL tools (change only the clientId per client):
`https://YOUR-URL/api/vapi/tool?clientId=<clientid>`

Set Async OFF for all. Names must be exact/lowercase.

## ask
Answer general questions (hours, location, services, FAQs).
{ "type":"object","properties":{ "question":{"type":"string"}, "language":{"type":"string","enum":["en","es"]} }, "required":["question"] }

## schedule
Book an appointment. Use local time ISO 8601 (e.g. 2026-07-06T14:00:00-04:00).
{ "type":"object","properties":{ "name":{"type":"string"},"email":{"type":"string"},"phone":{"type":"string"},"purpose":{"type":"string"},"startISO":{"type":"string"},"endISO":{"type":"string"} }, "required":["purpose","startISO","endISO"] }

## transfer
Ask whether to connect the caller to a human (returns the number or says take a message).
{ "type":"object","properties":{ "reason":{"type":"string"} } }

## message
Take a message / voicemail. Notifies the owner.
{ "type":"object","properties":{ "name":{"type":"string"},"phone":{"type":"string"},"email":{"type":"string"},"routeTo":{"type":"string"},"message":{"type":"string"},"priority":{"type":"string","enum":["normal","crisis"]} }, "required":["message"] }

## lead
Capture an interested caller who isn't ready to book.
{ "type":"object","properties":{ "name":{"type":"string"},"phone":{"type":"string"},"email":{"type":"string"},"interest":{"type":"string"} } }

## hours
Check if the business is currently open.
{ "type":"object","properties":{} }

## Phone transfer note
The actual call hand-off uses Vapi's built-in transferCall capability. Have the assistant call the
`transfer` tool first (to get the number and confirm availability), then perform the Vapi transfer
to that number. Configure the transfer destination in Vapi to match the client's transfer number.
