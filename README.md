# Jeevan Jyot Kaur | Amritsar East

An independent multilingual public profile. The source record is in `src/content.ts`. It distinguishes Assembly records, media coverage, and reference datasets. Project statuses refer to the dated reports. SHE Society's website and Grokipedia were inaccessible during research. The portrait is attributed to PRS Legislative Research and retained at its source resolution.

## Local development

Use Node.js 22.12+ and run `npm ci`, `npm run dev`, or `npm run build`. The static production output is `dist/`. Sites deployment uses `.openai/hosting.json`.

## Information assistant and grievance workflow

The assistant retrieves curated excerpts by multilingual keyword matching and cites the originating records. It runs in the browser, needs no API credentials, and has no generative model. The grievance demo generates browser-local sample references, category filtering, status changes, and JSON export. Its sample controls accept no identity details or attachments. Visitors can file or track real cases on the Government of Punjab's grievance portal. The deployment requires no database or environment variables.

A live office-managed system would require an authorised operator and provisioned authentication, database, protected attachment storage, anti-abuse controls, and a defined retention policy. A generative RAG integration requires a provisioned model and retrieval service.

## Editorial redesign

The visual identity uses ivory, charcoal and burnt orange. The three WebP illustrations are original generated artwork for the architectural hero, social impact story and constituency explorer. The portrait remains the attributed PRS photograph. The sample grievance flow uses preset localities and descriptions and preserves earlier browser records. The floating assistant retains the thread while collapsed.
