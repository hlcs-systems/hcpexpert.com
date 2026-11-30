---
title: "OSHA action level (85 dBA) and noise monitoring rules"
description: "The 85 dBA action level of 29 CFR 1910.95: how dose and TWA are computed under Appendix A, when noise monitoring is required and when it is repeated."
h1: "The 85 dBA action level and noise monitoring"
summary: "The action level is an 8-hour time-weighted average of 85 dBA or, equivalently, a noise dose of fifty percent, computed under Appendix A. When information indicates that any exposure may reach it, the employer develops a monitoring program, repeats it when a change increases exposures as described in paragraph (d)(3), and notifies each employee exposed at or above the action level of the results."
theme: program
order: 2
sources:
  - label: "29 CFR 1910.95, Occupational noise exposure (eCFR)"
    cite: "Paragraphs (c), (d), (e), (f), (m)(3)(i) and Appendices A, G and I"
    url: "https://www.ecfr.gov/current/title-29/section-1910.95"
  - label: "NIOSH, Criteria for a Recommended Standard: Occupational Noise Exposure, Publication No. 98-126"
    cite: "Section 1.3, Noise Exposure Assessment (a recommendation, not an OSHA requirement)"
    url: "https://www.cdc.gov/niosh/docs/98-126/"
quotes:
  - source: ecfr-29-1910.95
    text: "For purposes of paragraphs (c) through (n) of this section, an 8-hour time-weighted average of 85 decibels or a dose of fifty percent shall also be referred to as the action level."
  - source: ecfr-29-1910.95
    text: "For an eight-hour workshift with the noise level constant over the entire shift, the TWA is equal to the measured sound level."
  - source: ecfr-29-1910.95
    text: "When information indicates that any employee's exposure may equal or exceed an 8-hour time-weighted average of 85 decibels, the employer shall develop and implement a monitoring program."
  - source: ecfr-29-1910.95
    text: "All continuous, intermittent and impulsive sound levels from 80 decibels to 130 decibels shall be integrated into the noise measurements."
  - source: ecfr-29-1910.95
    text: "The employer shall notify each employee exposed at or above an 8-hour time-weighted average of 85 decibels of the results of the monitoring."
related:
  - hearing-conservation-program
  - hearing-conservation-deadlines
  - recordkeeping-and-retention
  - baseline-audiogram
  - hearing-protector-attenuation
  - osha-vs-niosh
faq:
  - q: "Is the action level 85 dBA or a 50 percent dose?"
    a: "Both. Paragraph (c)(2) of 1910.95 calls an 8-hour time-weighted average of 85 decibels or a dose of fifty percent the action level, and Appendix A gives the formula that converts one into the other. A dose of 50 percent corresponds to a TWA of 85 dB."
  - q: "How often does noise monitoring have to be repeated?"
    a: "The standard sets no interval. Paragraph (d)(3) asks for monitoring to be repeated whenever a change in production, process, equipment or controls increases noise exposures so that additional employees may be exposed at or above the action level or the hearing protectors in use may no longer attenuate enough."
  - q: "Does a longer shift change the result?"
    a: "It changes the dose. In Appendix A the dose is 100 times C over T, where C is the total length of the work day in hours. Twelve hours at a constant 85 dBA give a dose of 75 percent, which Table A-1 converts to a TWA of 87.9 dB."
status: approved
reviewed: 2026-11-29
approvedHash: a3ccd643a684654fc67b60d2f3fad25d09ec36e9e98b399e75e509d84c6a0a3a
---

Everything in the hearing conservation program of 29 CFR 1910.95 hangs on one number: the exposure of the employee compared with the action level. This page is about that number, how the standard computes it, and the monitoring that produces it. What the program contains once the action level is reached is in [the program overview](/guide/hearing-conservation-program/).

## The rule

> For purposes of paragraphs (c) through (n) of this section, an 8-hour time-weighted average of 85 decibels or a dose of fifty percent shall also be referred to as the action level.
>
> *29 CFR 1910.95(c)(2)*

The sentence gives the same threshold in two units. The time-weighted average, or TWA, is a sound level in decibels on the A scale, slow response. The dose is a percentage. Appendix I defines the TWA as the sound level which, if constant over an 8-hour exposure, would result in the same noise dose as is measured. Paragraph (c)(1) adds that the exposure is computed under Appendix A and Table G-16a, without regard to the attenuation of any hearing protector.

## How the exposure is computed

Appendix A, which is mandatory, starts from the dose. For each sound level, Table G-16a gives a reference duration, T. The table halves the duration for every 5 dB:

| A-weighted sound level (dB) | 80 | 85 | 90 | 95 | 100 | 105 |
| --- | --- | --- | --- | --- | --- | --- |
| Reference duration, T (hours) | 32 | 16 | 8 | 4 | 2 | 1 |

When the level is constant, the dose in percent is D = 100 C/T, where C is the total length of the work day in hours. When the work day is made of periods at different levels, the fractions are added: D = 100 (C1/T1 + C2/T2 + ... + Cn/Tn). The dose is converted to a TWA with the formula TWA = 16.61 log10 (D/100) + 90, or read from Table A-1. The appendix notes the simplest case:

> For an eight-hour workshift with the noise level constant over the entire shift, the TWA is equal to the measured sound level.
>
> *29 CFR 1910.95, Appendix A, I(2)*

An example with fictitious numbers. An employee spends 4 hours at 90 dBA and 4 hours at 80 dBA.

| Period | Level | C (hours) | T (hours) | C/T |
| --- | --- | --- | --- | --- |
| 1 | 90 dBA | 4 | 8 | 0.500 |
| 2 | 80 dBA | 4 | 32 | 0.125 |
| Total | | 8 | | **0.625** |

The dose is 100 x 0.625 = 62.5 percent, and the TWA is 16.61 x log10 (0.625) + 90 = 86.6 dBA. Both are above the action level, although the employee spends half of the day at 80 dBA. Eight hours at a constant 85 dBA give 100 x 8/16 = 50 percent, exactly the action level, and "equal or exceed" in paragraph (c)(1) puts that employee inside the program.

## When monitoring is required

> When information indicates that any employee's exposure may equal or exceed an 8-hour time-weighted average of 85 decibels, the employer shall develop and implement a monitoring program.
>
> *29 CFR 1910.95(d)(1)*

The trigger is information that the exposure may reach the action level, not a measurement that already shows it. Paragraph (d) then says what the monitoring has to be:

| Paragraph | What it asks for |
| --- | --- |
| (d)(1)(i) | A sampling strategy designed to identify employees for inclusion in the hearing conservation program and to enable the proper selection of hearing protectors |
| (d)(1)(ii) | Representative personal sampling where high worker mobility, significant variations in sound level or a significant component of impulse noise make area monitoring generally inappropriate, unless the employer can show that area sampling produces equivalent results |
| (d)(2)(i) | All sound levels from 80 to 130 decibels integrated into the measurements |
| (d)(2)(ii) | Instruments calibrated to ensure measurement accuracy |
| (d)(3) | Monitoring repeated when a change increases exposures |

The lower limit of the measurement is below the action level itself:

> All continuous, intermittent and impulsive sound levels from 80 decibels to 130 decibels shall be integrated into the noise measurements.
>
> *29 CFR 1910.95(d)(2)(i)*

That is why the 4 hours at 80 dBA count in the example above.

## When monitoring is repeated

Paragraph (d)(3) ties the repetition to a change in production, process, equipment or controls that increases noise exposures to the extent that:

- additional employees may be exposed at or above the action level; or
- the attenuation provided by the hearing protectors in use may be rendered inadequate to meet the requirements of paragraph (j).

## Notification and observation

> The employer shall notify each employee exposed at or above an 8-hour time-weighted average of 85 decibels of the results of the monitoring.
>
> *29 CFR 1910.95(e)*

Paragraph (f) gives affected employees or their representatives an opportunity to observe any noise measurements conducted pursuant to the section. The records of the measurements, and how long they are kept, are in [what to keep and for how long](/guide/recordkeeping-and-retention/).

## What the standard does not say

- **It sets no interval for repeating the monitoring.** Paragraph (d)(3) depends on a change, not on a period of time. Appendix G, which is informational, observes that many companies choose to remonitor periodically, once every year or two. NIOSH recommends repeating the monitoring at least every 2 years when any exposure is at or above 85 dBA (Publication No. 98-126, section 1.3.2). That is a recommendation, not a requirement of 1910.95.
- **It gives no deadline and no form for the notification** of paragraph (e).
- **It does not choose between the sound level meter and the dosimeter.** Appendix G describes both. Paragraph (d)(1)(ii) decides only when personal sampling is the rule.
- **It does not say how often the instruments are calibrated.** Paragraph (d)(2)(ii) asks that they be calibrated to ensure measurement accuracy. Appendix G calls calibration before and after each use good professional practice.
- **It gives no rounding rule.** The comparison is "equal or exceed".

## What HCP Expert does with this

- Keeps the noise measurement with the exposure group, which is a set of departments and job titles at one location of the employer, together with the date, the employees on whom it was measured and the source document.
- Compares the measurement in force with the action level, by the 8-hour TWA in dBA, slow response, or by the dose in percent, and says which one decided. A measurement that brings only other metrics is shown as not assessable. HCP Expert does not convert between methods.
- Proposes the enrollment of an employee whose exposure group is at or above the action level. A person confirms or declines.
- Shows, on the exposure timeline of each job, which measurement was in force in each period. Measurements are added, corrected in a copy or voided with a reason, never edited.
- Lets the clinic set a review date for the measurement of each group and shows it when it has passed. The review date is a choice of the clinic, not a requirement of the standard.
