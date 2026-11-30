---
"@yopem-ui/cli": minor
---

Add Ark UI as an optional component provider. Use
`yopem-ui init --provider ark-ui` to select it. Base UI remains the default for
projects without a saved provider.

- The CLI saves the provider as `base-ui` or `ark-ui` in `ui.json`. Later
  `init`, `add`, and `update` commands use the saved provider.
- The programmatic CLI accepts a `provider` option. `InstallOptions` defines
  this option, and `InitOptions` inherits it.
- `add` and `update` use the selected provider for registry items and their
  dependencies. Pass the same registry root for both providers. The CLI adds
  `/ark-ui` to that root for Ark UI requests, after the version if present.
- `init` uses the selected provider in generated agent guidance and
  copied-component lint settings. The CLI rejects provider changes while
  `ui.json` tracks installed files.
