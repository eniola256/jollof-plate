import Image from "next/image";

const STAGES = [
  { min: 0, src: "/plate/0.webp", label: "an empty plate" },
  { min: 1, src: "/plate/1.webp", label: "a small scoop of jollof" },
  { min: 5, src: "/plate/2.webp", label: "a half-full plate" },
  { min: 10, src: "/plate/3.webp", label: "a nearly full plate" },
  { min: 15, src: "/plate/4.webp", label: "a full plate" },
];

export default function Plate({ total }: { total: number }) {
  // Last stage whose minimum we've reached
  const stage = [...STAGES].reverse().find((s) => total >= s.min) ?? STAGES[0];

  return (
    <Image
      src={stage.src}
      alt={`Jollof plate with ${total} spoonfuls: ${stage.label}`}
      width={800}
      height={800}
      priority
      className="plate-in mx-auto w-full max-w-[320px]"
    />
  );
}