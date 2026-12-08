# React seed source package

This package transports a ZIP of the React seed source. It is not a library
that can be imported. The ZIP contains the committed Git revision, not installed
dependencies or uncommitted changes.

## Prepare a release

From the repository root, commit the intended source and package changes, then:

```powershell
npm run archive --prefix .\publish
npm pack .\publish --dry-run --ignore-scripts
```

Inspect `publish\seed-source.zip` itself before publishing. The npm dry run
lists the ZIP but does not inspect its contents. Check for credentials, private
data, and any material you are not authorized to distribute. The
`kes-react-seed` package is unscoped and is public on npmjs.com: its entire ZIP
can be downloaded by anyone.

Authenticate to the intended registry and confirm that the package name is
available and that you have publishing rights. To publish to npmjs.com:

```powershell
npm login --registry=https://registry.npmjs.org/
npm publish .\publish --ignore-scripts --registry=https://registry.npmjs.org/
```

Each published version is immutable. Increment the version in
`publish\package.json` for each release, commit it, and regenerate and inspect
the ZIP before publishing. If using a private registry instead, verify that it
accepts this package name and permits ZIP payloads.

## Install and extract

In an existing npm project or a new working directory:

```powershell
npm install --ignore-scripts --no-save kes-react-seed@1.0.0
Expand-Archive -Path .\node_modules\kes-react-seed\seed-source.zip -DestinationPath .\react-seed
```

The extracted project is separate from `node_modules`. Follow its README to
configure and install the frontend and backend dependencies. Those dependencies
are not included in the archive and must be available from an approved
registry. Confirm the recipient's policies permit both the source transfer and
the dependency installations.
