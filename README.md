# Surface Learning Lab

Dagio contributions use only `main`, locally and on GitHub. Do not create work, staging or
backup branches. Source commits do not authorize package publication or deployment.

Optional source checkout for learning and extension-authoring work. Normal Desktop startup
uses the exact Learning release already selected by Core; it does not clone this repository.
See the [Desktop developer guide](https://github.com/Dagio-ai/dagio-surface-desktop/blob/main/docs/development.md)
for required repositories and startup commands.

This teaching extension contributes a native empty Data layout and a small Action Bar. Open
`src/definition.js` first. The layout selects a Surface renderer, and the bar references a command by ID.
Surface draws the controls and uses the same theme in either bar mode.

After an approved release is installed and bound to an application, create a Table View in the
Application Builder. Open its Action Bar settings and choose **Learning actions**. In the app,
check one saved row, choose **Copy record**, and review the confirmation. The handler in
`src/server.js` uses the native Data port with the selected record ID and version.

Create a second View with **Learning layout** to inspect the minimal extension layout. Both views
can use the same Data Space.

Run `npm ci` and `npm test` to check the example. Surface validates the manifest and Action Bar against the SDK when it admits the exact release.
