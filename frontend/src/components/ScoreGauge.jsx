import React from "react";

import { getScoreLabel } from "../services/formatters";

function polarToCartesian(cx, cy, radius, angle) {
  const radians = (angle * Math.PI) / 180;
  return {
    x: cx + radius * Math.cos(radians),
    y: cy - radius * Math.sin(radians),
  };
}

function arcPath(startAngle, endAngle) {
  const start = polarToCartesian(120, 120, 90, startAngle);
  const end = polarToCartesian(120, 120, 90, endAngle);
  const largeArc = Math.abs(endAngle - startAngle) > 180 ? 1 : 0;
  return `M ${start.x} ${start.y} A 90 90 0 ${largeArc} 1 ${end.x} ${end.y}`;
}

export default function ScoreGauge({ score = 82, size = "large" }) {
  const angle = 180 - (Number(score) / 100) * 180;
  const marker = polarToCartesian(120, 120, 90, angle);

  return (
    <div className={`score-gauge ${size}`}>
      <svg viewBox="0 0 240 150" role="img" aria-label={`Credit score ${score}`}>
        <path d={arcPath(180, 135)} stroke="#ff3b22" />
        <path d={arcPath(135, 94)} stroke="#ff9d00" />
        <path d={arcPath(94, 50)} stroke="#88c900" />
        <path d={arcPath(50, 0)} stroke="#0b8f3d" />
        <circle cx={marker.x} cy={marker.y} r="12" className="gauge-marker" />
      </svg>
      <div className="score-readout">
        <strong>{score}</strong>
        <span>/100</span>
        <em>{getScoreLabel(score)}</em>
      </div>
    </div>
  );
}
