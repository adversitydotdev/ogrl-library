# Changelog

## [0.6.1](https://github.com/adversitydotdev/ogrl-library/compare/library-v0.6.0...library-v0.6.1) (2026-12-25)


### Bug Fixes

* changelog compare tags and bump ogrl-rs CI pin to v0.4.8 ([#22](https://github.com/adversitydotdev/ogrl-library/issues/22)) ([e51cbfd](https://github.com/adversitydotdev/ogrl-library/commit/e51cbfd55f017b75b5e550c73b9e4721beed0be0))

## [0.6.0](https://github.com/adversitydotdev/ogrl-library/compare/library-v0.5.2...library-v0.6.0) (2026-12-24)


### Features

* record renamed IDs in the manifest (replacements) ([#20](https://github.com/adversitydotdev/ogrl-library/issues/20)) ([cd81c75](https://github.com/adversitydotdev/ogrl-library/commit/cd81c753587b743929b4342e91a733ebd08e3375))

## [0.5.2](https://github.com/adversitydotdev/ogrl-library/compare/0.5.1...library-v0.5.2) (2026-12-19)


### Bug Fixes

* **release:** tag library-v{version} and keep bundle.yaml version in sync ([#17](https://github.com/adversitydotdev/ogrl-library/issues/17)) ([81bedc8](https://github.com/adversitydotdev/ogrl-library/commit/81bedc8aee6d97300bb29e4a87fa6496f17d1db2))

## [0.5.1](https://github.com/adversitydotdev/ogrl-library/compare/0.5.0...0.5.1) (2026-12-19)


### Bug Fixes

* **ci:** invoke deploy via pnpm run deploy in library-publish ([#15](https://github.com/adversitydotdev/ogrl-library/issues/15)) ([01860e9](https://github.com/adversitydotdev/ogrl-library/commit/01860e9ef4feeac3e77e41f87e945468d5a6e0bb))

## [0.5.0](https://github.com/adversitydotdev/ogrl-library/compare/library-v0.4.1...0.5.0) (2026-12-14)


### Features

* add optional library tests for CMMC L2 baseline controls ([#9](https://github.com/adversitydotdev/ogrl-library/issues/9)) ([4c0fefa](https://github.com/adversitydotdev/ogrl-library/commit/4c0fefa652912d44e95f0b4eed7686aba5dff345))
* conform library IDs to RFC 0001 §6.3 ([#1](https://github.com/adversitydotdev/ogrl-library/issues/1)) ([15b505b](https://github.com/adversitydotdev/ogrl-library/commit/15b505bbff70b03ab182e3174a3630a22915e80d))
* generate OGRL to NIST family crosswalk in README ([#10](https://github.com/adversitydotdev/ogrl-library/issues/10)) ([eb996e1](https://github.com/adversitydotdev/ogrl-library/commit/eb996e195e2fb5926aac96a2f51317f9dcda3899))
* release-please automation for library-v tags and deploy ([#12](https://github.com/adversitydotdev/ogrl-library/issues/12)) ([94d5e98](https://github.com/adversitydotdev/ogrl-library/commit/94d5e988401d6455f2712a85474644d8af83df93))


### Bug Fixes

* add CMMC L2 combined coverage mappings for 48 practices ([#7](https://github.com/adversitydotdev/ogrl-library/issues/7)) ([#11](https://github.com/adversitydotdev/ogrl-library/issues/11)) ([aad4ad9](https://github.com/adversitydotdev/ogrl-library/commit/aad4ad93b8160f74ff152a4f7bbcae51ac7e7834))
* align gv-12 remediation SLA tiers with vm-01 in CMMC L2 baseline ([#4](https://github.com/adversitydotdev/ogrl-library/issues/4)) ([#8](https://github.com/adversitydotdev/ogrl-library/issues/8)) ([41ed4cd](https://github.com/adversitydotdev/ogrl-library/commit/41ed4cd9566d3e0f9bc476b372c04bf9777cfa76))

## Changelog

All notable changes to `bundle--ogrl-library` are documented in this file.

## Unreleased

### Changed

- **CMMC L2 baseline** (`baseline--ogrl-cmmc-l2`): Align
  `control--ogrl-gv-12.remediation_sla` with
  `control--ogrl-vm-01.remediation_sla` severity tiers (15 days critical,
  30 high, 90 medium, low per documented risk assessment) while keeping
  the CMMC POA&M 180-day closeout clause. Fixes inconsistent deadlines
  for critical findings tracked on POA&Ms (#4).
