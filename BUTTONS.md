# Button playground

Use Node 24. Run `npm ci` and `npm run dev`. For verification run `npm run typecheck`, `npm run build`, `npx playwright install chromium` and `npm test`.

The wrapper uses [HeroUI Button](https://heroui.com/en/docs/react/components/button) for press, focus, disabled and pending behavior. Provide an action label even for icon-only buttons. The playground simulates actions locally.

The responsive control heights, horizontal padding, 8px icon gap and 44px minimum target follow blui spacing and sizing. Google Sans Flex is used throughout as requested. The foundation guidance otherwise uses Figtree for interface text. HeroUI colors, corner radii and button typography sizes are provisional.
