export function SparkChart({
  data,
  labels,
  suffix = "",
  height = 120,
}: {
  data: number[];
  labels: string[];
  suffix?: string;
  height?: number;
}) {
  if (data.length === 0) return null;

  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const pad = range * 0.15;
  const yMin = min - pad;
  const yMax = max + pad;
  const yRange = yMax - yMin;

  const w = 100;
  const h = 40;
  const step = data.length > 1 ? w / (data.length - 1) : 0;

  const points = data.map((v, i) => ({
    x: i * step,
    y: h - ((v - yMin) / yRange) * h,
    value: v,
    label: labels[i] ?? "",
  }));

  const path = points
    .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(2)} ${p.y.toFixed(2)}`)
    .join(" ");

  const area = `${path} L ${w} ${h} L 0 ${h} Z`;

  const first = data[0];
  const last = data[data.length - 1];
  const delta = last - first;
  const deltaPct = first !== 0 ? (delta / first) * 100 : 0;
  const positive = delta >= 0;

  return (
    <div className="space-y-3">
      <div className="flex items-baseline justify-between">
        <div>
          <div className="font-display text-2xl font-bold">
            {last.toFixed(1)}
            {suffix}
          </div>
          <div className="text-xs text-ink-500">
            {data.length} pts · mín {min.toFixed(1)} · máx {max.toFixed(1)}
          </div>
        </div>
        <div
          className={`text-xs font-medium ${
            positive ? "text-success" : "text-error"
          }`}
        >
          {positive ? "+" : ""}
          {delta.toFixed(1)}
          {suffix} ({positive ? "+" : ""}
          {deltaPct.toFixed(1)}%)
        </div>
      </div>
      <svg
        viewBox={`0 0 ${w} ${h}`}
        preserveAspectRatio="none"
        style={{ height, width: "100%" }}
        className="overflow-visible"
      >
        <defs>
          <linearGradient id="sparkGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ccff00" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#ccff00" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={area} fill="url(#sparkGrad)" />
        <path
          d={path}
          fill="none"
          stroke="#ccff00"
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {points.map((p, i) => (
          <circle
            key={i}
            cx={p.x}
            cy={p.y}
            r="1.5"
            fill="#ccff00"
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>
      <div className="flex justify-between text-[10px] text-ink-500">
        {labels.map((l) => (
          <span key={l}>{l}</span>
        ))}
      </div>
    </div>
  );
}
