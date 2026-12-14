/**
 * The SOORAT application mark: a chunky pixel bust that matches the Windows-95
 * bevel idiom of the editor chrome. Rendered as an SVG for the UI and re-drawn
 * on the ID card with plain canvas primitives (`drawSooratMark`).
 */
type Props = {
  /** Colour of the two eye knockouts (should match the plate behind the mark). */
  eyeColor?: string;
  className?: string;
};

export default function SooratMark({ eyeColor = "#c7f11d", className }: Props) {
  return (
    <svg
      className={className}
      viewBox="0 0 16 16"
      role="img"
      aria-label="SOORAT"
      focusable="false"
      shapeRendering="crispEdges"
    >
      <g fill="#111111">
        <rect x="5" y="2" width="6" height="1" />
        <rect x="4" y="3" width="8" height="5" />
        <rect x="7" y="8" width="2" height="2" />
        <rect x="3" y="10" width="10" height="1" />
        <rect x="2" y="11" width="12" height="4" />
      </g>
      <g fill={eyeColor}>
        <rect x="6" y="5" width="1" height="1" />
        <rect x="9" y="5" width="1" height="1" />
      </g>
    </svg>
  );
}
