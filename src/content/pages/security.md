---
title: "Security and HIPAA: what HCP Expert does today"
description: "How HCP Expert protects health information: two-factor sign-in, data isolated per customer, an append-only audit trail, field encryption and the BAA."
h1: "Security and HIPAA, stated plainly"
lede: "HCP Expert is designed to support the obligations of a covered entity or business associate under HIPAA. We make no certification claim. This page says what the software does today and what is not in place yet."
layout: prose
schemaType: WebPage
status: approved
reviewed: 2026-11-29
approvedHash: 7ff3dc0975f36ead4a6c5fa14689ba6800c8e0e617461f9b4018e5f6601ba1b0
---

## Where things stand

What is online today is the free trial: a test environment that holds fictional data only. The environment for real records is not open yet. The controls below are part of the software and run in the trial.

## Sign-in and access

- **Two factors for everyone.** Every account needs a second factor besides the password: a passkey, a security key or an authenticator app. There is no way to opt out, and codes by SMS or e-mail are not offered.
- **Sessions end by themselves.** A session is closed after 15 minutes without activity, and repeated wrong attempts lock the sign-in.
- **Roles and minimum necessary.** Permissions are granted by role in each organization and checked on every request. What a role does not need is masked: the front desk sees the name of the worker and not the audiogram.
- **Signing asks again.** Signing a test record requires the password or a passkey once more, for each signature or to open a signing window of limited duration.

## Each customer's data kept apart

Data is isolated per customer in the database, with row-level security on every table that holds customer data. The application refuses to start with a database role that could bypass that isolation, and automated tests check that one customer cannot read or write the records of another.

## A trail that cannot be edited

- **Append-only audit trail.** Audit events are never updated or deleted. Each one is chained by hash to the one before it, so tampering can be detected.
- **Access to health information is logged.** Each access to protected health information is written to the trail with the user, the record and the time. A response that carries health information and was not logged is refused by the application.

## Encryption

- **In transit.** Connections to the application use TLS, and the browser is told to use nothing else (HSTS).
- **Social Security numbers** are encrypted field by field with AES-256-GCM. Lookup and uniqueness use a keyed digest, and the screen shows the last four digits.
- **Passwords** are stored as scrypt hashes. Session, invitation and recovery tokens are stored only as hashes.

## Nothing leaves without a listed destination

Outbound connections pass through a single gate that allows only listed destinations and makes each call declare whether it can carry health information. No protected health information leaves for third-party services, and no AI model receives it.

## The Business Associate Agreement

Accepting a Business Associate Agreement with HLCS Systems LLC is part of onboarding. The first administrator of a company reads and accepts it before any record of the company can be opened, and the accepted copy is kept on the company's page. The text of the agreement is under legal review, so its terms are not described here.

## How the software is built

- Normative tables, Appendix F included, are generated from the official eCFR text, and the source is kept with its hash.
- A known high or critical vulnerability in a production dependency fails the build. Secret scanning and static analysis run on every change.
- An internal security review was carried out on October 7, 2026, against OWASP ASVS Level 2.

## What is not in place yet

- A signed HIPAA security risk analysis.
- Managed backups of the environment for real records, with a tested restore.
- Encryption at rest under a key managed by HLCS.
- Single sign-on.

Questions go to [contact@hcpexpert.com](mailto:contact@hcpexpert.com).

## This website

This website sets no cookies and loads no trackers, third-party scripts or external fonts. The [privacy notice](/privacy/) says what happens when you write to us or sign up for the trial.
