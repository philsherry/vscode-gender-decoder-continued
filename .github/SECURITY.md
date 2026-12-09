# Security policy

## Reporting a vulnerability

Please do not open a public issue for a security problem.

Use GitHub's private vulnerability reporting: go to the **Security** tab of this repository and choose **Report a vulnerability**. Only the maintainer can see the report.

You can expect an acknowledgement within 7 days. This is a one-person project, so there is no fixed fix time, but a confirmed vulnerability takes priority over everything else on the [roadmap](../docs/ROADMAP.md).

## Supported versions

Only the latest release is supported. Fixes are released as a new version, not backported.

## What counts

The extension reads the text of the active editor when you run its command. Its source code makes no network requests and it has no dependencies. Reports about it reading or writing files it should not, or running code from a workspace, are in scope.
