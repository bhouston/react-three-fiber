# VerifyScript contracts

The JSDoc comments of some functions below `packages/*/src` contain contracts: `@requires` states
what a function needs, and `@ensures` states what it guarantees. VerifyScript proves them for all
inputs.

Install the dependencies without lifecycle scripts, build the parts that the packages import, then
run the check:

```sh
yarn install --ignore-scripts
yarn preconstruct dev
yarn patch-react-reconciler
npx verifyscript@0.0.22 check -p verifyscript.tsconfig.json
```

Expected result: `32 verified, 0 diagnostics`.

The contracts cover the pixel ratio, pointer positions and clicks, the order of hits and frame
callbacks, the count of requested frames, the sides of an orthographic camera, the position of a
moved child, the names of props and color textures, the states of a root, the kinds of DOM events
and helpers of the test renderer and the lint rules. A `@requires` or a clause that is narrower than
the documentation names a known limit of the function.

`packages/fiber/src/core/calculations.ts` holds calculations that other files call. They are in a
file without imports, because the files that import the reconciler cannot be checked.
`verifyscript.d.ts` declares a type that the types of `@types/webxr` expect.
