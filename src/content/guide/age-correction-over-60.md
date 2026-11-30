---
title: "Age correction over 60: Appendix F and OSHA's 2024 letter"
description: "The age correction tables of 29 CFR 1910.95 Appendix F end at 60 or older. What that does to the calculation, and what OSHA's letter of February 9, 2024 says."
h1: "Age correction after age 60: where Appendix F ends and what OSHA said in 2024"
summary: "Tables F-1 and F-2 of Appendix F end in a single row for 60 or older, so the Appendix F allowance for aging stops growing at that age. In a letter of interpretation dated February 9, 2024, OSHA said it will allow age correction tables built from NHANES data under certain conditions, and that a table mixing the two sets of data is impermissible."
theme: sts
order: 13
sources:
  - label: "29 CFR 1910.95, Occupational noise exposure (eCFR)"
    cite: "Paragraph (g)(10)(ii); Appendix F, Tables F-1 and F-2"
    url: "https://www.ecfr.gov/current/title-29/section-1910.95"
  - label: "OSHA Standard Interpretation, Use of age-correction tables in OSHA's Noise standard"
    cite: "Letter of February 9, 2024, Directorate of Enforcement Programs"
    url: "https://www.osha.gov/laws-regs/standardinterpretations/2024-02-09"
quotes:
  - source: ecfr-29-1910.95
    text: "In determining whether a standard threshold shift has occurred, allowance may be made for the contribution of aging to the change in hearing level by adjusting the most recent audiogram."
  - source: osha-interp-2024-02-09-age-over-60
    text: "OSHA will allow the use of the NHANES age-correction data for the creation and use of age-correction tables other than the ones in Appendix F under certain conditions."
  - source: osha-interp-2024-02-09-age-over-60
    text: "For any table based on NHANES data, all the values should be calculated from one dataset to avoid using values from different data sets."
  - source: osha-interp-2024-02-09-age-over-60
    text: "If an employer chooses to use age-correction tables other than the tables in Appendix F, then the decision to age-correct, and therefore, which table based on NHANES data to use, must be made by a certified audiologist, otolaryngologist, or other physician, and must take into account the employee's noise exposure levels, years of exposure, inclusion in a hearing conservation program, use of hearing protection, and other medical history."
  - source: osha-interp-2024-02-09-age-over-60
    text: "OSHA recommends that one set of tables, such as the NHANES data, should be selected and applied equitably for all workers at the onset of their inclusion in a hearing conservation program starting with the baseline audiogram."
related:
  - age-correction
  - standard-threshold-shift
  - professional-supervisor
  - osha-300-hearing-loss
  - osha-vs-niosh
  - state-plans
faq:
  - q: "Which Appendix F row is used for an employee who is 67?"
    a: "The last one. Tables F-1 and F-2 have one row for each year of age up to 59 and a final row labeled 60 or older. An audiogram taken at 67 uses the same values as one taken at 60."
  - q: "Can a program use Appendix F up to age 60 and another table after that?"
    a: "OSHA's letter of February 9, 2024 says a hybrid table that uses values from the OSHA data set and NHANES data for anyone over 60 is impermissible, because all the values of a table should be calculated from one dataset."
status: approved
reviewed: 2026-11-29
approvedHash: 7567c4b03bf50c6c3516b80213cc9f3b5f91cde0aa633fdf9b0b2df23579b973
---

An employee can stay in a hearing conservation program well past the age of 60, and the age correction tables of the noise standard end there. This page shows what the last row of the tables does to the calculation and what OSHA wrote about the subject in 2024. The calculation itself is explained in [age correction by Appendix F](/guide/age-correction/).

## The rule

> In determining whether a standard threshold shift has occurred, allowance may be made for the contribution of aging to the change in hearing level by adjusting the most recent audiogram.
>
> *29 CFR 1910.95, Appendix F*

The allowance comes from Table F-1, for males, or Table F-2, for females. Each table has a row for each year of age and ends with a row labeled "60 or older":

| Last row, "60 or older" | 1000 Hz | 2000 Hz | 3000 Hz | 4000 Hz | 6000 Hz |
| --- | --- | --- | --- | --- | --- |
| Table F-1, males | 11 | 13 | 23 | 33 | 38 |
| Table F-2, females | 14 | 12 | 16 | 17 | 22 |

## What the last row does to the calculation

The allowance at each frequency is the table value for the age at the most recent audiogram minus the table value for the age at the baseline. After 60, the first of those two numbers no longer changes.

Three fictitious male employees, with the values printed in Table F-1:

| Age at baseline | Age at annual audiogram | Allowance at 2000 Hz | Allowance at 3000 Hz | Allowance at 4000 Hz | Average |
| --- | --- | --- | --- | --- | --- |
| 55 | 60 | 13 - 11 = 2 | 23 - 19 = 4 | 33 - 27 = 6 | 4.0 |
| 55 | 66 | 13 - 11 = 2 | 23 - 19 = 4 | 33 - 27 = 6 | 4.0 |
| 61 | 68 | 13 - 13 = 0 | 23 - 23 = 0 | 33 - 33 = 0 | 0.0 |

The first two rows are identical: six more years of age add nothing. In the third row both audiograms were taken after 60, both use the last row, and Appendix F makes no allowance for aging at all. The same happens after a baseline is revised to an audiogram taken at 60 or later.

## The letter of February 9, 2024

Three health professionals asked OSHA whether age correction tables derived from National Health and Nutrition Examination Survey (NHANES) data could be used for workers 61 to 75 years old. OSHA's Directorate of Enforcement Programs answered in a letter of interpretation:

> OSHA will allow the use of the NHANES age-correction data for the creation and use of age-correction tables other than the ones in Appendix F under certain conditions.
>
> *OSHA letter of interpretation, February 9, 2024*

The first condition is about the table itself:

> For any table based on NHANES data, all the values should be calculated from one dataset to avoid using values from different data sets.
>
> *OSHA letter of interpretation, February 9, 2024*

The letter gives an example: the hybrid table referenced by the requesters, which used values from the OSHA data set and NHANES data for anyone over 60, is impermissible.

The second is about who decides:

> If an employer chooses to use age-correction tables other than the tables in Appendix F, then the decision to age-correct, and therefore, which table based on NHANES data to use, must be made by a certified audiologist, otolaryngologist, or other physician, and must take into account the employee's noise exposure levels, years of exposure, inclusion in a hearing conservation program, use of hearing protection, and other medical history.
>
> *OSHA letter of interpretation, February 9, 2024*

And the letter adds a recommendation about consistency:

> OSHA recommends that one set of tables, such as the NHANES data, should be selected and applied equitably for all workers at the onset of their inclusion in a hearing conservation program starting with the baseline audiogram.
>
> *OSHA letter of interpretation, February 9, 2024*

It also says the employer should maintain a copy of the published reference and tables with the audiometric records, repeats that an age correction may not be used for the 25 dB hearing level of 29 CFR 1904.10, and recalls that the 1998 NIOSH criteria document recommends that age correction not be applied to an individual's audiogram for STS calculations.

## What the standard and the letter do not say

- **Appendix F gives no value for any age after 60** other than the last row.
- **The letter does not reproduce a table.** It refers to a published paper cited by the requesters and names conditions. This page does not reproduce NHANES-based values either.
- **The letter does not make another table mandatory.** It says OSHA "will allow" tables other than those of Appendix F. The age correction remains optional.
- **The letter answers the question it was asked.** It says it "may not be applicable to any questions not delineated" in the original correspondence, and that letters of interpretation "cannot create additional employer obligations".
- **The letter is from federal OSHA.** It notes that states with their own approved plans have their own requirements, which must be at least as effective as the federal ones.

## What HCP Expert does with this

- Applies Tables F-1 and F-2 of Appendix F, and no other age correction table.
- Uses the "60 or older" row for any audiogram taken at 60 or later, and attaches a note to the result saying that the age was beyond the table and which row was used.
- Keeps the result without age correction as well as the corrected one.
- Leaves the choice of which result counts for the OSHA 300 decision to the program of each employer.
