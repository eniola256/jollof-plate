import Image from "next/image";
import { plateInfo, plateStage } from "@/lib/plate";

// Illustrated plate: one picture per spoonful count, 0 to 15 (full).
// The pictures are already compressed WebP, so Next's optimiser isn't needed.
export default function PlateImage({ total }: { total: number }) {
  const stage = plateStage(total);
  const { number } = plateInfo(total);

  return (
    <Image
      src={`/plate/${stage}.webp`}
      alt={`Plate ${number} of jollof rice with ${stage} ${stage === 1 ? "spoonful" : "spoonfuls"}`}
      width={1024}
      height={683}
      priority
      unoptimized
      className="plate-in mx-auto h-auto w-full max-w-[440px]"
    />
  );
}
