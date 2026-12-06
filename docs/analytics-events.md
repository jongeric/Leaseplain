# Analytics events (GTM dataLayer → GA4)

All events are pushed to `window.dataLayer` by `lib/analytics.ts` and picked up
by the GTM container **GTM-WMMH9S7S** (loaded in `app/layout.tsx`).

**No PII is ever sent**: no lease text, names, emails, phone numbers, URLs
typed by the user or form field values. Params are enums, slugs, provinces and counts.

## Events

| Event | Fires when | Where (code) | Params |
|---|---|---|---|
| `lease_upload_started` | A valid PDF is chosen/dropped, **or** lease text is pasted (or typed to the 100-char minimum). Text fires at most once per visit to /upload; each PDF chosen fires once. | `app/upload/UploadClient.tsx` | `method`: `"pdf"` \| `"text"` |
| `lease_analysis_completed` | The analysis result first renders on `/analysis/[id]` after a fresh upload. Not re-sent on reloads or revisits of the report. | set up in `app/upload/UploadClient.tsx`, fired in `app/analysis/[id]/AnalysisContent.tsx` | `method`, `duration_ms` (submit → API response), `page_count` (PDF only, when the PDF could be read in the browser) |
| `lease_analysis_failed` | `/api/analyze` returns an error, or the request fails. Also when a chosen file is rejected (not PDF / over 10 MB). | `app/upload/UploadClient.tsx` | `error_type`: `timeout` \| `rate_limited` \| `server_error` \| `bad_request` \| `network_error` \| `invalid_response` \| `invalid_file_type` \| `file_too_large`; `method` (not sent for file rejections) |
| `tool_used` | A `/tools/*` calculator shows a result (button click, or for live calculators the first time a given result appears). | each `app/tools/*/*Client.tsx` | `tool_name` (see below); also `province`, `result`, `scenario_id`, `notice_type` or `flags_found` where relevant |
| `letter_generated` | User copies or prints a letter on `/letters/[slug]`. | `components/LetterGenerator.tsx` | `letter_type` (letter slug), `output_method`: `copy` \| `print` |
| `clause_scan_used` | Homepage hero clause scanner runs (Scan button or an example chip). | `components/HeroClauseScanner.tsx` | `clause_type`: `custom` \| `example_entry` \| `example_deposit` \| `example_repairs`; `flags_found` |
| `lawyer_application_submitted` | The "get listed" form submits successfully (on /for-lawyers, /tenant-lawyer and /tenant-lawyer/[city]). | `components/GetListedForm.tsx` | `page_path` |
| `lawyer_contact_click` | Click on a listed professional's contact link on `/tenant-lawyer/[city]`. | `components/LawyerCard.tsx` → `components/TrackedLawyerContactLink.tsx` | `city` (slug), `contact_method`: `phone` \| `email` \| `website` |
| `cta_click` | In-content CTA click (P5 CTA component). Call `trackCtaClick({ cta_id, page_type })` from the click handler. | helper in `lib/analytics.ts` (P5 wires it up) | `cta_id`, `page_type`, `page_path` (defaults to `location.pathname`) |

`tool_name` values: `agi_checker`, `clause_checker`, `deposit_calculator`,
`deposit_interest_calculator`, `eviction_notice_checker`, `landlord_quiz`,
`lease_break_calculator`, `move_in_cost_calculator`, `move_out_notice_calculator`,
`notice_period_calculator`, `rent_increase_calculator`,
`rent_increase_date_calculator`, `tenant_rights_lookup`.

## Firing once per action

- Button/handler-driven events fire from event handlers, which React does not double-invoke.
- Effect-driven events are guarded: `lease_analysis_completed` uses a one-time sessionStorage marker plus `trackOnce()`; live calculators use `useTrackToolResult()` (ref-guarded per result key). This stops StrictMode's double-run effects and re-renders from sending duplicates.

## GTM setup (manual)

1. **Variables → Built-in**: enable `Event`. Then create **Data Layer Variables** (Version 2) for the params you want in GA4:
   `method`, `duration_ms`, `page_count`, `error_type`, `tool_name`, `province`, `result`,
   `letter_type`, `output_method`, `clause_type`, `flags_found`, `city`, `contact_method`,
   `cta_id`, `page_type`, `page_path`, `scenario_id`, `notice_type`.
2. **Trigger**: Custom Event, regex match on the event name:
   `^(lease_upload_started|lease_analysis_completed|lease_analysis_failed|tool_used|letter_generated|clause_scan_used|lawyer_application_submitted|lawyer_contact_click|cta_click)$`
3. **Tag**: Google Analytics: GA4 Event. Measurement ID is the GA4 web stream's ID. Event name `{{Event}}`. Add event parameters mapped to the variables from step 1. Fire on the trigger from step 2.
4. In **GA4 → Admin → Custom definitions**, register the params you want to report on as event-scoped custom dimensions (`tool_name`, `letter_type`, `city`, `error_type`, `cta_id`, `page_type`, `method`, `province`…) and `duration_ms` / `page_count` as custom metrics.
5. Key events already created in GA4: `lease_upload_started`, `lease_analysis_completed`, `tool_used`, `letter_generated`, `lawyer_application_submitted`, `lawyer_contact_click`.
6. Check in GTM **Preview**: each action should show exactly one matching event in the dataLayer.
