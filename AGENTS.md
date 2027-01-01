# Project

A SvelteKit mockup of JumpHUD, a TF2 HUD, for designing menus and in-game elements before they're built in the real one.

- Only show what a TF2 HUD can really do, with its limits.
- The real HUD's files (`tf/custom/jumphud`) are the source of truth. Check them before guessing, and don't edit them from here unless asked.
- On the HUD pages, `--spacing` is 1 TF2 unit (the screen is 480 tall), so `w-40` is `"wide" "40"`.
- Design for 4:3 (640 wide) first, then check 16:9.
- Run `npm run check` after changes. `worker-configuration.d.ts` missing is a known warning.

# Comments

Most lines need none. Only comment to:

- point to a related file: the `.res`, `.vmt`, TF2 source file or HUD script it copies, or the component that uses it
- name the TF2 panel, font or color it stands for (`<!-- CurrencyStatusPanel -->`)
- label something unintuitive (cryptic name, magic number, a size in real pixels instead of units)
- warn of a TF2 limit or quirk that makes the mockup wrong if the value is changed

Never write what the line already says, the same note on every block, history, dates, test results or design reasoning.

Length: one line, three at most. Component headers 1-5 lines: what it is, what it copies or what uses it, traps. Longer explanations go in a `.md` file.
