const PATHS = [
  "M0 44C240 96 480 4 720 38C960 72 1200 92 1440 30V122H0Z",
  "M0 62C260 110 500 30 740 60C980 90 1220 104 1440 52V122H0Z",
  "M0 84C240 122 480 52 720 80C960 108 1200 122 1440 74V122H0Z",
  "M0 102C240 132 480 72 720 98C960 122 1200 134 1440 94V132H0Z",
];

type WavesProps = {
  /** Quatre couches [couleur, opacité], de l'arrière vers l'avant. */
  layers: [string, number][];
  /** Bord de la section parente sur lequel poser les vagues. */
  position?: "top" | "bottom";
};

/** Transition en vagues entre deux blocs de couleurs différentes. */
export function Waves({ layers, position }: WavesProps) {
  return (
    <svg
      viewBox="0 0 1440 130"
      preserveAspectRatio="none"
      aria-hidden="true"
      style={{
        display: "block",
        width: "100%",
        height: "clamp(60px, 9vw, 130px)",
        ...(position && { position: "absolute", left: 0, [position]: -1 }),
        ...(position === "top" && { transform: "rotate(180deg)" }),
      }}
    >
      {layers.map(([color, opacity], index) => (
        <path
          key={PATHS[index]}
          d={PATHS[index]}
          fill={color}
          fillOpacity={opacity}
        />
      ))}
    </svg>
  );
}
