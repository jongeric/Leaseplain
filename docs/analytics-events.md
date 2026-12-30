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
| `cta_click` | Click on an in-content CTA card (`components/ContextCta.tsx`), a hero/bottom "start a lease check" button on `/lease-analyzer`, `/example-report`, `/how-it-works`, or the Analyze button on `/upload` (fires on every click, even if validation then blocks submission). | `components/TrackedCtaLink.tsx` → `trackCtaClick()` in `lib/analytics.ts`; `app/upload/UploadClient.tsx` | `cta_id`, `page_type` (first path segment, e.g. `blog`, `tenant-rights`), `page_path` (`location.pathname`) |
| `smb_banner_dismiss` | Visitor closes the Canadian commercial lease banner (`components/SmbBanner.tsx`). Needs to be added to the GTM trigger before it is forwarded to GA4. | `components/SmbBanner.tsx` | `page_type`, `page_path` |

`tool_name` values: `agi_checker`, `clause_checker`, `deposit_calculator`,
`deposit_interest_calculator`, `eviction_notice_checker`, `landlord_quiz`,
`lease_break_calculator`, `move_in_cost_calculator`, `move_out_notice_calculator`,
`notice_period_calculator`, `rent_increase_calculator`,
`rent_increase_date_calculator`, `tenant_rights_lookup`.

`cta_id` convention: `<route_with_underscores>_after_takeaways` / `_after_intro` (first card, after the Key Takeaways or intro) and `_before_faq` (second card). Templates use a fixed id plus `page_path`: `answers_after_answer`, `answers_before_read_more`, `ltb_forms_<code>_after_key_points`, `ltb_forms_<code>_before_faq`. Buttons: `lease_analyzer_hero`, `lease_analyzer_bottom`, `example_report_hero`, `example_report_bottom`, `how_it_works_hero`, `how_it_works_bottom`, `upload_analyze_submit`. The Canadian commercial lease banner uses `smb_banner_review_commercial_lease`.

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
