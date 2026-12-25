"use client";

import type React from "react";

import { useState } from "react";
import { useTrackToolResult } from "@/lib/useTrackToolResult";
import Navbar from "@/components/Navbar";
import BreadcrumbNav from "@/components/BreadcrumbNav";
import Footer from "@/components/Footer";
import { Clock, Info } from "lucide-react";
import FAQAccordion from "@/components/FAQAccordion";
import Link from "next/link";

type NoticeType =
  | "rent-increase"
  | "landlord-entry"
  | "tenant-ending"
  | "landlord-personal"
  | "eviction-nonpayment"
  | "eviction-cause";

interface NoticeInfo {
  period: string;
  legalBasis: string;
  form?: string;
  nonComplianceNote: string;
}

const NOTICE_DATA: Record<string, Record<NoticeType, NoticeInfo>> = {
  ON: {
    "rent-increase": {
      period: "90 days",
      legalBasis: "Residential Tenancies Act, s. 116 — written notice required before the effective date of the increase.",
      nonComplianceNote: "A rent increase notice with insufficient notice is void. Tenants do not have to pay the increase.",
    },
    "landlord-entry": {
      period: "24 hours",
      legalBasis: "Residential Tenancies Act, s. 27 — written notice must state the reason and time of entry (between 8 am–8 pm).",
      nonComplianceNote: "Entry without 24 hours notice may constitute illegal entry and can be challenged at the Landlord and Tenant Board.",
    },
    "tenant-ending": {
      period: "60 days before last day of rental period",
      legalBasis: "Residential Tenancies Act, s. 44 — tenant must give at least 60 days written notice ending on the last day of a rental period.",
      nonComplianceNote: "If insufficient notice is given, the tenant may be liable for rent beyond the move-out date.",
    },
    "landlord-personal": {
      period: "60 days",
      legalBasis: "Residential Tenancies Act, s. 48 — landlord or immediate family member moving in.",
      form: "Form N12 — landlord must pay 1 month's rent or offer another acceptable unit, unless they give 120 days' notice or more (for notices given on or after September 21, 2026)",
      nonComplianceNote: "If the landlord does not actually move in, the tenant can file a T5 application for bad-faith eviction. Substantial penalties may apply.",
    },
    "eviction-nonpayment": {
      period: "7 days",
      legalBasis: "Residential Tenancies Act, s. 59 — at least 7 days' notice for N4 notices given on or after September 21, 2026 (previously 14 days for monthly tenancies).",
      form: "Form N4 — Notice to End a Tenancy Early for Non-payment of Rent",
      nonComplianceNote: "The tenant can void the notice by paying all the rent owed before the landlord applies to the LTB. A landlord can only evict with an LTB order.",
    },
    "eviction-cause": {
      period: "20 days",
      legalBasis: "Residential Tenancies Act, ss. 61–68 — 20 days for a first N5 (damage, interfering with others, overcrowding) or a non-drug illegal act (N6); 10 days for wilful damage (N7) or a drug-related illegal act (N6).",
      form: "Form N5 — Notice to End a Tenancy Early for Interfering with Others, Damage or Overcrowding",
      nonComplianceNote: "If the tenant corrects the behavior within 7 days, the N5 is void. A second N5 within 6 months is non-voidable.",
    },
  },
  BC: {
    "rent-increase": {
      period: "3 months",
      legalBasis: "Residential Tenancy Act, s. 42 — written notice required at least 3 full rental months before effective date.",
      nonComplianceNote: "An increase without proper notice is unenforceable. The tenant can dispute it through the Residential Tenancy Branch.",
    },
    "landlord-entry": {
      period: "24 hours",
      legalBasis: "Residential Tenancy Act, s. 29 — written notice stating reason and time of entry required (between 8 am–9 pm).",
      nonComplianceNote: "Unauthorized entry may be grounds for a dispute resolution order or compensation claim.",
    },
    "tenant-ending": {
      period: "1 rental month",
      legalBasis: "Residential Tenancy Act, s. 45 — tenant must give 1 rental month written notice.",
      nonComplianceNote: "Insufficient notice may result in the tenant owing rent for the remaining notice period.",
    },
    "landlord-personal": {
      period: "3 months",
      legalBasis: "Residential Tenancy Act, s. 49 — Three Month Notice when the landlord or a close family member will occupy the unit (generated through the RTB web portal). Demolition or conversion requires a Four Month Notice.",
      nonComplianceNote: "The landlord or close family member must live in the unit for at least 12 months. Contact the Residential Tenancy Branch if they don't.",
    },
    "eviction-nonpayment": {
      period: "10 days",
      legalBasis: "Residential Tenancy Act, s. 46 — 10 Day Notice to End Tenancy for Unpaid Rent or Utilities, which can be served if rent is late by even one day.",
      form: "10 Day Notice to End Tenancy (RTB Form 30)",
      nonComplianceNote: "The tenant has 5 days to dispute the notice. If the tenant neither pays nor disputes, the landlord can ask for an Order of Possession through the RTB's direct request process.",
    },
    "eviction-cause": {
      period: "1 month",
      legalBasis: "Residential Tenancy Act, s. 47 — for cause including damage, illegal activity, or significant disturbance.",
      nonComplianceNote: "Tenant has 10 days to dispute through the Residential Tenancy Branch.",
    },
  },
  AB: {
    "rent-increase": {
      period: "3 tenancy months (monthly)",
      legalBasis: "Residential Tenancies Act (Alberta), s. 14 — at least 3 tenancy months' written notice for a monthly tenancy (12 tenancy weeks for weekly; 90 days for other periodic tenancies). No provincial cap.",
      nonComplianceNote: "An increase without 3 months' notice is unenforceable for the period without proper notice.",
    },
    "landlord-entry": {
      period: "24 hours",
      legalBasis: "Residential Tenancies Act (Alberta), s. 23 — written notice at least 24 hours before entry, stating the reason; entry between 8 a.m. and 8 p.m., not on a holiday or the tenant's day of religious worship (Sunday unless the tenant names another day).",
      nonComplianceNote: "Unauthorized entry may be grounds for a complaint to the Residential Tenancy Dispute Resolution Service.",
    },
    "tenant-ending": {
      period: "1 tenancy month (monthly tenancy)",
      legalBasis: "Residential Tenancies Act (Alberta), s. 8(1)(a) — for a monthly tenancy, notice on or before the first day of a tenancy month, effective the last day of that month.",
      nonComplianceNote: "Insufficient notice may result in the tenant owing rent for the remainder of the notice period.",
    },
    "landlord-personal": {
      period: "3 months (monthly periodic tenancy)",
      legalBasis: "Residential Tenancies Act (Alberta), ss. 6 and 8(1)(b) — for a monthly periodic tenancy, at least 3 tenancy months' written notice for a prescribed reason, such as the landlord or a relative moving in, or a sale where the buyer or a relative will move in. A fixed-term tenancy ends on its end date without notice.",
      nonComplianceNote: "Landlord must genuinely intend to use the premises; bad-faith eviction may result in damages.",
    },
    "eviction-nonpayment": {
      period: "At least 14 days",
      legalBasis: "Residential Tenancies Act (Alberta), s. 29 — at least 14 days' notice for non-payment of rent (a substantial breach). The notice must say the tenancy won't end if the tenant pays the rent due by the termination date.",
      nonComplianceNote: "Paying the rent due and any overdue rent by the termination date means the tenancy is not terminated (s. 29(3)). Tenant may apply to RTDRS to dispute.",
    },
    "eviction-cause": {
      period: "At least 14 clear days",
      legalBasis: "Residential Tenancies Act (Alberta), s. 29 — at least 14 days' notice for a substantial breach (such as damage or disturbing others); s. 30 allows 24 hours for significant damage or assault.",
      nonComplianceNote: "The tenant can object in writing before the termination date (s. 29(4)(b)); the landlord then needs an RTDRS or court order.",
    },
  },
  QC: {
    "rent-increase": {
      period: "3–6 months before lease end",
      legalBasis: "Civil Code of Québec, art. 1942 — notice of modification 3 to 6 months before the end of a lease of 12 months or more; 1 to 2 months before the end of a shorter lease or before the change for an indeterminate lease (10 to 20 days for a room).",
      nonComplianceNote: "Without proper notice, the lease renews at the same rent. The tenant may refuse the increase within 1 month of receiving notice.",
    },
    "landlord-entry": {
      period: "24 hours",
      legalBasis: "Civil Code of Québec, art. 1931 — 24 hours' notice to inspect, do work or show the dwelling; art. 1932 — visits to show it to a prospective tenant or buyer between 9 a.m. and 9 p.m.; art. 1933 — work between 7 a.m. and 7 p.m.",
      nonComplianceNote: "Unauthorized entry may be challenged before the Tribunal administratif du logement (TAL).",
    },
    "tenant-ending": {
      period: "3–6 months (12-month+ lease); 1–2 months (shorter or indeterminate lease)",
      legalBasis: "Civil Code of Québec, art. 1946 — a tenant who does not want to renew gives notice within the same timeframes as art. 1942: 3 to 6 months before the end of a lease of 12 months or more; 1 to 2 months for shorter leases; 1 to 2 months before leaving for an indeterminate lease (10 to 20 days for a room).",
      nonComplianceNote: "Insufficient notice may result in the tenant remaining liable for rent through the full notice period.",
    },
    "landlord-personal": {
      period: "6 months before lease end (1 month if the lease is 6 months or less)",
      legalBasis: "Civil Code of Québec, art. 1960 — notice of repossession at least 6 months before the lease expires (1 month if the term is 6 months or less); for an indeterminate lease, 6 months before the repossession date.",
      nonComplianceNote: "If repossession is not genuine, the tenant may seek damages and reinstatement through the TAL.",
    },
    "eviction-nonpayment": {
      period: "Special TAL process",
      legalBasis: "Civil Code of Québec, art. 1971 — the landlord can apply to the TAL to resiliate the lease if rent is more than three weeks late; there is no notice to vacate.",
      nonComplianceNote: "A landlord cannot evict a tenant for non-payment without a TAL order. Self-help eviction is illegal.",
    },
    "eviction-cause": {
      period: "Special TAL process",
      legalBasis: "Civil Code of Québec, art. 1863 — the landlord can apply to the TAL to resiliate the lease where the tenant's failure to meet their obligations causes serious injury.",
      nonComplianceNote: "Only the TAL can issue an eviction order. Landlords must not attempt to remove tenants without an order.",
    },
  },
  MB: {
    "rent-increase": {
      period: "3 months",
      legalBasis: "Residential Tenancies Act (Manitoba), s. 25(1) — written notice at least three months before the increase takes effect; s. 118(1) — no more than one increase in any 12-month period.",
      nonComplianceNote: "A landlord may not increase rent without this notice. Contact the Residential Tenancies Branch if your notice is late or incomplete.",
    },
    "landlord-entry": {
      period: "24 hours to 2 weeks",
      legalBasis: "Residential Tenancies Act (Manitoba), s. 54(1)(f) and 54(3) — written notice stating the purpose and a reasonable time of entry, given at least 24 hours and no more than 2 weeks before entry. Exceptions include emergencies and entry with your consent (s. 54(1)).",
      nonComplianceNote: "Contact the Residential Tenancies Branch if a landlord enters without proper notice.",
    },
    "tenant-ending": {
      period: "1 rental month",
      legalBasis: "Residential Tenancies Act (Manitoba), s. 87(2) — for a tenancy with no end date, give notice on or before the last day of a rental period, effective no earlier than the last day of the next rental period.",
      nonComplianceNote: "If your notice is short, it may not take effect on the date you chose. Check with the Residential Tenancies Branch.",
    },
    "landlord-personal": {
      period: "3 to 5 months (depends on local vacancy rate)",
      legalBasis: "Residential Tenancies Act (Manitoba), s. 98, and Residential Tenancies Regulation, M.R. 71/2010, s. 13 — 3 months if the local vacancy rate is 3% or higher, 4 months at 2% to 2.9%, 5 months below 2%.",
      nonComplianceNote: "If the landlord does not actually use the unit, the tenant may seek compensation through the RTB.",
    },
    "eviction-nonpayment": {
      period: "Move-out date set in the notice",
      legalBasis: "Residential Tenancies Act (Manitoba), s. 95.1 — if rent is still unpaid three days after it is due, the landlord may give a notice on the prescribed form stating the amount owed and a move-out date.",
      nonComplianceNote: "Paying the total amount in the notice (plus any allowed costs) by the move-out date avoids termination (s. 95.1(2)(c)). Unless you leave, the landlord can only regain possession under a writ of possession (s. 80(2)).",
    },
    "eviction-cause": {
      period: "1 rental period (5 days for serious cases)",
      legalBasis: "Residential Tenancies Act (Manitoba), s. 96(1)-(2) — at least 1 rental payment period, ending on the last day of a rental period, after a written warning you did not remedy; s. 96(3) — not earlier than 5 days for serious safety risks, extraordinary damage or extraordinary disturbance.",
      nonComplianceNote: "Contact the Residential Tenancies Branch if you want to dispute the notice.",
    },
  },
  SK: {
    "rent-increase": {
      period: "12 months (periodic tenancy)",
      legalBasis: "Residential Tenancies Act, 2006 (Saskatchewan), s. 54 — 12 months' written notice for a periodic tenancy (6 months for members of a prescribed landlord association). No increase in the first 18 months (12 for members) and no more than once every 12 months. Fixed-term increases use the two-month Notice of Intention process.",
      nonComplianceNote: "An increase without proper notice is unenforceable. Tenant can dispute at the Office of Residential Tenancies.",
    },
    "landlord-entry": {
      period: "24 hours to 7 days",
      legalBasis: "Residential Tenancies Act, 2006 (Saskatchewan), s. 45 — written notice at least 24 hours and no more than seven days before entry.",
      nonComplianceNote: "Unreasonable entry can be challenged at the Office of Residential Tenancies.",
    },
    "tenant-ending": {
      period: "1 month",
      legalBasis: "Residential Tenancies Act, 2006 (Saskatchewan), s. 56 — for a monthly tenancy, at least one month's notice, given by the day before rent is due.",
      nonComplianceNote: "Insufficient notice may result in liability for rent through the end of the notice period.",
    },
    "landlord-personal": {
      period: "2 months (1 month for a purchaser)",
      legalBasis: "Residential Tenancies Act, 2006 (Saskatchewan), s. 60(4)–(5) — at least two months' notice for a periodic tenancy when the landlord or a close family member will occupy the unit; s. 60(6) — one month when a purchaser will occupy it.",
      nonComplianceNote: "Landlord must genuinely intend to use the unit. Bad-faith evictions may result in compensation claims.",
    },
    "eviction-nonpayment": {
      period: "Immediate (once rent is 15 days late)",
      legalBasis: "Residential Tenancies Act, 2006 (Saskatchewan), s. 57 — the landlord can give an immediate notice once the tenant is at least 15 days in arrears.",
      nonComplianceNote: "Tenant can dispute at the ORT. Landlord must have an ORT order before removing the tenant.",
    },
    "eviction-cause": {
      period: "1 month",
      legalBasis: "Residential Tenancies Act, 2006 (Saskatchewan), s. 58 — at least one calendar month's notice for cause.",
      nonComplianceNote: "Landlord must apply for an ORT order before physically removing the tenant.",
    },
  },
  NS: {
    "rent-increase": {
      period: "4 months",
      legalBasis: "Residential Tenancies Act (Nova Scotia) — at least 4 months' written notice for year-to-year and month-to-month leases; increases are capped at 5% a year until December 31, 2027 (Nova Scotia Residential Tenancies guides (April 2025)).",
      nonComplianceNote: "An increase without 4 months' notice is invalid. Tenant can file with the Director of Residential Tenancies.",
    },
    "landlord-entry": {
      period: "24 hours",
      legalBasis: "Residential Tenancies Act (Nova Scotia) — written notice at least 24 hours and not more than 30 days before the day of entry, stating a time between 8 a.m. and 8 p.m. unless the tenant agrees to a different time (statutory condition 7).",
      nonComplianceNote: "Unauthorized entry may be grounds for a complaint and compensation order.",
    },
    "tenant-ending": {
      period: "1 month (month-to-month); 3 months (year-to-year)",
      legalBasis: "Residential Tenancies Act (Nova Scotia) — at least 1 full month's notice before the end of any month for a month-to-month lease; at least 3 full months before the anniversary date for a year-to-year lease (Nova Scotia Residential Tenancies guides (April 2025)).",
      nonComplianceNote: "Insufficient notice may result in liability for the full notice period's rent.",
    },
    "landlord-personal": {
      period: "At least 2 months (purchaser to occupy)",
      legalBasis: "Residential Tenancies Act (Nova Scotia) — the official guide lists no ground for the landlord to move in. If a building with 4 units or fewer is sold and the purchaser or a family member will live there, the landlord can give Form DR2 with an effective date at least 2 months after the tenant receives it (Nova Scotia Residential Tenancies guides (April 2025)).",
      nonComplianceNote: "The landlord must give the tenant the purchaser's sworn affidavit. The tenant can end the tenancy earlier with 10 days' notice.",
    },
    "eviction-nonpayment": {
      period: "10 days (once rent is 3 days late)",
      legalBasis: "Residential Tenancies Act (Nova Scotia) — once rent is 3 days late, the landlord can serve Form D. The tenant has 10 days to pay in full (which voids the notice), dispute it, or move out (Nova Scotia Residential Tenancies guides (April 2025)).",
      nonComplianceNote: "Tenant may apply to the Director of Residential Tenancies to dispute. An order is required for actual eviction.",
    },
    "eviction-cause": {
      period: "15 days",
      legalBasis: "Residential Tenancies Act (Nova Scotia) — Form E gives 15 days for breach of statutory condition 3 (good behaviour) or 4 (cleanliness and damage). For repeated late rent, illegal activity or serious disturbance, the landlord applies to the Residential Tenancies Program for a hearing (Nova Scotia Residential Tenancies guides (April 2025)).",
      nonComplianceNote: "Tenant may dispute. Landlord cannot remove tenant without a formal eviction order.",
    },
  },
  NB: {
    "rent-increase": {
      period: "6 months written notice",
      legalBasis: "Residential Tenancies Act (New Brunswick) — six months' written notice, once every 12 months and not in the first 12 months. Increases are capped at 3% in a 12-month period, up to 9% with approval; a tenant can ask for a review within 60 days (gnb.ca).",
      nonComplianceNote: "Notice without proper written form may be invalid. Tenant should document all communications.",
    },
    "landlord-entry": {
      period: "24 hours; 7 days for routine maintenance",
      legalBasis: "Residential Tenancies Act (New Brunswick) — at least 24 hours' notice for viewings and inspections, and at least seven days' written notice for routine maintenance or normal repairs; entry for repairs only between 8 a.m. and 8 p.m., not on Sundays or holidays (gnb.ca).",
      nonComplianceNote: "Unauthorized entry may be raised as a complaint with the Tenant and Landlord Relations Office.",
    },
    "tenant-ending": {
      period: "1 month (month-to-month); 3 months (year-to-year)",
      legalBasis: "Residential Tenancies Act (New Brunswick) — one full month's notice for a month-to-month tenancy; 3 months before the end of the lease year for a year-to-year tenancy (gnb.ca).",
      nonComplianceNote: "Insufficient notice may result in continued rent liability.",
    },
    "landlord-personal": {
      period: "1 month (month-to-month); 3 months (year-to-year)",
      legalBasis: "Residential Tenancies Act (New Brunswick), s. 24.12(1)(a) — the landlord must intend in good faith that they, their spouse, child, parent or spouse's parent will live there for at least three consecutive months. Notice periods under s. 24(1): at least one month before the end of a month (month-to-month) or three months before the end of the lease year (year-to-year).",
      nonComplianceNote: "The tenant can ask a residential tenancies officer to review the notice within 15 days of receiving it (s. 24.12(3)).",
    },
    "eviction-nonpayment": {
      period: "7 days to pay (15 days for a repeat notice)",
      legalBasis: "Residential Tenancies Act (New Brunswick) — a Notice to Vacate for unpaid rent; paying within 7 days cancels it. A repeat Final Notice to Vacate gives at least 15 days (gnb.ca).",
      nonComplianceNote: "The tenant may dispute the notice with the Tenant and Landlord Relations Office. Only a Residential Tenancies Officer or a Court of King's Bench judge can evict a tenant.",
    },
    "eviction-cause": {
      period: "Set by a residential tenancies officer",
      legalBasis: "Residential Tenancies Act (New Brunswick), s. 5 — the landlord serves a notice of the complaint; if the tenant doesn't comply in the prescribed time, a residential tenancies officer can investigate and serve a notice to quit with a move-out date they choose (s. 5(4)). For extensive damage, the landlord can ask the officer to serve a notice to quit directly (s. 5.1).",
      nonComplianceNote: "Only a residential tenancies officer can serve this notice to quit; self-help eviction is prohibited.",
    },
  },
  PE: {
    "rent-increase": {
      period: "3 months",
      legalBasis: "Residential Tenancy Act (PEI), s. 48 — no more than once every 12 months, with at least 3 months' written notice on the approved form, up to the Allowable Annual Rent Increase set by the Director (2.1% for 2027). A larger increase needs a Form 9 application to the Rental Office.",
      nonComplianceNote: "An improper increase can be challenged with a Return of Rent claim at the Rental Office.",
    },
    "landlord-entry": {
      period: "24 hours",
      legalBasis: "Residential Tenancy Act (PEI), s. 23 — 24 hours' written notice for repairs, inspections, viewing by a potential purchaser, or showings, unless there is an emergency or the tenant agrees. The Act sets entry hours (9 a.m. to 9 p.m.) only for showing the unit to a prospective tenant after the tenancy is ending.",
      nonComplianceNote: "Unauthorized entry can be raised with the PEI Rental Office.",
    },
    "tenant-ending": {
      period: "1 month",
      legalBasis: "Residential Tenancy Act (PEI), s. 55(2) — for a month-to-month tenancy, at least one month after the landlord receives the notice, ending the day before rent is due. A fixed-term tenancy can't end before its end date (s. 55(3)).",
      nonComplianceNote: "Insufficient notice may result in rent liability through the full notice period.",
    },
    "landlord-personal": {
      period: "4 months",
      legalBasis: "Residential Tenancy Act (PEI), s. 62 — an individual landlord who in good faith needs the unit for at least a year for themselves, a spouse, child, parent, dependant or caregiver; at least 4 months' notice, ending on the last day of a rental period or the fixed term. The tenant has 1 month to dispute (s. 62(4)).",
      nonComplianceNote: "The landlord must pay one month's rent plus reasonable moving expenses, or offer another acceptable unit (s. 72).",
    },
    "eviction-nonpayment": {
      period: "20 days (10 to pay or dispute)",
      legalBasis: "Residential Tenancy Act (PEI), s. 60 — from the day after rent is due, a notice effective at least 20 days after the tenant receives it. Within 10 days the tenant can pay the overdue rent (which cancels the notice) or dispute it (s. 60(4)).",
      nonComplianceNote: "Only the Rental Office can order an eviction.",
    },
    "eviction-cause": {
      period: "1 month (10 days to dispute)",
      legalBasis: "Residential Tenancy Act (PEI), s. 61 — for cause, at least one month after the tenant receives the notice, ending the day before rent is due. The tenant can dispute it with the Director within 10 days (s. 61(5)).",
      nonComplianceNote: "Only the Rental Office can order an eviction. The landlord cannot force the tenant out without an order.",
    },
  },
  NL: {
    "rent-increase": {
      period: "6 months (monthly or fixed term)",
      legalBasis: "Residential Tenancies Act, 2018 (Newfoundland & Labrador), s. 16 — once in 12 months, not in the first 12 months, and not during a fixed term; written notice at least 6 months before the increase (8 weeks for week-to-week). The Act sets no cap on the amount.",
      nonComplianceNote: "Notice without the required details may be invalid. Tenant can apply to the Director of Residential Tenancies.",
    },
    "landlord-entry": {
      period: "24 hours",
      legalBasis: "Residential Tenancies Act, 2018 (Newfoundland & Labrador), s. 10(1), statutory condition 5 — 24 hours' written notice of the entry time, at a reasonable time (4 hours' reasonable effort to show the unit after notice of termination).",
      nonComplianceNote: "Unauthorized entry may be grounds for a complaint and compensation order.",
    },
    "tenant-ending": {
      period: "1 month (2 months for a fixed term)",
      legalBasis: "Residential Tenancies Act, 2018 (Newfoundland & Labrador), s. 18(1) — at least one month before the end of a rental period for a monthly tenancy; 2 months before the end of a fixed term.",
      nonComplianceNote: "Insufficient notice may result in liability for the remaining notice period's rent.",
    },
    "landlord-personal": {
      period: "3 months",
      legalBasis: "Residential Tenancies Act, 2018 (Newfoundland & Labrador), s. 18(2) — at least 3 months before the end of a rental period (monthly) or the term (fixed term); the Act does not require a reason.",
      nonComplianceNote: "Tenants can apply to the Director of Residential Tenancies if they believe the notice is invalid.",
    },
    "eviction-nonpayment": {
      period: "10 days (once rent is 5 days late)",
      legalBasis: "Residential Tenancies Act, 2018 (Newfoundland & Labrador), s. 19(1)(b) — when rent is 5 or more days overdue, a notice with a move-out date at least 10 days after it is served (3 days for week-to-week).",
      nonComplianceNote: "Paying all the overdue rent before the date in the notice keeps the tenancy in place (s. 19(2)).",
    },
    "eviction-cause": {
      period: "1 month (5 days for interference)",
      legalBasis: "Residential Tenancies Act, 2018 (Newfoundland & Labrador), s. 20(2)–(3) — after written notice of a breach of a material term that is not fixed, at least one month before the end of a rental period; s. 24 — 5 days for unreasonably interfering with the landlord or other tenants.",
      nonComplianceNote: "Landlord must apply for a Director's order; self-help eviction is illegal.",
    },
  },
};

const NOTICE_TYPE_LABELS: Record<NoticeType, string> = {
  "rent-increase": "Rent Increase",
  "landlord-entry": "Landlord Entry (Non-Emergency)",
  "tenant-ending": "Tenant Ending Tenancy",
  "landlord-personal": "Landlord Ending Tenancy (Personal Use)",
  "eviction-nonpayment": "Eviction – Non-Payment of Rent",
  "eviction-cause": "Eviction – Cause (damage, disturbance, etc.)",
};

const PROVINCE_LABELS: Record<string, string> = {
  ON: "Ontario",
  BC: "British Columbia",
  AB: "Alberta",
  QC: "Quebec",
  MB: "Manitoba",
  SK: "Saskatchewan",
  NS: "Nova Scotia",
  NB: "New Brunswick",
  PE: "Prince Edward Island",
  NL: "Newfoundland & Labrador",
};

export default function NoticePeriodClient({ children }: { children?: React.ReactNode }) {
  const [province, setProvince] = useState("");
  const [noticeType, setNoticeType] = useState<NoticeType | "">("");

  const result =
    province && noticeType ? NOTICE_DATA[province]?.[noticeType] ?? null : null;

  useTrackToolResult(
    "notice_period_calculator",
    result ? `${province}:${noticeType}` : null,
    { province, notice_type: noticeType }
  );

  return (
    <div className="flex flex-col min-h-full">
      <Navbar />
      <main id="main-content" className="flex-1 py-12 px-4 bg-slate-50">
        <div className="max-w-2xl mx-auto">
          <BreadcrumbNav
            className="mb-6 justify-center"
            withSchema={false}
            items={[{ label: "Home", href: "/" }, { label: "Tools", href: "/tools" }, { label: "Notice Period Calculator" }]}
          />
          <div className="text-center mb-10">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-50 rounded-xl mb-4">
              <Clock className="w-6 h-6 text-blue-600" />
            </div>
            <h1 className="text-3xl font-bold text-slate-900 mb-2">Notice Period Calculator</h1>
            <p className="text-slate-500 text-sm max-w-md mx-auto">
              Find out the legally required notice period for any tenancy situation in your province.
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 mb-6">
            <div className="flex flex-col gap-4">
              <div>
                <label htmlFor="notice-field-1" className="block text-sm font-medium text-slate-700 mb-1.5">Province</label>
                <select id="notice-field-1"
                  value={province}
                  onChange={(e) => setProvince(e.target.value)}
                  className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
                >
                  <option value="">Select province…</option>
                  <option value="ON">Ontario</option>
                  <option value="BC">British Columbia</option>
                  <option value="AB">Alberta</option>
                  <option value="QC">Quebec</option>
                  <option value="MB">Manitoba</option>
                  <option value="SK">Saskatchewan</option>
                  <option value="NS">Nova Scotia</option>
                  <option value="NB">New Brunswick</option>
                  <option value="PE">Prince Edward Island</option>
                  <option value="NL">Newfoundland &amp; Labrador</option>
                </select>
              </div>

              <div>
                <label htmlFor="notice-field-2" className="block text-sm font-medium text-slate-700 mb-1.5">Notice Type</label>
                <select id="notice-field-2"
                  value={noticeType}
                  onChange={(e) => setNoticeType(e.target.value as NoticeType | "")}
                  className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
                >
                  <option value="">Select notice type…</option>
                  {(Object.keys(NOTICE_TYPE_LABELS) as NoticeType[]).map((key) => (
                    <option key={key} value={key}>
                      {NOTICE_TYPE_LABELS[key]}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {result && province && noticeType && (
              <div aria-live="polite" className="mt-6 bg-blue-50 border border-blue-200 rounded-xl p-5">
                <div className="flex items-start gap-3 mb-4">
                  <Clock className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-semibold text-blue-600 uppercase tracking-wide mb-1">
                      {PROVINCE_LABELS[province]} — {NOTICE_TYPE_LABELS[noticeType]}
                    </p>
                    <p className="text-2xl font-bold text-slate-900">{result.period}</p>
                  </div>
                </div>

                <div className="flex flex-col gap-3 text-sm">
                  <div>
                    <p className="font-semibold text-slate-700 mb-0.5">Legal Basis</p>
                    <p className="text-slate-600">{result.legalBasis}</p>
                  </div>

                  {result.form && (
                    <div>
                      <p className="font-semibold text-slate-700 mb-0.5">Required Form / Document</p>
                      <p className="text-blue-700 font-medium">{result.form}</p>
                    </div>
                  )}

                  <div className="bg-white border border-blue-100 rounded-lg p-3">
                    <div className="flex items-start gap-2">
                      <Info className="w-4 h-4 text-blue-500 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="font-semibold text-slate-700 mb-0.5 text-xs uppercase tracking-wide">If proper notice is not given</p>
                        <p className="text-slate-600">{result.nonComplianceNote}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-sm text-amber-800 mb-8">
            <strong>Not legal advice.</strong> Notice rules can change. Always verify with your provincial tenancy authority or a legal professional.
          </div>

          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 mb-8 text-center">
            <p className="text-slate-700 text-sm mb-3">Have a lease you want reviewed? LeasePlain analyzes the full text and flags concerning clauses.</p>
            <Link href="/upload" className="inline-flex items-center gap-2 bg-indigo-600 text-white font-semibold px-5 py-2.5 rounded-xl hover:bg-indigo-700 transition-colors text-sm">
              Analyze My Lease Free
            </Link>
          </div>

          <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
          <FAQAccordion items={[
            {
              q: "What happens if my landlord doesn't give proper notice?",
              a: "It's likely invalid. In Ontario, a Notice of Entry without 24 hours notice can be challenged at the LTB. A rent increase notice with insufficient notice is void. Document the violation in writing.",
            },
            {
              q: "Does the notice period include weekends and holidays?",
              a: "Yes, notice periods are calendar days, not business days, unless your provincial law specifies otherwise.",
            },
            {
              q: "Can I waive the notice period?",
              a: "In most provinces, you can agree to a shorter notice period in writing at the time the notice is needed (not in the lease). Pre-signed lease waivers of notice rights are generally unenforceable.",
            },
            {
              q: "What's the difference between notice to end tenancy and an eviction notice?",
              a: "A notice to end tenancy gives the tenant a deadline to vacate. An eviction order comes from a tribunal after the landlord applies. The landlord cannot physically remove a tenant without a tribunal order — even after a notice period expires.",
            },
            {
              q: "Do notice periods differ for fixed-term vs month-to-month leases?",
              a: "Yes. Month-to-month tenancies have clear notice rules. What happens at the end of a fixed term depends on the province. In Ontario and some other provinces, a fixed-term tenancy continues as a periodic tenancy unless the tenant gives written notice or the landlord has a legal ground to end it. In Alberta and New Brunswick, a fixed-term lease ends on its end date. Check your province's rules below.",
            },
          ]} />
        </div>
        {children && <div className="max-w-3xl mx-auto">{children}</div>}
      </main>
      <Footer />
    </div>
  );
}
