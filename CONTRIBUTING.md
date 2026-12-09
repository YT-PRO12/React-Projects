# Contributing to React Projects

This repository contains multiple small React exercises and applications. Treat each project as a separate learning unit and avoid assuming that one root command, dependency set, or runtime applies to every folder.

## Component standards

- Keep components focused and make props/state contracts clear.
- Use immutable state updates and stable keys for rendered collections.
- Add effect cleanup for subscriptions, timers, and in-flight requests.
- Handle loading, empty, success, and error states for asynchronous work.
- Use semantic controls, accessible labels, visible focus, and keyboard-friendly interactions.
- Keep secrets out of the browser bundle. Public client configuration is not a place for private API keys.

## Local development

Identify the project directory and inspect its `package.json` before installing dependencies or running scripts. Follow the local README when one exists. For static or minimal exercises, use the simplest documented development server. Do not add a monorepo-wide tool unless multiple projects genuinely require it.

## Testing and review

Test the primary interaction, invalid input, empty data, and relevant viewport sizes. For components with network requests, test cancellation and error recovery as well as the happy path. Keep sample data synthetic and avoid committing build artifacts or local environment files.

Use a focused branch and conventional commit, for example `feat(currency): add recoverable request state` or `fix(router): preserve filter query parameters`. Use the pull-request template and record the project folder, browser, commands, and actual results.