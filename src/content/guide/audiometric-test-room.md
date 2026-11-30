---
title: "Audiometric test room: OSHA background noise limits"
description: "The background noise limits of Table D-1 for the audiometric test room under 29 CFR 1910.95(h)(4) and Appendix D, how they are measured and what is recorded."
h1: "Background noise in the audiometric test room: Table D-1"
summary: "OSHA audiometric examinations are administered in a room whose background sound pressure levels do not exceed Table D-1 of Appendix D: 40 dB at 500 and 1000 Hz, 47 dB at 2000 Hz, 57 dB at 4000 Hz and 62 dB at 8000 Hz, by octave band. The employer keeps accurate records of the measurements. The standard does not say how often the room is measured again."
theme: testing
order: 10
sources:
  - label: "29 CFR 1910.95, Occupational noise exposure (eCFR)"
    cite: "Paragraphs (h)(4), (g)(7)(iii)(C), (m)(2)(ii)(F) and Appendix D"
    url: "https://www.ecfr.gov/current/title-29/section-1910.95"
  - label: "NIOSH, Criteria for a Recommended Standard: Occupational Noise Exposure, Publication No. 98-126"
    cite: "Sections 1.6.1 and 5.5.2 (a recommendation, not an OSHA requirement)"
    url: "https://www.cdc.gov/niosh/docs/98-126/"
quotes:
  - source: ecfr-29-1910.95
    text: "Audiometric examinations shall be administered in a room meeting the requirements listed in appendix D: Audiometric Test Rooms."
  - source: ecfr-29-1910.95
    text: "Rooms used for audiometric testing shall not have background sound pressure levels exceeding those in Table D-1"
  - source: ecfr-29-1910.95
    text: "The employer shall maintain accurate records of the measurements of the background sound pressure levels in audiometric test rooms."
related:
  - audiometric-testing-requirements
  - audiometer-calibration
  - recordkeeping-and-retention
  - hearing-conservation-deadlines
  - professional-supervisor
  - osha-vs-niosh
faq:
  - q: "How often does the audiometric test room have to be measured?"
    a: "The OSHA standard sets no interval. Appendix D of 29 CFR 1910.95 gives the maximum levels and the instruments, and paragraph (m)(2)(ii)(F) asks for accurate records of the measurements. NIOSH recommends at least annually for permanent facilities, which is a recommendation and not an OSHA requirement."
  - q: "Does OSHA require a sound booth?"
    a: "The standard says 'room'. Paragraph (h)(4) and Appendix D ask for a room whose background sound pressure levels do not exceed Table D-1. They do not say how the room reaches those levels."
  - q: "Is the limit in dBA?"
    a: "No. Table D-1 gives sound pressure levels in dB for five octave bands, centered at 500, 1000, 2000, 4000 and 8000 Hz. Each band is compared with its own limit."
status: approved
reviewed: 2026-11-29
approvedHash: 6f8c237703a2ad7795594c15ff8738bec7ed7dd4e62ce9bf565cdcf29f59688b
---

A threshold test asks the employee to hear the faintest tone they can, and background noise in the room can cover that tone. The result would look like a worse threshold than the real one. The noise standard deals with this in one sentence of paragraph (h) and one short appendix.

## The rule

> Audiometric examinations shall be administered in a room meeting the requirements listed in appendix D: Audiometric Test Rooms.
>
> *29 CFR 1910.95(h)(4)*

Appendix D is one of the mandatory appendices under paragraph (n)(1), and its whole text is one sentence and one table. The sentence starts with the limit:

> Rooms used for audiometric testing shall not have background sound pressure levels exceeding those in Table D-1
>
> *29 CFR 1910.95, Appendix D*

It goes on to name the instruments: the levels are measured by equipment conforming at least to the Type 2 requirements of the American National Standard Specification for Sound Level Meters, S1.4-1971 (R1976), and to the Class II requirements of the specification for octave, half-octave and third-octave band filter sets, S1.11-1971 (R1976).

## Table D-1

Maximum allowable octave-band sound pressure levels for audiometric test rooms:

| Octave-band center frequency (Hz) | 500 | 1000 | 2000 | 4000 | 8000 |
| --- | --- | --- | --- | --- | --- |
| Sound pressure level (dB) | 40 | 40 | 47 | 57 | 62 |

Three points about reading the table:

- **Each band has its own limit.** The measurement is by octave band, not a single A-weighted number.
- **The word is "exceeding".** A level equal to the value in the table does not exceed it.
- **The bands are not the test frequencies.** The audiogram of paragraph (h)(1) includes 3000 and 6000 Hz, which are not octave-band centers. The table has five bands, from 500 to 8000 Hz.

An example with fictitious numbers, for two rooms:

| Octave band (Hz) | 500 | 1000 | 2000 | 4000 | 8000 | Result |
| --- | --- | --- | --- | --- | --- | --- |
| Table D-1 (dB) | 40 | 40 | 47 | 57 | 62 | |
| Room A (dB) | 38 | 36 | 41 | 45 | 50 | No band exceeds the table |
| Room B (dB) | 43 | 39 | 40 | 44 | 48 | The 500 Hz band exceeds the table by 3 dB |

Room B is quieter than Room A in three of the five bands and still does not meet Appendix D, because one band is above its limit.

## What is recorded

> The employer shall maintain accurate records of the measurements of the background sound pressure levels in audiometric test rooms.
>
> *29 CFR 1910.95(m)(2)(ii)(F)*

The measurements have a second use. When the audiologist, otolaryngologist or physician reviews problem audiograms, paragraph (g)(7)(iii)(C) asks the employer to provide the measurements of background sound pressure levels in the audiometric test room, together with the audiograms and the calibration records. The other half of the equipment, the audiometer, is in [audiometer calibration](/guide/audiometer-calibration/), and the rest of what the test has to be is in [audiometric testing requirements](/guide/audiometric-testing-requirements/).

## What the standard does not say

- **It sets no interval for measuring the room again**, and no event that calls for a new measurement, such as moving the room or changing what is next to it.
- **It does not say under which conditions the room is measured**, for example with the plant running or with the ventilation of the room on.
- **It does not require a booth.** The text says "room" and sets the levels.
- **It has no separate table for mobile test vans.** Appendix D speaks of rooms used for audiometric testing.
- **It does not mention earphone enclosures or insert earphones** as a way to deal with a room above the table.
- **It does not say what happens to an audiogram taken in a room above the table.** Paragraph (g)(7)(i) has the annual audiogram compared with the baseline to determine if it is valid, and the room measurements go to the reviewing professional under (g)(7)(iii).

NIOSH goes further in its recommended standard. It points to a later ANSI standard for the room (S3.1-1991), recommends that ambient noise levels be checked at least annually in permanent facilities and daily or each time the facility is moved in mobile ones, and recommends measuring with the equipment, lights, heaters and air conditioners set as they would be during actual testing (Publication No. 98-126, sections 1.6.1 and 5.5.2). Those are recommendations, not requirements of 1910.95. The ANSI standards named here are not free documents, and this page does not describe their content.

## What HCP Expert does with this

- Keeps each test room of the clinic with its background level measurements, by octave band and date. The report of the measurement can be attached.
- Compares each band with Table D-1. A level equal to the limit is within it. A measurement that lacks a band of the table is shown as incomplete, and a room with no measurement is shown as such, never as within the limits.
- Evaluates the room on the date of each audiogram, with the most recent measurement made on or before that date. Because the standard sets no interval, a measurement does not expire in HCP Expert: its date is shown for the reader to judge.
- Prints the room and the date of its measurement on the report, with a warning when a band is above the table, the measurement is incomplete or there is none.
- Adds or voids measurements, with a reason. It does not edit them.
