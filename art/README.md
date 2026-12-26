# Night shift

[Back to the profile](https://github.com/supermeipork) · [Watch the pelican](../assets/seaside.svg)

The little pig brought a laptop to a black hole. The pelican took the scenic route.

<picture><source media="(prefers-reduced-motion: reduce)" srcset="https://raw.githubusercontent.com/supermeipork/supermeipork/main/assets/seaside.svg#still"><img src="../assets/seaside.svg" alt="A scarf-wearing pelican cycles along a coastline at sunset."></picture>

## How the pelican pedals

The [coastline](seaside.cjs) starts as a 600 × 92 pixel grid. A seeded generator places the mountains, trees and lights. Each run of adjacent pixels with the same colour becomes a short SVG path.

In [ride.cjs](ride.cjs), each foot follows the crank. The two feet stay half a turn apart. To draw a leg, the renderer measures the distance between the hip and the pedal, then uses the law of cosines to find the knee. Twelve poses make a full turn. The scarf has its own wave, and the wheels turn at the bike's ground speed.

## Change the sky

The two illustrated backgrounds, [the astronaut](night-shift.webp) and [the three project icons](portals.webp), were generated with OpenAI's image generator. The lettering, animation, bike and coastline are drawn in code.

- [banner.cjs](banner.cjs) holds the wordmark, terminal phrases, hearts and shooting stars.
- [scene.cjs](scene.cjs) draws the 5 × 7 letters and embeds the illustrations so each SVG can stand alone.
- Three adjacent 33% links share a row on the profile. Each project image has a little transparent space on its inner edges.

To rebuild, run these commands from the repository root with Node.js. There are no packages to install.

```sh
node art/banner.cjs
node art/ride.cjs
```

Try changing `phrases` in [banner.cjs](banner.cjs). Each line gets five seconds. With reduced motion enabled, a picture source selects the same SVG with a `#still` fragment. The greeting stays visible and the pelican stops by the sea.
