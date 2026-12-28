import { memo, useId } from "react";

// Group repeated strokes into one SVG path to keep the number of animated nodes low.
function lines(count, segment) {
  return Array.from({ length: count }, (_, i) => segment(i)).join(" ");
}

function WindowBay({ x }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <path pathLength={1} fill="#08484a" d="M0 0h47v170H0z" />
      <path pathLength={1} d="M3 0v170m41 0V0" />
      <path
        pathLength={1}
        d="M10 39V17a13.5 13.5 0 0 1 27 0v22zM13 39V18a10.5 10.5 0 0 1 21 0v21zM13 21h21m-11-13v31M8 43h31"
      />
      <path
        pathLength={1}
        d="M10 101V70a13.5 13.5 0 0 1 27 0v31zM13 101V71a10.5 10.5 0 0 1 21 0v30zM13 77h21m-11-16v40"
      />
      <path
        pathLength={1}
        d="M10 169v-46h27v46m-24 0v-43h21v43m-11 0v-43M13 138h21"
      />
      {[44, 104].map((y) => (
        <g key={y} transform={`translate(0 ${y})`}>
          <path pathLength={1} d="M2 0h43v10H2zM2 12h43" />
          <path pathLength={1} d={lines(10, (i) => `M${5 + 4 * i} 2v7`)} />
        </g>
      ))}
    </g>
  );
}
function Blueprint() {
  const wing = useId();
  return (
    <svg
      className="drawing"
      viewBox="0 0 800 424"
      fill="none"
      aria-hidden="true"
      stroke="currentColor"
      strokeWidth=".95"
    >
      <g className="blueprint-grid" opacity=".12" strokeWidth=".7">
        <path d={lines(17, (i) => `M${i * 50} 0v428`)} />
        <path d={lines(9, (i) => `M0 ${i * 50}h800`)} />
      </g>
      <circle cx="400" cy="267" r="242" opacity=".45" />
      <circle cx="400" cy="267" r="214" opacity=".5" />
      <g className="blueprint-guides" opacity=".68">
        <path
          d={lines(120, (i) => {
            const angle = (i * Math.PI) / 60;
            const point = (r) =>
              `${(400 + r * Math.sin(angle)).toFixed(2)} ${(267 - r * Math.cos(angle)).toFixed(2)}`;
            return `M${point(235)}L${point(i % 5 ? 231 : 224)}`;
          })}
        />
        <path
          strokeDasharray="4 7"
          d="M400 0V420M10 212H790M106 48L683 352M694 48L117 352"
        />
      </g>
      <g className="blueprint-lines">
        <path stroke="#ebc480" d="M395 25h10m-5-5v10M392 42l8-14 8 14" />
        <g className="blueprint-wings">
          <g id={wing}>
            <path pathLength={1} d="M47 146H256V207H12Z" fill="#09474a" />
            <path pathLength={1} d="M12 207H260V212H12Z" />
            <path
              pathLength={1}
              opacity=".56"
              d={lines(32, (i) => `M${49 + i * 6.5} 148l-30 56`)}
            />
            <g transform="translate(31 212)">
              {[0, 49, 98, 147].map((x) => (
                <WindowBay x={x} key={x} />
              ))}
            </g>
          </g>
          <use href={`#${wing}`} transform="translate(800 0) scale(-1 1)" />
        </g>
        <g className="blueprint-center" fill="#084548">
          <path d="M329 137q8-48 71-56q63 8 71 56Z" />
          <path d="M353 130q10-40 47-49q37 9 47 49M380 130q4-36 20-49q16 13 20 49M400 81v44" />
          <path
            d="M383 83v-22h34v22zM380 60q3-18 20-18q17 0 20 18Z"
            stroke="#f3cc8f"
          />
          <path
            d="M400 42V28m-12 55V62m6 19V62m12 19V62m6 21V62"
            stroke="#f3cc8f"
          />
          <path d="M231 193H569V381H231z" />
          <path d="M267 217h266v160H267z" fill="#06393d" />
          <path
            opacity=".71"
            d={lines(29, (i) => `M265 ${(220 + i * 3.3).toFixed(1)}h270`)}
          />
          <path d="M264 316h272v61H264z" />
          <path d={lines(14, (i) => `M${270 + 20 * i} 317v60`)} />
          <path d="M225 182h350v35H225zM221 179l179-68 179 68v7H221Z" />
          <path d="M244 178l156-59 156 59zM404 128l124 46H272l124-46" />
          <text
            x="400"
            y="209"
            textAnchor="middle"
            fill="#f1d7a3"
            stroke="none"
            fontSize="23"
            letterSpacing="6"
          >
            UTH
          </text>
          {[245, 307, 369, 431, 493, 555].map((x) => (
            <g key={x} transform={`translate(${x} 216)`}>
              <path d="M-11 0h22v5h-22zM-9 5h18l-3 6H-6ZM-6 11H6l1 144H-7Z" />
              <path d="M-4 11l-1 143M4 11l1 143" />
              <path d="M-9 155H9v4H-9ZM-12 159h24v5h-24z" />
            </g>
          ))}
          <path d="M10 382H790v5H10ZM0 387H800v4H0Z" />
          <path
            d={lines(
              5,
              (i) =>
                `M${218 - 5 * i} ${381 + 5 * i}h${364 + 10 * i}v5H${218 - 5 * i}Z`,
            )}
          />
        </g>
      </g>
    </svg>
  );
}

export default memo(Blueprint);
