'use client';

import { Disclosure, Table } from '@/design-system';
import { useCallback, useId, useState } from 'react';

const HEIGHT = 240;
const PAD = { top: 12, right: 12, bottom: 28, left: 48 };
const PLOT_HEIGHT = HEIGHT - PAD.top - PAD.bottom;
const TICKS = 4;

/** A round axis maximum that splits evenly into the tick count. */
function niceMax(value: number) {
  const rough = Math.max(value, 1) / TICKS;
  const power = 10 ** Math.floor(Math.log10(rough));
  const step =
    [1, 2, 2.5, 5, 6, 7.5, 10].find(s => s * power >= rough)! * power;
  // Whole numbers only: these charts count money and customers.
  return Math.max(Math.ceil(step), 1) * TICKS;
}

const compact = (value: number) =>
  value.toLocaleString('en-US', {
    notation: value >= 1000 ? 'compact' : 'standard',
    maximumFractionDigits: 1,
  });

/** A round axis range close around the values, split evenly into the ticks. */
function niceRange(low: number, high: number) {
  for (let span = Math.max(high - low, 1); ; span *= 1.25) {
    const step = niceMax(span) / TICKS;
    const min = Math.floor(low / step) * step;
    const max = min + step * TICKS;
    if (max >= high) return { min, max };
  }
}

/** Chart width follows its container, plus pointer and keyboard cursor state. */
function useChart(count: number) {
  const [width, setWidth] = useState(0);
  const [active, setActive] = useState<number | null>(null);

  const ref = useCallback((node: HTMLDivElement | null) => {
    if (!node) return;
    const observer = new ResizeObserver(([entry]) =>
      setWidth(entry.contentRect.width),
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const plotWidth = Math.max(width - PAD.left - PAD.right, 0);
  const band = plotWidth / count;
  const index = active !== null && active < count ? active : null;

  const events = {
    tabIndex: 0,
    onPointerMove: (event: React.PointerEvent<HTMLDivElement>) => {
      const box = event.currentTarget.getBoundingClientRect();
      const x = event.clientX - box.left - PAD.left;
      setActive(Math.min(count - 1, Math.max(0, Math.floor(x / band))));
    },
    onPointerLeave: () => setActive(null),
    onFocus: () => setActive(current => current ?? count - 1),
    onBlur: () => setActive(null),
    onKeyDown: (event: React.KeyboardEvent) => {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      event.preventDefault();
      const move = event.key === 'ArrowLeft' ? -1 : 1;
      setActive(Math.min(count - 1, Math.max(0, (index ?? count - 1) + move)));
    },
  };

  return { ref, width, band, index, events };
}

function Axes({
  height = HEIGHT,
  width,
  min = 0,
  max,
  labels,
  band,
}: {
  height?: number;
  width: number;
  min?: number;
  max: number;
  labels: string[];
  band: number;
}) {
  const plot = height - PAD.top - PAD.bottom;
  // Skip labels when the chart is too narrow to fit them all.
  const every = Math.max(1, Math.ceil(52 / Math.max(band, 1)));
  return (
    <g className="text-xs" fill="var(--axis-text)">
      {Array.from({ length: TICKS + 1 }, (_, i) => {
        const y = PAD.top + plot - (plot * i) / TICKS;
        return (
          <g key={i}>
            <line
              x1={PAD.left}
              x2={width - PAD.right}
              y1={y}
              y2={y}
              stroke={i === 0 ? 'var(--axis)' : 'var(--grid)'}
            />
            <text x={PAD.left - 8} y={y + 4} textAnchor="end">
              {compact(min + ((max - min) * i) / TICKS)}
            </text>
          </g>
        );
      })}
      {labels.map((label, i) =>
        (labels.length - 1 - i) % every === 0 ? (
          <text
            key={label}
            x={PAD.left + band * (i + 0.5)}
            y={height - 8}
            textAnchor="middle"
          >
            {label}
          </text>
        ) : null,
      )}
    </g>
  );
}

function Tooltip({
  x,
  width,
  title,
  rows,
}: {
  x: number;
  width: number;
  title: string;
  rows: { label: string; value: string; color: string }[];
}) {
  const flip = x > width / 2;
  return (
    <div
      className="pointer-events-none absolute top-2 z-10 whitespace-nowrap rounded-md border border-border bg-surface px-3 py-2 text-sm shadow-lg"
      style={flip ? { right: width - x + 10 } : { left: x + 10 }}
    >
      <p className="text-muted">{title}</p>
      {rows.map(row => (
        <p key={row.label} className="flex items-center gap-2">
          <span
            className="inline-block h-0.5 w-3"
            style={{ background: row.color }}
          />
          <strong>{row.value}</strong>
          <span className="text-muted">{row.label}</span>
        </p>
      ))}
    </div>
  );
}

function DataTable({
  caption,
  head,
  rows,
}: {
  caption: string;
  head: string[];
  rows: string[][];
}) {
  return (
    <Disclosure summary="View as table" className="mt-3 text-sm">
      <Table caption={caption} compact>
        <thead>
          <tr>
            {head.map(cell => (
              <th key={cell} scope="col">
                {cell}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(row => (
            <tr key={row[0]}>
              {row.map((cell, i) => (
                <td key={i}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </Table>
    </Disclosure>
  );
}

/**
 * A smooth curve through the points that never bulges past them, so it does
 * not suggest values the data never had.
 */
function toCurve(points: { x: number; y: number }[]) {
  const slopes = points
    .slice(1)
    .map((p, i) => (p.y - points[i].y) / (p.x - points[i].x || 1));
  const tangent = (i: number) => {
    const before = slopes[i - 1] ?? slopes[i] ?? 0;
    const after = slopes[i] ?? before;
    // Flat at a peak or a trough.
    return before * after <= 0 ? 0 : (2 * before * after) / (before + after);
  };
  return points
    .map((p, i) => {
      if (!i) return `M${p.x},${p.y}`;
      const from = points[i - 1];
      const third = (p.x - from.x) / 3;
      return `C${from.x + third},${from.y + tangent(i - 1) * third} ${p.x - third},${p.y - tangent(i) * third} ${p.x},${p.y}`;
    })
    .join('');
}

/**
 * The shape of a trend, without axes. Decorative: the figure and its change
 * are written next to it.
 */
export function Sparkline({
  values,
  className = 'w-full',
}: {
  values: number[];
  className?: string;
}) {
  const low = Math.min(...values);
  const spread = Math.max(...values) - low;
  const line = toCurve(
    values.map((value, i) => ({
      x: (i / Math.max(values.length - 1, 1)) * 100,
      y: spread ? 30 - ((value - low) / spread) * 28 : 16,
    })),
  );

  return (
    <svg
      viewBox="0 0 100 32"
      preserveAspectRatio="none"
      className={`fade h-8 ${className}`}
      aria-hidden="true"
    >
      <path d={`${line}L100,32L0,32Z`} fill="var(--series-1)" opacity={0.1} />
      <path
        d={line}
        fill="none"
        stroke="var(--series-1)"
        strokeWidth={2}
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

export function LineChart({
  label,
  labels,
  values,
  format,
  zoom,
  height = HEIGHT,
}: {
  label: string;
  labels: string[];
  values: number[];
  format: (value: number) => string;
  /**
   * Starts the axis near the lowest value, to show the change. The area under
   * the line is then left empty, as its size would mislead.
   */
  zoom?: boolean;
  height?: number;
}) {
  const { ref, width, band, index, events } = useChart(values.length);
  const fill = useId();
  const { min, max } = zoom
    ? niceRange(Math.min(...values), Math.max(...values))
    : { min: 0, max: niceMax(Math.max(...values)) };
  const plot = height - PAD.top - PAD.bottom;
  const points = values.map((value, i) => ({
    x: PAD.left + band * (i + 0.5),
    y: PAD.top + plot * (1 - (value - min) / (max - min)),
  }));
  const line = toCurve(points);
  const base = PAD.top + plot;
  const last = points.length - 1;
  const marker = points[index ?? last];

  return (
    <>
      <div
        ref={ref}
        className="relative"
        style={{ height }}
        role="group"
        aria-label={`${label}. Use the left and right arrow keys to read values.`}
        {...events}
      >
        {width > 0 && (
          <svg width={width} height={height} aria-hidden="true">
            <Axes
              height={height}
              width={width}
              min={min}
              max={max}
              labels={labels}
              band={band}
            />
            <linearGradient id={fill} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="var(--series-1)" stopOpacity={0.28} />
              <stop offset="1" stopColor="var(--series-1)" stopOpacity={0} />
            </linearGradient>
            {!zoom && (
              <path
                className="fade"
                d={`${line}L${points[last].x},${base}L${points[0].x},${base}Z`}
                fill={`url(#${fill})`}
              />
            )}
            <path
              className="draw"
              pathLength={1}
              d={line}
              fill="none"
              stroke="var(--series-1)"
              strokeWidth={zoom ? 3 : 2}
              strokeLinejoin="round"
              strokeLinecap="round"
            />
            {index !== null && (
              <line
                x1={marker.x}
                x2={marker.x}
                y1={PAD.top}
                y2={base}
                stroke="var(--axis)"
              />
            )}
            <circle
              cx={marker.x}
              cy={marker.y}
              r={5}
              fill="var(--series-1)"
              stroke="var(--surface)"
              strokeWidth={2}
            />
          </svg>
        )}
        {width > 0 && index !== null && (
          <Tooltip
            x={marker.x}
            width={width}
            title={labels[index]}
            rows={[
              {
                label,
                value: format(values[index]),
                color: 'var(--series-1)',
              },
            ]}
          />
        )}
      </div>
      <p className="sr-only" aria-live="polite">
        {index !== null && `${labels[index]}: ${format(values[index])}`}
      </p>
      <DataTable
        caption={label}
        head={['Month', label]}
        rows={labels.map((month, i) => [month, format(values[i])])}
      />
    </>
  );
}

export function StackedColumns({
  label,
  labels,
  series,
  format = String,
  totalLabel = '',
}: {
  label: string;
  labels: string[];
  series: { name: string; values: number[] }[];
  format?: (value: number) => string;
  /** Follows the total in the tooltip, such as "new". */
  totalLabel?: string;
}) {
  const { ref, width, band, index, events } = useChart(labels.length);
  const totals = labels.map((_, i) =>
    series.reduce((sum, s) => sum + s.values[i], 0),
  );
  const max = niceMax(Math.max(...totals));
  const barWidth = Math.max(Math.min(24, band * 0.65), 2);
  const color = (i: number) => `var(--series-${i + 1})`;
  const describe = (i: number) =>
    series.map(s => `${s.name} ${format(s.values[i])}`).join(', ');

  return (
    <>
      <ul className="mb-2 flex flex-wrap gap-4 text-sm text-muted">
        {series.map((s, i) => (
          <li key={s.name} className="flex items-center gap-2">
            <span
              className="inline-block h-3 w-3 rounded-sm"
              style={{ background: color(i) }}
            />
            {s.name}
          </li>
        ))}
      </ul>
      <div
        ref={ref}
        className="relative"
        style={{ height: HEIGHT }}
        role="group"
        aria-label={`${label}. Use the left and right arrow keys to read values.`}
        {...events}
      >
        {width > 0 && (
          <svg width={width} height={HEIGHT} aria-hidden="true">
            <Axes width={width} max={max} labels={labels} band={band} />
            {labels.map((month, i) => {
              const x = PAD.left + band * (i + 0.5) - barWidth / 2;
              const top = series.findLastIndex(s => s.values[i] > 0);
              let y = PAD.top + PLOT_HEIGHT;
              return (
                <g
                  key={month}
                  className="grow-bar"
                  style={{ animationDelay: `${i * 40}ms` }}
                  opacity={index === null || index === i ? 1 : 0.45}
                >
                  {series.map((s, si) => {
                    const height = (PLOT_HEIGHT * s.values[i]) / max;
                    if (!height) return null;
                    y -= height;
                    // 2px of surface separates stacked segments.
                    const gap = si === top ? 0 : 2;
                    const h = Math.max(height - gap, 1);
                    const r = si === top ? Math.min(4, h, barWidth / 2) : 0;
                    const t = y + gap;
                    return (
                      <path
                        key={s.name}
                        fill={color(si)}
                        d={`M${x},${t + h}V${t + r}Q${x},${t} ${x + r},${t}H${x + barWidth - r}Q${x + barWidth},${t} ${x + barWidth},${t + r}V${t + h}Z`}
                      />
                    );
                  })}
                </g>
              );
            })}
          </svg>
        )}
        {width > 0 && index !== null && (
          <Tooltip
            x={PAD.left + band * (index + 0.5)}
            width={width}
            title={`${labels[index]}: ${format(totals[index])} ${totalLabel}`}
            rows={series.map((s, i) => ({
              label: s.name,
              value: format(s.values[index]),
              color: color(i),
            }))}
          />
        )}
      </div>
      <p className="sr-only" aria-live="polite">
        {index !== null && `${labels[index]}: ${describe(index)}`}
      </p>
      <DataTable
        caption={label}
        head={['Month', ...series.map(s => s.name), 'Total']}
        rows={labels.map((month, i) => [
          month,
          ...series.map(s => format(s.values[i])),
          format(totals[i]),
        ])}
      />
    </>
  );
}
