---
title: "Age correction of audiograms: OSHA Appendix F step by step"
description: "How the optional age correction of 29 CFR 1910.95 Appendix F is calculated for a standard threshold shift, step by step, with an example from Table F-1."
h1: "Age correction by Appendix F: the calculation, step by step"
summary: "The age correction of Appendix F is optional and applies only to the question of whether a standard threshold shift has occurred. For each frequency, the table value for the age at the baseline is subtracted from the table value for the age at the most recent audiogram, and that difference is taken off the most recent threshold before the comparison with the baseline."
theme: sts
order: 12
sources:
  - label: "29 CFR 1910.95, Occupational noise exposure (eCFR)"
    cite: "Paragraphs (g)(10)(ii) and (n)(2); Appendix F, Tables F-1 and F-2"
    url: "https://www.ecfr.gov/current/title-29/section-1910.95"
  - label: "29 CFR 1904.10, Recording criteria for cases involving occupational hearing loss (eCFR)"
    cite: "Paragraph (b)(3)"
    url: "https://www.ecfr.gov/current/title-29/section-1904.10"
quotes:
  - source: ecfr-29-1910.95
    text: "In determining whether a standard threshold shift has occurred, allowance may be made for the contribution of aging (presbycusis) to the change in hearing level by correcting the annual audiogram according to the procedure described in appendix F: Calculation and Application of Age Correction to Audiograms."
  - source: ecfr-29-1910.95
    text: "If the employer chooses to adjust the audiogram, the employer shall follow the procedure described below."
  - source: ecfr-29-1910.95
    text: "The difference represents the amount of hearing loss that may be attributed to aging in the time period between the baseline audiogram and the most recent audiogram."
  - source: ecfr-29-1904.10
    text: "When you are determining whether an STS has occurred, you may age adjust the employee's current audiogram results by using Tables F-1 or F-2, as appropriate, in appendix F of 29 CFR 1910.95."
related:
  - standard-threshold-shift
  - age-correction-over-60
  - osha-300-hearing-loss
  - baseline-revision
  - osha-vs-niosh
faq:
  - q: "Is the age correction mandatory?"
    a: "No. Paragraph (g)(10)(ii) of 1910.95 says allowance may be made for the contribution of aging, and Appendix F is headed as non-mandatory. The appendix adds that an employer who chooses to adjust the audiogram follows the procedure it describes."
  - q: "Does the age correction lower the 25 dB hearing level used for the OSHA 300 Log?"
    a: "No. Under 29 CFR 1904.10(b)(3) the age adjustment may be used when determining whether a standard threshold shift has occurred, and may not be used when determining whether the total hearing level is 25 dB or more above audiometric zero."
status: approved
reviewed: 2026-11-29
approvedHash: c046b9759cc31e0d5371d45bcce4cbf7e5df20d635adf539622bfe10a6ef3048
---

Hearing thresholds rise with age, with or without noise. When an annual audiogram is compared with a baseline taken years earlier, part of the change may come from the years that passed. OSHA lets a program make an allowance for that part when it decides whether a [standard threshold shift](/guide/standard-threshold-shift/) has occurred. This page shows how the allowance is calculated.

## The rule

> In determining whether a standard threshold shift has occurred, allowance may be made for the contribution of aging (presbycusis) to the change in hearing level by correcting the annual audiogram according to the procedure described in appendix F: Calculation and Application of Age Correction to Audiograms.
>
> *29 CFR 1910.95(g)(10)(ii)*

The correction is optional. Appendix F is headed as non-mandatory, and paragraph (n)(2) calls it informational. The appendix itself narrows the choice to whether to use it, not how:

> If the employer chooses to adjust the audiogram, the employer shall follow the procedure described below.
>
> *29 CFR 1910.95, Appendix F*

The recordkeeping rule repeats the permission for the OSHA 300 decision:

> When you are determining whether an STS has occurred, you may age adjust the employee's current audiogram results by using Tables F-1 or F-2, as appropriate, in appendix F of 29 CFR 1910.95.
>
> *29 CFR 1904.10(b)(3)*

## The tables

Appendix F has two tables of age correction values in decibels: Table F-1 for males and Table F-2 for females. Each has one row for each year of age, from "20 or younger" to "60 or older", and one column for each of five frequencies: 1000, 2000, 3000, 4000 and 6000 Hz.

## The procedure

For each ear and each frequency:

1. Find in the table the value for the age at which the most recent audiogram was taken.
2. Find the value for the age at which the baseline audiogram was taken.
3. Subtract the second from the first.
4. Subtract that difference from the threshold of the most recent audiogram. This is the adjusted threshold.
5. Subtract the baseline threshold from the adjusted threshold. This is the age-corrected change.

Steps 1 to 3 are the numbered procedure of the appendix. Steps 4 and 5 are how its worked example finishes the calculation. The appendix describes the difference of step 3 in these words:

> The difference represents the amount of hearing loss that may be attributed to aging in the time period between the baseline audiogram and the most recent audiogram.
>
> *29 CFR 1910.95, Appendix F*

The standard threshold shift is then decided as always: the average of the changes at 2000, 3000 and 4000 Hz, in each ear, against 10 dB.

## An example

The employee and the thresholds are fictitious. The table values are the ones printed in Table F-1. A male employee had his baseline audiogram at age 30 and his annual audiogram at age 50.

Table F-1, the two rows used:

| Age | 2000 Hz | 3000 Hz | 4000 Hz |
| --- | --- | --- | --- |
| 50 | 9 | 16 | 22 |
| 30 | 4 | 6 | 9 |
| Difference | 5 | 10 | 13 |

Right ear, in dB HL:

| | 2000 Hz | 3000 Hz | 4000 Hz | Average |
| --- | --- | --- | --- | --- |
| Baseline, age 30 | 10 | 15 | 20 | |
| Annual audiogram, age 50 | 20 | 30 | 40 | 30.0 |
| Change without age correction | +10 | +15 | +20 | **+15.0** |
| Difference from Table F-1 | 5 | 10 | 13 | |
| Annual audiogram, adjusted | 15 | 20 | 27 | |
| Change with age correction | +5 | +5 | +7 | **+5.7** |

Without the correction, the average change is 15 dB and the right ear has a standard threshold shift. With the correction, the average change is 5.7 dB (17 divided by 3) and it has none. The same audiogram gives two answers, depending on whether the program uses the correction.

## Only for the shift

The correction answers one question, whether a standard threshold shift has occurred. The 25 dB hearing level of the recordkeeping rule is read from the audiogram as measured. In the example, the average hearing level of the annual audiogram is 30 dB, with or without age correction. How the two tests combine is in [hearing loss on the OSHA 300 Log](/guide/osha-300-hearing-loss/).

## What the standard does not say

- **It gives no value beyond the last row.** The tables end at "60 or older". What that does to the calculation is in [age correction after age 60](/guide/age-correction-over-60/).
- **It has no table for an employee whose sex is not recorded as male or female.** The appendix has Table F-1 for males and Table F-2 for females.
- **It does not say how to count the age.** The appendix speaks of "the age at which" each audiogram was taken. Whole years completed on the date of the test is a reading.
- **It does not say that a program must apply the correction to everyone or to no one.** The text gives the choice to the employer and does not address consistency. A 2024 letter from OSHA has a recommendation on the point, quoted in the page on age after 60.
- **It gives no rounding rule** for the average.

## What HCP Expert does with this

- Calculates the standard threshold shift for each ear with and without the Appendix F correction and keeps both, with the correction subtracted at each frequency and the two ages.
- Takes the values from Tables F-1 and F-2 as extracted from the eCFR text of the appendix. A test extracts them again from the stored text and compares.
- Lets the program of each employer choose which of the two results counts for the OSHA 300 decision. A new program starts without the age correction.
- Never applies the correction to the 25 dB hearing level.
- Says that the corrected result could not be calculated, and why, when the date of birth is missing or the recorded sex has no table. It does not fall back to the uncorrected result in silence.
