# grblHAL manual tool change macro

A manual tool change macro (`tc.macro`) for grblHAL with a fixed tool length sensor, and a gSender plugin that sets it up.

- **`tc.macro`**: grblHAL runs this on `M6`. It measures the reference tool, parks the machine so you can swap tools, measures the new tool, and applies the length difference with `G43.1`. Requirements and recovery notes are in the header comments.
- **`plugin/`**: the "grblHAL Tool Change Setup" plugin for gSender. A step-by-step wizard that:
  1. checks the controller is connected, running grblHAL, and homed
  2. stores the tool length sensor location (G59.3)
  3. stores the manual tool change position (G59.2)
  4. sets the macro's probing values and uploads `tc.macro` to the controller SD card
  5. sets `$675=3` so grblHAL runs the macro on every M6

## Installing the plugin

1. Download `grblhal-tc-setup-<version>.zip` from [Releases](../../releases).
2. In gSender, install the plugin from that zip.
3. Open **Tools → Tool Change Setup**.

To use the macro without gSender, download `tc.macro` from the release. Edit the values in the `USER CONFIGURATION` section, then copy the file to the root of the controller SD card.

## Development

```sh
cd plugin
npm install
npm test        # macro builder tests
npm run build   # outputs plugin/ui
```

While developing, set the `GSENDER_PLUGINS_DIRS` environment variable to this repo's root folder. gSender checks each subfolder for a plugin and finds `plugin/`. Edits to `tc.macro` in the repo root are bundled into the plugin at build time.

## Releasing

1. Set the same version in `plugin/gsender-plugin.json` and `plugin/package.json`.
2. Commit, then push a matching tag:
   ```sh
   git tag v0.1.0
   git push origin v0.1.0
   ```
3. The **Release** workflow runs the tests, builds the plugin, and publishes a GitHub release with `grblhal-tc-setup-<version>.zip` and `tc.macro` attached. To rebuild an existing tag, run the workflow by hand from the Actions tab.
