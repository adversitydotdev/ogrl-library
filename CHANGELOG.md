# Changelog

All notable changes to `bundle--ogrl-library` are documented in this file.

## Unreleased

### Changed

- **CMMC L2 baseline** (`baseline--ogrl-cmmc-l2`): Align
  `control--ogrl-gv-12.remediation_sla` with
  `control--ogrl-vm-01.remediation_sla` severity tiers (15 days critical,
  30 high, 90 medium, low per documented risk assessment) while keeping
  the CMMC POA&M 180-day closeout clause. Fixes inconsistent deadlines
  for critical findings tracked on POA&Ms (#4).