# OGRL Standard Library

The authoritative public repository for the shared **OGRL** (Open Governance Reference Language) standard library as specified in [RFC 0001](https://ogrl.adversity.dev/rfcs/0001-object-model/) and [RFC 0002](https://ogrl.adversity.dev/rfcs/0002-tooling/).

Browse the published catalog at **[ogrl.adversity.dev/library](https://ogrl.adversity.dev/library/)**.

## Layout

All library objects live under `library/` so OGRL deployments can pull pinned revisions directly via Git tags (`library-v{version}`) or commit hashes:

- `library/bundle.yaml` — Library manifest (`bundle--ogrl-library`)
- `library/framework/` — External framework metadata:
  - **Public-domain (`reproduction: permitted`)**: NIST SP 800-53 Rev 5, NIST SP 800-171 Rev 3, NIST SP 800-171 Rev 2 (compiled from the official SP 800-171A assessment-procedures CSV, with errata reconciled to the normative SP 800-171A and SP 800-171 Rev 2 PDFs)
  - **Citation-only (`reproduction: citation-only`)**: AICPA SOC 2 Trust Services Criteria (2017/2022), ISO/IEC 27001:2022 (identifiers and external citations only; no copyrighted standard prose per RFC 0001 §10)
- `library/requirement/` — Normalized obligations including statement `parts`, `parameters`, and NIST assessment `objectives` / `methods`
- `library/control/` — Standard OGRL operational controls (`origin: standard`) with configurable parameters, statements, objectives, and guidance
- `library/test/` — Standard library test specifications (`required: true`) linked to controls and NIST assessment objectives
- `library/mapping/` — Reviewed `control → requirement` crosswalks (with `#part` fragment targets and `parameter_map` bindings) alongside imported NIST `requirement → requirement` draft links
- `library/baseline/` — Library baselines (`ogrl-core`, `ogrl-soc2`, `ogrl-cmmc-l1`, `ogrl-cmmc-l2`, `ogrl-iso27001`, `ogrl-nist-800-171-r3`).
  - `ogrl-soc2` selects 113 standard controls covering all 61 SOC 2 Trust Services Criteria (Security, Availability, Confidentiality, Processing Integrity, and Privacy).
  - `ogrl-cmmc-l2` selects the 110 NIST SP 800-171 Rev 2 requirements (32 CFR 170.14(c)(3)); `ogrl-cmmc-l1` selects the 17 Rev 2 requirements that implement the 15 FAR 52.204-21 safeguards. Both carry CMMC practice IDs, scoring, and POA&M rules (32 CFR 170.21, 170.24) under `extensions.dev.ogrl.cmmc`, and CMMC-tailored `parameter_bindings`.

## AI-Derived Content Disclaimer

Most standard controls and their crosswalks were drafted with AI assistance (Anthropic Claude). That includes the `ogrl-soc2` and `ogrl-cmmc-l1`/`ogrl-cmmc-l2` control sets, their parameter bindings, and their `control → requirement` mappings to NIST SP 800-53 Rev 5, NIST SP 800-171 Rev 2, and the SOC 2 Trust Services Criteria. The library maintainers published these mappings as `review_status: reviewed`. A qualified assessor has not validated each one individually.

Treat the controls and mappings as a starting point, not as audit or legal advice. Before you rely on them, check the control statements, mapping relationships, and coverage claims against the official AICPA and NIST publications and with your auditor. Corrections are welcome as pull requests.

## Regenerating & Validating

Generated NIST files under `library/requirement/nist-*` and `library/mapping/nist-*` should not be hand-edited. Regenerate and validate using the [`ogrl`](https://github.com/adversitydotdev/ogrl-rs) CLI:

```bash
# Regenerate pinned NIST SP 800-53 Rev 5, SP 800-171 Rev 3, and SP 800-171 Rev 2 catalogs (with assessment objectives)
ogrl import nist --out library

# Validate strict YAML 1.2 authoring rules, RFC 0001 schemas, and §7.20 graph constraints
ogrl lint library --profile library

# Verify deterministic canonical formatting
ogrl fmt library --check

# Print deterministic RFC 8785 SHA-256 projection digest
ogrl bundle digest library
```

<!-- family-crosswalk:start -->
## OGRL to NIST family crosswalk

Standard OGRL control families reuse some NIST SP 800-53 family abbreviations with broader or different meanings. This table is generated from reviewed `control → requirement` mappings under `library/mapping/`. Regenerate it with `scripts/crosswalk`.

Note: OGRL `ps` is **physical** security (facilities, media). It maps to NIST **PE** (physical and environmental protection), not NIST **PS** (personnel security).

| OGRL `family` | OGRL domain | NIST SP 800-53 Rev 5 families (mapping count) | NIST SP 800-171 Rev 2 families (mapping count) |
| --- | --- | --- | --- |
| `ac` | Identity, access control, least privilege, reviews, revocation | `ac` (17), `ia` (6), `sc` (2) | `3.1` (23), `3.3` (2), `3.5` (13), `3.9` (1), `3.13` (8) |
| `am` | Asset, system, and data ownership | `cm` (1), `ra` (1) | `3.4` (1), `3.5` (1) |
| `bc` | Backup, disaster recovery, capacity | `cp` (6), `ra` (1), `sc` (1) | `3.8` (1) |
| `cm` | Change and configuration management | `cm` (6), `ma` (1) | `3.4` (12), `3.7` (6) |
| `cr` | Cryptography, data retention, disposal | `cp` (1), `sc` (3), `si` (1) | `3.1` (2), `3.8` (1), `3.13` (5) |
| `gv` | Governance, policies, roles, oversight, compliance calendar | `ca` (2), `pl` (1), `pm` (2) | `3.2` (1), `3.12` (4) |
| `hr` | Workforce lifecycle, hiring, termination, responsibility | `at` (3), `ps` (6) | `3.2` (4), `3.9` (2) |
| `ir` | Incident response, forensics, notification | `ir` (3) | `3.6` (6) |
| `lm` | Logging, monitoring, alerting, time synchronization | `au` (2) | `3.1` (1), `3.3` (12), `3.13` (2), `3.14` (3) |
| `pr` | Privacy: notice, consent, data subject rights, disclosure, PII quality | `ac` (1), `pm` (4), `pt` (4), `si` (2) | (none) |
| `ps` | Physical security, facilities, media | `ac` (1), `mp` (1), `pe` (8), `sc` (1) | `3.1` (1), `3.8` (7), `3.10` (10) |
| `rm` | Risk assessment and risk treatment | `ra` (1) | `3.11` (1) |
| `sd` | Secure development and release engineering | `sa` (3), `si` (2) | `3.13` (1) |
| `tp` | Third-party vendors and subservice organizations | `sa` (1), `sr` (1) | (none) |
| `vm` | Vulnerability scanning, patching, endpoint hardening | `ca` (1) | `3.1` (2), `3.11` (3), `3.13` (3), `3.14` (5) |
<!-- family-crosswalk:end -->
