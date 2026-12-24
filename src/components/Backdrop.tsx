// Slow contour lines behind the whole page. The color glows are in .page (index.css).
const LINES = [
  'M90 0C90 260 420 330 330 640S90 1140 90 1400',
  'M180 0C180 280 560 380 450 690S180 1120 180 1400',
  'M760 0C760 220 520 420 640 700S760 1180 760 1400',
  'M1130 0C1130 300 860 420 980 760S1130 1100 1130 1400',
  'M1230 0C1230 320 990 470 1110 780S1230 1080 1230 1400',
  'M1370 0C1370 240 1240 560 1330 800S1370 1160 1370 1400',
];

export default function Backdrop() {
  return (
    <div className="backdrop" aria-hidden="true">
      <svg className="lines">
        <defs>
          <pattern id="contour" width="1440" height="1400" patternUnits="userSpaceOnUse">
            <g fill="none" stroke="#e9d5ff" strokeOpacity=".13" strokeWidth="1.2">
              {LINES.map((d) => <path key={d} d={d} />)}
            </g>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#contour)" />
      </svg>
    </div>
  );
}
