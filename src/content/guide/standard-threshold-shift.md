---
title: "Standard threshold shift (STS): OSHA definition and math"
description: "What OSHA counts as a standard threshold shift under 29 CFR 1910.95(g)(10), how to calculate it for each ear, the age correction, and what happens next."
h1: "Standard threshold shift (STS): the definition and the calculation"
summary: "A standard threshold shift is a change in hearing threshold, relative to the baseline audiogram, of an average of 10 dB or more at 2000, 3000 and 4000 Hz in either ear. Each ear is calculated on its own, the age correction of Appendix F is optional, and a confirmed shift starts a 21-day clock to inform the employee in writing."
theme: sts
order: 11
sources:
  - label: "29 CFR 1910.95, Occupational noise exposure (eCFR)"
    cite: "Paragraphs (g)(7), (g)(8), (g)(9) and (g)(10)"
    url: "https://www.ecfr.gov/current/title-29/section-1910.95"
  - label: "29 CFR 1904.10, Recording criteria for cases involving occupational hearing loss (eCFR)"
    cite: "Paragraphs (a) and (b)(3)"
    url: "https://www.ecfr.gov/current/title-29/section-1904.10"
quotes:
  - source: ecfr-29-1910.95
    text: "As used in this section, a standard threshold shift is a change in hearing threshold relative to the baseline audiogram of an average of 10 dB or more at 2000, 3000, and 4000 Hz in either ear."
  - source: ecfr-29-1910.95
    text: "In determining whether a standard threshold shift has occurred, allowance may be made for the contribution of aging (presbycusis) to the change in hearing level by correcting the annual audiogram according to the procedure described in appendix F: Calculation and Application of Age Correction to Audiograms."
  - source: ecfr-29-1910.95
    text: "If the annual audiogram shows that an employee has suffered a standard threshold shift, the employer may obtain a retest within 30 days and consider the results of the retest as the annual audiogram."
  - source: ecfr-29-1910.95
    text: "the employee shall be informed of this fact in writing, within 21 days of the determination."
  - source: ecfr-29-1904.10
    text: "You may not use an age adjustment when determining whether the employee's total hearing level is 25 dB or more above audiometric zero."
related:
  - age-correction
  - sts-retest
  - sts-follow-up-and-notification
  - baseline-revision
  - osha-300-hearing-loss
faq:
  - q: "Is a 10 dB change at one frequency a standard threshold shift?"
    a: "Not by itself. The definition in 1910.95(g)(10)(i) is an average of 10 dB or more across 2000, 3000 and 4000 Hz. A 25 dB change at 4000 Hz with no change at 2000 and 3000 Hz averages 8.3 dB, which is not a standard threshold shift, although the reviewing professional may still want to look at it."
  - q: "Is every standard threshold shift recorded on the OSHA 300 Log?"
    a: "No. Under 29 CFR 1904.10(a) the case is recorded when the shift is work-related and the total hearing level in the same ear is 25 dB or more above audiometric zero, averaged at 2000, 3000 and 4000 Hz."
status: approved
reviewed: 2026-11-29
approvedHash: eea1055db194586738fbb294623428d0d26a6bb76d9844e6eee875f6c9447869
---

Every annual audiogram in a hearing conservation program is compared with the employee's baseline audiogram, and the question the comparison answers is whether a standard threshold shift, or STS, has occurred. The definition is one sentence long.

## The rule

> As used in this section, a standard threshold shift is a change in hearing threshold relative to the baseline audiogram of an average of 10 dB or more at 2000, 3000, and 4000 Hz in either ear.
>
> *29 CFR 1910.95(g)(10)(i)*

Three things follow from the sentence:

- **The comparison is with the baseline**, not with last year's test. When the baseline has been revised, the comparison is with the revised baseline.
- **It is an average of three frequencies.** A large change at one frequency does not make an STS unless the average of the three reaches 10 dB.
- **Either ear is enough.** Each ear is calculated on its own, and one ear can show a shift while the other does not.

## How to calculate it

For each ear:

1. Subtract the baseline threshold from the annual threshold at 2000, 3000 and 4000 Hz.
2. Average the three differences.
3. If the average is 10 dB or more, that ear has a standard threshold shift.

An example with fictitious numbers, in dB HL:

| Right ear | 2000 Hz | 3000 Hz | 4000 Hz | Average |
| --- | --- | --- | --- | --- |
| Baseline | 10 | 15 | 20 | |
| Annual test | 20 | 30 | 35 | |
| Change | +10 | +15 | +15 | **+13.3** |

The average change is 13.3 dB, so the right ear has a standard threshold shift. If the left ear went from 10, 10 and 15 to 15, 15 and 20, its change is +5 at each frequency, an average of 5 dB, and the left ear has none.

The standard says "10 dB or more" and gives no rounding rule. An average of 9.7 dB is not 10 dB. A simple way to avoid rounding is to add the three changes and compare the sum with 30 dB.

## The age correction is optional

> In determining whether a standard threshold shift has occurred, allowance may be made for the contribution of aging (presbycusis) to the change in hearing level by correcting the annual audiogram according to the procedure described in appendix F: Calculation and Application of Age Correction to Audiograms.
>
> *29 CFR 1910.95(g)(10)(ii)*

"May be made" is a choice of the program, not a requirement. Whichever way a program goes, it helps to keep both numbers on the record: the shift as measured and the shift after the correction.

The correction applies to the shift only. For the OSHA 300 Log there is a second test, the 25 dB hearing level, and the recordkeeping rule is explicit about it:

> You may not use an age adjustment when determining whether the employee's total hearing level is 25 dB or more above audiometric zero.
>
> *29 CFR 1904.10(b)(3)*

## What a standard threshold shift sets in motion

| What | Rule | Paragraph |
| --- | --- | --- |
| Retest | The employer may obtain a retest within 30 days and use it as the annual audiogram | 1910.95(g)(7)(ii) |
| Written notice | The employee is informed in writing within 21 days of the determination | 1910.95(g)(8)(i) |
| Hearing protectors | Fitted or refitted, with training, unless a physician determines the shift is not work related | 1910.95(g)(8)(ii) |
| Baseline | The reviewing professional may substitute the annual audiogram for the baseline when the shift is persistent | 1910.95(g)(9) |
| OSHA 300 Log | Recorded when the shift is work-related and the hearing level in the same ear is 25 dB or more | 1904.10(a) |

The retest is an option given to the employer, in these words:

> If the annual audiogram shows that an employee has suffered a standard threshold shift, the employer may obtain a retest within 30 days and consider the results of the retest as the annual audiogram.
>
> *29 CFR 1910.95(g)(7)(ii)*

The written notice is not optional. When the comparison indicates a standard threshold shift,

> the employee shall be informed of this fact in writing, within 21 days of the determination.
>
> *29 CFR 1910.95(g)(8)(i)*

## What the standard does not say

- **It gives no number for "persistent".** Paragraph (g)(9) lets the audiologist, otolaryngologist or physician revise the baseline when the shift is persistent, and leaves the judgment to that professional.
- **It gives no rounding rule** for the 10 dB average.
- **It does not make the comparison a diagnosis.** Paragraph (g)(7)(i) says the comparison may be done by a technician. Whether the shift is related to work, and what should happen to the employee, are decisions for the professional who supervises the program.

## What HCP Expert does with this

- Compares each annual audiogram with the baseline in force for each ear and shows the three changes, the average and the paragraph next to the result.
- Shows the shift with and without the Appendix F age correction when the program of that employer uses the correction, and keeps both.
- Stores the calculation with the version of the method and the audiograms it used. A result from an earlier year does not change when the method is updated.
- Opens the items that follow, each with its date: the written notice within 21 days, the retest option within 30 days and the OSHA 300 decision.
- Suggests a baseline revision when the record supports one. The professional decides, with a written reason.
