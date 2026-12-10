import React from "react";
import Svg, { Ellipse, G, Line, Path, Text as SvgText } from "react-native-svg";
import { MOUTHS } from "./mouths";

// Ilustracao da boca da etapa Understand (Exercise35). `sound` escolhe o
// desenho em mouths.js (th, dh, t, d, r, er, h e os pares de vogais
// iy-ih, uw-uh, eh-ae, ae-ah, ao-er, aa-ow). Desenho desconhecido = nada.
export function hasMouthDiagram(sound) {
  return !!(sound && MOUTHS[sound]);
}

export function MouthDiagram({ sound = "th" }) {
  const mouth = MOUTHS[sound];
  if (!mouth) return null;

  return (
    <Svg width="100%" height={210} viewBox="0 0 340 210" accessibilityLabel={mouth.a11y}>
      {mouth.shapes.map((s, i) => {
        const common = {
          fill: s.fill || "none",
          stroke: s.stroke || "none",
          strokeWidth: s.width || 0,
          strokeLinecap: "round",
          strokeLinejoin: s.join,
          strokeDasharray: s.dash,
          transform: s.transform,
        };
        if (s.ellipse) {
          const [cx, cy, rx, ry] = s.ellipse;
          return <Ellipse key={i} {...common} cx={cx} cy={cy} rx={rx} ry={ry} />;
        }
        return <Path key={i} {...common} d={s.d} />;
      })}
      {mouth.pointers.map(([x1, y1, x2, y2], i) => (
        <Line key={`p${i}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#7f8aad" strokeWidth={1} />
      ))}
      <G fontWeight="700">
        {mouth.labels.map((l, i) => (
          <SvgText key={`l${i}`} x={l.x} y={l.y} fill={l.color} fontSize={l.size || 11} textAnchor={l.anchor || "start"}>
            {l.text}
          </SvgText>
        ))}
      </G>
    </Svg>
  );
}
