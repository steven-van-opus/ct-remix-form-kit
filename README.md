# Remix Form Kit

A copy-in example for the Remix 3 component model. Draft a creative asset request using native inputs and see a structured preview beside the form. The component stores the last draft in a closure and calls `handle.update()` after validation.

## Run

Serve the folder locally with Python 3 and visit http://localhost:8000.

```sh
python3 -m http.server 8000
```

The demo loads the pinned Remix component runtime from esm.sh. It needs an internet connection for that runtime only. It does not send form contents anywhere. To use the code in your Remix 3 project, copy the components and rules into the app and use the app's Remix runtime instead of the demo import map. The example uses JSX runtime functions so it runs directly in a browser without a build step.

Try changing the format to Title card and selecting Preview request. Change the project to spaces to exercise the custom validation. Run the pure validation test with `node --test draft.test.mjs`.

This is an original Creators Toolbox project inspired by the copy-in component workflow of [shadcn-remix](https://github.com/shadcn-labs/shadcn-remix).
