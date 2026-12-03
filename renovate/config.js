// Global config for the self-hosted Renovate runner (.github/workflows/renovate-run.yaml).
// Repository settings live in the shared preset, renovate/default.json.
module.exports = {
  platform: 'github',
  // Commits go through the GitHub API so they are signed as the GitHub App.
  platformCommit: 'enabled',
  // Repos are configured from here, no onboarding PR or renovate.json needed.
  onboarding: false,
  requireConfig: 'optional',
  repositoryCache: 'enabled',
  extends: ['github>SigNoz/primus.workflows//renovate/default'],
  // Repos are onboarded explicitly, no autodiscover.
  repositories: [
    {
      repository: 'SigNoz/cl.gcp.deployments',
      // The kubernetes manager has no default file patterns.
      kubernetes: { managerFilePatterns: ['/\\.ya?ml$/'] },
      customManagers: [
        {
          // Picks up the "# based on manifest .../releases/download/vX.Y.Z/..." comments in kustomizations.
          customType: 'regex',
          managerFilePatterns: ['/kustomization\\.ya?ml$/'],
          matchStrings: ['github\\.com/(?<depName>[^/]+/[^/]+)/releases/download/(?<currentValue>v[^/]+)/'],
          datasourceTemplate: 'github-releases',
        },
      ],
    },
  ],
};
