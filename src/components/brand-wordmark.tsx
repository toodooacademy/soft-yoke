const VIEW_W = 691;
const VIEW_H = 161;

export function BrandWordmark({ height = 36, className }: { height?: number; className?: string }) {
  const width = Math.round((height * VIEW_W) / VIEW_H);
  return (
    <img
      src="/brand/wordmark-header.svg"
      alt="easYoke"
      width={width}
      height={height}
      className={className ? `block bg-transparent ${className}` : "block bg-transparent"}
    />
  );
}
