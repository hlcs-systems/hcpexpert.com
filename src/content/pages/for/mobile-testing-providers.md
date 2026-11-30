---
title: "Software for mobile audiometric testing providers"
description: "How HCP Expert fits a mobile audiometric testing provider: the mobile test van baseline rule, planning a visit, the queue of the day, calibration and review."
h1: "For mobile audiometric testing providers"
lede: "You test at the employer's site, for many employers, with your own audiometers and test rooms. HCP Expert keeps the equipment with every test and tells you who is due before you plan the visit."
layout: prose
crumbs: []
schemaType: WebPage
status: approved
reviewed: 2026-11-29
approvedHash: 4edf1491f22b54fa98cb3b847f368556aa9fb4584732e8546ec6014d2563ef27
---

A mobile provider does the same audiometric testing a clinic does, with two differences that matter for the record: the equipment travels, and the calendar is made of visits. This page covers what HCP Expert does for each.

## The mobile test van in the standard

The standard gives a longer deadline for the baseline audiogram when testing is done with a mobile test van:

> Where mobile test vans are used to meet the audiometric testing obligation, the employer shall obtain a valid baseline audiogram within 1 year of an employee's first exposure at or above the action level.
>
> *29 CFR 1910.95(g)(5)(ii)*

The same paragraph adds a condition: when the baseline audiogram is obtained more than 6 months after the first exposure, the employee wears hearing protectors for the period beyond those six months, until the baseline is obtained.

In HCP Expert the mobile test van is a setting of the program of each employer client. With it on, the baseline audiogram comes due at 1 year instead of 6 months, and the line of the worker says that hearing protectors are required after the sixth month, until the baseline exists.

## Planning a visit

- **Who is due at this employer.** The Worklist filters by client and shows baseline, annual and retest audiograms with the date each one is due. The block "Not due yet" lists the tests that come due further ahead, so one visit can cover them.
- **The queue of the day.** Workers are added to the queue of a future day one by one or in a batch, from the Worklist. On the day, the queue lists them in the order they arrive.
- **The test opens from the queue** with the worker, the date and the purpose filled in.
- **The list goes with you.** Each section of the Worklist exports to .xlsx or CSV.

## The audiometer and the test room go with every test

- **Audiometers** are registered with the model and the serial number. Calibration records are added or voided with a reason, never edited, and the state of the calibration is evaluated on the date of each test. <span class="cite">1910.95(h)(5)</span>
- **The check before each day's use** is recorded where the audiometer is chosen for the test, and the page flags when it is missing. <span class="cite">1910.95(h)(5)(i)</span>
- **Test rooms** are registered with their background sound pressure levels, compared with Table D-1. <span class="cite">1910.95(h)(4); Appendix D</span>
- **The test record** shows the examiner, the audiometer and the date of its last calibration, as the standard lists. <span class="cite">1910.95(m)(2)(ii)</span>

Appendix D sets the maximum levels and does not say how often a room has to be measured again. HCP Expert shows the date of the measurement and does not invent a due date for the next one.

## Tests taken on paper

When a test is written on paper in the field, someone else can type it later. The person who performed the test is named, receives the typed test for checking against the original, and is the one who completes it. The typist never completes a test.

## Review and signature

The technician who performs the tests is responsible to an audiologist, otolaryngologist or physician, under 29 CFR 1910.95(g)(3). In HCP Expert the test records wait in the signature queue of the professional the record names, who can sign several in one session. More on the page [for professional supervisors](/for/professional-supervisors/).

After a visit, what the results set in motion appears on the Worklist with its dates: the written notice to the employee, the retest option and the OSHA 300 item. The [software page](/hearing-conservation-software/) follows those steps.

## What to know before you try it

- HCP Expert runs in a web browser and needs a connection. There is no offline mode today.
- Thresholds are entered by a person, typed or clicked on the audiogram. HCP Expert does not read them from the audiometer today.
- The free trial runs for seven days on fictional data only, with a complete sample program.
