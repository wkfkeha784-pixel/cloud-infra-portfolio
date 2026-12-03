import type { Project } from '../data/projects'

// Temporary compatibility for LabbitDetail while the separate Labbit PR #38
// owns that file. The hero, overview metadata and evidence already carry
// these facts; avoid rendering a duplicate recruiting summary.
// Remove this component and remaining call after the two PRs are reconciled.
export default function ProjectQuickRead(_props: { project: Project }) {
  return null
}
