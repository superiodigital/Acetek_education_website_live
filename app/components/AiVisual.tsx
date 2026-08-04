"use client";

import { useRef } from "react";
import type { CSSProperties, PointerEvent } from "react";

/**
 * Gemini-style wave ribbons for the /why-ai banner.
 *
 * The five bezier paths are taken verbatim from the Aceternity "Google Gemini
 * Effect". Everything around them is reimplemented: that component needs
 * Tailwind v4, shadcn's `@/lib/utils`, and `motion/react`, none of which this
 * project has, and adding them would put a second styling system alongside
 * globals.css.
 *
 * Motion is two independent layers that compose:
 *   1. Continuous — a keyframe float on a wrapping <g> per ribbon, each with
 *      its own duration and phase so the set never moves in lockstep.
 *   2. Elastic — pointer position written to `--mx` / `--my` on the container,
 *      which each path reads through a per-ribbon `--depth` multiplier. The
 *      overshooting transition curve makes it spring rather than glide, and
 *      releases back to rest on pointer leave.
 *
 * Pointer updates go straight to CSS custom properties via a ref, so moving the
 * mouse never re-renders React.
 *
 * Decorative only: aria-hidden, since the heading beside it carries the meaning.
 */

/**
 * Each ribbon shifts between two tokens along its length.
 *
 * `satisfies` rather than an annotation: annotating as Record<string, …> would
 * widen the keys to `string`, and `keyof typeof RAMPS` below would stop
 * catching a mistyped ramp name.
 */
const RAMPS = {
  gold: ["var(--color-primary-300)", "var(--color-primary-400)"],
  amber: ["var(--color-primary-400)", "var(--color-primary-300)"],
  peri: ["var(--color-primary-200)", "var(--color-primary-500)"],
  navy: ["var(--color-primary-500)", "var(--color-primary-200)"],
  deep: ["var(--color-primary-600)", "var(--color-primary-500)"],
} satisfies Record<string, [string, string]>;

const WAVES: {
  d: string;
  ramp: keyof typeof RAMPS;
  /** Pixels of pointer travel — front ribbons lead, back ribbons lag. */
  depth: number;
  dur: number;
  delay: number;
}[] = [
  {
    d: "M0 663C145.5 663 191 666.265 269 647C326.5 630 339.5 621 397.5 566C439 531.5 455 529.5 490 523C509.664 519.348 521 503.736 538 504.236C553.591 504.236 562.429 514.739 584.66 522.749C592.042 525.408 600.2 526.237 607.356 523.019C624.755 515.195 641.446 496.324 657 496.735C673.408 496.735 693.545 519.572 712.903 526.769C718.727 528.934 725.184 528.395 730.902 525.965C751.726 517.115 764.085 497.106 782 496.735C794.831 496.47 804.103 508.859 822.469 518.515C835.13 525.171 850.214 526.815 862.827 520.069C875.952 513.049 889.748 502.706 903.5 503.736C922.677 505.171 935.293 510.562 945.817 515.673C954.234 519.76 963.095 522.792 972.199 524.954C996.012 530.611 1007.42 534.118 1034 549C1077.5 573.359 1082.5 594.5 1140 629C1206 670 1328.5 662.5 1440 662.5",
    ramp: "gold",
    depth: 34,
    dur: 9,
    delay: 0,
  },
  {
    d: "M0 587.5C147 587.5 277 587.5 310 573.5C348 563 392.5 543.5 408 535C434 523.5 426 526.235 479 515.235C494 512.729 523 510.435 534.5 512.735C554.5 516.735 555.5 523.235 576 523.735C592 523.735 616 496.735 633 497.235C648.671 497.235 661.31 515.052 684.774 524.942C692.004 527.989 700.2 528.738 707.349 525.505C724.886 517.575 741.932 498.33 757.5 498.742C773.864 498.742 791.711 520.623 810.403 527.654C816.218 529.841 822.661 529.246 828.451 526.991C849.246 518.893 861.599 502.112 879.5 501.742C886.47 501.597 896.865 506.047 907.429 510.911C930.879 521.707 957.139 519.639 982.951 520.063C1020.91 520.686 1037.5 530.797 1056.5 537C1102.24 556.627 1116.5 570.704 1180.5 579.235C1257.5 589.5 1279 587 1440 588",
    ramp: "amber",
    depth: 26,
    dur: 11,
    delay: -2.1,
  },
  {
    d: "M0 514C147.5 514.333 294.5 513.735 380.5 513.735C405.976 514.94 422.849 515.228 436.37 515.123C477.503 514.803 518.631 506.605 559.508 511.197C564.04 511.706 569.162 512.524 575 513.735C588 516.433 616 521.702 627.5 519.402C647.5 515.402 659 499.235 680.5 499.235C700.5 499.235 725 529.235 742 528.735C757.654 528.735 768.77 510.583 791.793 500.59C798.991 497.465 807.16 496.777 814.423 499.745C832.335 507.064 850.418 524.648 866 524.235C882.791 524.235 902.316 509.786 921.814 505.392C926.856 504.255 932.097 504.674 937.176 505.631C966.993 511.248 970.679 514.346 989.5 514.735C1006.3 515.083 1036.5 513.235 1055.5 513.235C1114.5 513.235 1090.5 513.235 1124 513.235C1177.5 513.235 1178.99 514.402 1241 514.402C1317.5 514.402 1274.5 512.568 1440 513.235",
    ramp: "peri",
    depth: 18,
    dur: 13,
    delay: -4.4,
  },
  {
    d: "M0 438.5C150.5 438.5 261 438.318 323.5 456.5C351 464.5 387.517 484.001 423.5 494.5C447.371 501.465 472 503.735 487 507.735C503.786 512.212 504.5 516.808 523 518.735C547 521.235 564.814 501.235 584.5 501.235C604.5 501.235 626 529.069 643 528.569C658.676 528.569 672.076 511.63 695.751 501.972C703.017 499.008 711.231 498.208 718.298 501.617C735.448 509.889 751.454 529.98 767 529.569C783.364 529.569 801.211 507.687 819.903 500.657C825.718 498.469 832.141 499.104 837.992 501.194C859.178 508.764 873.089 523.365 891 523.735C907.8 524.083 923 504.235 963 506.735C1034.5 506.735 1047.5 492.68 1071 481.5C1122.5 457 1142.23 452.871 1185 446.5C1255.5 436 1294 439 1439.5 439",
    ramp: "navy",
    depth: 12,
    dur: 15,
    delay: -6.7,
  },
  {
    d: "M0.5 364C145.288 362.349 195 361.5 265.5 378C322 391.223 399.182 457.5 411 467.5C424.176 478.649 456.916 491.677 496.259 502.699C498.746 503.396 501.16 504.304 503.511 505.374C517.104 511.558 541.149 520.911 551.5 521.236C571.5 521.236 590 498.736 611.5 498.736C631.5 498.736 652.5 529.236 669.5 528.736C685.171 528.736 697.81 510.924 721.274 501.036C728.505 497.988 736.716 497.231 743.812 500.579C761.362 508.857 778.421 529.148 794 528.736C810.375 528.736 829.35 508.68 848.364 502.179C854.243 500.169 860.624 500.802 866.535 502.718C886.961 509.338 898.141 519.866 916 520.236C932.8 520.583 934.5 510.236 967.5 501.736C1011.5 491 1007.5 493.5 1029.5 480C1069.5 453.5 1072 440.442 1128.5 403.5C1180.5 369.5 1275 360.374 1439 364",
    ramp: "deep",
    depth: 7,
    dur: 17,
    delay: -8.9,
  },
];

/**
 * Four-point sparkle, drawn in a 24×24 box centred on the origin. This glyph is
 * the current shorthand for AI across Gemini, Copilot and most AI tooling — the
 * ribbons alone are abstract enough to read as sound or water, so these are what
 * actually say "AI".
 */
const SPARK =
  "M0 -12 C1 -4, 4 -1, 12 0 C4 1, 1 4, 0 12 C-1 4, -4 1, -12 0 C-4 -1, -1 -4, 0 -12 Z";

const SPARKS: {
  x: number;
  y: number;
  scale: number;
  fill: string;
  depth: number;
  dur: number;
  delay: number;
}[] = [
  /**
   * `scale` is in viewBox units, and the viewBox is 1440 wide inside a ~500px
   * box — roughly 0.35 real pixels per unit. A 24-unit glyph therefore renders
   * at about 8.4 × scale px, so these are sized for a 13–29px result. Anything
   * under ~2 here reads as a speck rather than a sparkle.
   */
  { x: 232, y: 402, scale: 3.4, fill: "var(--color-primary-300)", depth: 30, dur: 3.4, delay: 0 },
  { x: 1184, y: 424, scale: 2.6, fill: "var(--color-primary-500)", depth: 22, dur: 4.1, delay: -1.3 },
  { x: 706, y: 634, scale: 2.1, fill: "var(--color-primary-300)", depth: 16, dur: 3.7, delay: -2.4 },
  { x: 398, y: 650, scale: 1.5, fill: "var(--color-primary-200)", depth: 12, dur: 4.6, delay: -0.7 },
  { x: 980, y: 382, scale: 1.8, fill: "var(--color-primary-400)", depth: 26, dur: 3.1, delay: -3.1 },
];

export function AiVisual() {
  const ref = useRef<HTMLDivElement>(null);

  /** Normalised pointer offset, -1 … 1 on both axes. */
  const track = (event: PointerEvent<HTMLDivElement>) => {
    const node = ref.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    node.style.setProperty(
      "--mx",
      String(((event.clientX - rect.left) / rect.width - 0.5) * 2),
    );
    node.style.setProperty(
      "--my",
      String(((event.clientY - rect.top) / rect.height - 0.5) * 2),
    );
  };

  const release = () => {
    const node = ref.current;
    if (!node) return;
    /* Snapping both back to 0 lets the overshoot curve spring them home. */
    node.style.setProperty("--mx", "0");
    node.style.setProperty("--my", "0");
  };

  return (
    <div
      className="aiviz"
      ref={ref}
      onPointerMove={track}
      onPointerLeave={release}
      aria-hidden="true"
    >
      {/* Cropped to the band the ribbons occupy — waves only, no headline,
          no button, no 400vh scroll wrapper. */}
      <svg viewBox="0 340 1440 340" role="presentation" focusable="false">
        <defs>
          <filter id="aivizBlur" x="-5%" y="-40%" width="110%" height="180%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="6" />
          </filter>

          {/* One gradient per ribbon, so colour travels along the stroke
              instead of sitting flat. */}
          {Object.entries(RAMPS).map(([name, [from, to]]) => (
            <linearGradient
              key={name}
              id={`aivizRamp-${name}`}
              x1="0"
              y1="0"
              x2="1"
              y2="0"
            >
              <stop offset="0%" stopColor={from} />
              <stop offset="52%" stopColor={to} />
              <stop offset="100%" stopColor={from} />
            </linearGradient>
          ))}

          {/* Fill for the cursor-following glow. */}
          <radialGradient id="aivizGlow" cx="50%" cy="50%" r="50%">
            <stop
              offset="0%"
              stopColor="var(--color-primary-300)"
              stopOpacity="0.35"
            />
            <stop
              offset="55%"
              stopColor="var(--color-primary-200)"
              stopOpacity="0.18"
            />
            <stop
              offset="100%"
              stopColor="var(--color-primary-200)"
              stopOpacity="0"
            />
          </radialGradient>

          {/* Without this the ribbons are sliced off flat at both edges; the
              mask feathers them in and out instead. */}
          <linearGradient id="aivizFadeRamp" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#000" />
            <stop offset="12%" stopColor="#fff" />
            <stop offset="88%" stopColor="#fff" />
            <stop offset="100%" stopColor="#000" />
          </linearGradient>
          <mask id="aivizFade">
            <rect
              x="0"
              y="340"
              width="1440"
              height="340"
              fill="url(#aivizFadeRamp)"
            />
          </mask>
        </defs>

        <g mask="url(#aivizFade)">
          <g filter="url(#aivizBlur)" opacity="0.4">
            {WAVES.map((wave) => (
              <g
                key={`blur-${wave.depth}`}
                className="aiviz__drift"
                style={{
                  animationDuration: `${wave.dur}s`,
                  animationDelay: `${wave.delay}s`,
                }}
              >
                <path
                  className="aiviz__wave"
                  d={wave.d}
                  stroke={`url(#aivizRamp-${wave.ramp})`}
                  strokeWidth="4"
                  fill="none"
                  style={{ "--depth": wave.depth } as CSSProperties}
                />
              </g>
            ))}
          </g>

          {WAVES.map((wave) => (
            <g
              key={`line-${wave.depth}`}
              className="aiviz__drift"
              style={{
                animationDuration: `${wave.dur}s`,
                animationDelay: `${wave.delay}s`,
              }}
            >
              <path
                className="aiviz__wave"
                d={wave.d}
                stroke={`url(#aivizRamp-${wave.ramp})`}
                strokeWidth="2.5"
                fill="none"
                style={{ "--depth": wave.depth } as CSSProperties}
              />
              {/* A signal running the length of the line, end to end.
                  pathLength={1} normalises the dash to the curve's own length,
                  so one dashoffset cycle is exactly one full traverse. */}
              <path
                className="aiviz__wave aiviz__pulse"
                d={wave.d}
                stroke={`url(#aivizRamp-${wave.ramp})`}
                strokeWidth="5"
                fill="none"
                pathLength={1}
                style={
                  {
                    "--depth": wave.depth,
                    "--pd": `${wave.delay * 0.7}s`,
                  } as CSSProperties
                }
              />
            </g>
          ))}
        </g>

        {/* Follows the cursor and lights the ribbons it passes over. */}
        <circle
          className="aiviz__glow"
          cx="720"
          cy="510"
          r="165"
          fill="url(#aivizGlow)"
        />

        {/* Outside the fade mask so they stay crisp, and they share the same
            --depth parallax as the ribbons so the whole field moves as one. */}
        {SPARKS.map((spark) => (
          <g
            key={`${spark.x}-${spark.y}`}
            className="aiviz__wave aiviz__spark"
            style={
              {
                "--depth": spark.depth,
                /* Passed down so the inner glyph's pulse stays out of phase
                   with its neighbours too. */
                "--sd": `${spark.delay}s`,
                animationDuration: `${spark.dur}s`,
                animationDelay: `${spark.delay}s`,
              } as CSSProperties
            }
          >
            <g transform={`translate(${spark.x} ${spark.y}) scale(${spark.scale})`}>
              <path className="aiviz__sparkGlyph" d={SPARK} fill={spark.fill} />
            </g>
          </g>
        ))}
      </svg>
    </div>
  );
}
