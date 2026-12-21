// SVG plate: works with no image files. To use the 3D images instead,
// import PlateImage from "@/components/PlateImage" in the owner page.
const FULL_AT = 20;

// Toppings appear as the plate fills; placed near the centre so they sit on the rice
const TOPPINGS = [
  { at: 3, emoji: "🍗", angle: 40 },
  { at: 7, emoji: "🍌", angle: 130 },
  { at: 12, emoji: "🥗", angle: 220 },
  { at: 17, emoji: "🌶️", angle: 310 },
];

export default function Plate({ total }: { total: number }) {
  const t = Math.min(1, total / FULL_AT);
  const riceR = 26 + t * 64; // rice radius grows from 26 to 90

  return (
    <svg
      viewBox="0 0 240 240"
      role="img"
      aria-label={`Plate with ${total} spoonfuls`}
      className="plate-in mx-auto w-full max-w-[280px]"
    >
      <defs>
        <pattern id="grains" width="10" height="10" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="3" r="1.2" fill="#ffffff" opacity="0.28" />
          <circle cx="7" cy="8" r="1.2" fill="#ffffff" opacity="0.2" />
        </pattern>
      </defs>

      {/* Plate */}
      <circle cx="120" cy="120" r="114" fill="#ffffff" stroke="#eadfcc" strokeWidth="2" />
      <circle cx="120" cy="120" r="96" fill="#fffdf8" stroke="#f0e6d3" strokeWidth="2" />

      {/* Empty plate hint */}
      {total === 0 && (
        <circle
          cx="120"
          cy="120"
          r="40"
          fill="none"
          stroke="#d9c9ae"
          strokeWidth="2"
          strokeDasharray="6 6"
        />
      )}

      {/* Rice */}
      {total > 0 && (
        <>
          <circle cx="120" cy="120" r={riceR} fill="#d9480f" />
          <circle cx="120" cy="120" r={riceR} fill="url(#grains)" />
        </>
      )}

      {/* Toppings */}
      {TOPPINGS.filter((x) => total >= x.at).map((x) => {
        const rad = (x.angle * Math.PI) / 180;
        const px = 120 + Math.cos(rad) * 26;
        const py = 120 + Math.sin(rad) * 26;
        return (
          <text
            key={x.emoji}
            x={px}
            y={py}
            fontSize="28"
            textAnchor="middle"
            dominantBaseline="central"
          >
            {x.emoji}
          </text>
        );
      })}
    </svg>
  );
}
