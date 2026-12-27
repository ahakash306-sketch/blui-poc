# Button playground

Use Node 24. Run `npm ci` and `npm run dev`. For verification run `npm run typecheck`, `npm run build`, `npx playwright install chromium` and `npm test`.

The wrapper uses [HeroUI Button](https://heroui.com/en/docs/react/components/button) for press, focus, disabled and pending behavior. Provide an action label even for icon-only buttons. The playground simulates actions locally.

The button uses Figtree Semibold, responsive blui heights and radii, an 8px icon gap and a 44px minimum target. Google Sans Flex is reserved for the heading. The light and dark colors in src/tokens.css are snapshots of the blui semantic variables. The browser checks cover the four reference widths and primary interaction colors.
