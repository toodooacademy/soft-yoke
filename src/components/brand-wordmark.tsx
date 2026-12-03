const VIEW_X = 248;
const VIEW_Y = 214;
const VIEW_W = 704;
const VIEW_H = 172;

export function BrandWordmark({ height = 36, className }: { height?: number; className?: string }) {
  const width = Math.round((height * VIEW_W) / VIEW_H);
  return (
    <svg
      viewBox={`${VIEW_X} ${VIEW_Y} ${VIEW_W} ${VIEW_H}`}
      width={width}
      height={height}
      role="img"
      aria-label="easYoke"
      className={className ? `block ${className}` : "block"}
    >
      <image href="/brand/D-friendly-monoline.svg" width="1200" height="600" />
    </svg>
  );
}
