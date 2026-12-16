import { useId } from "react";

import type { ArchNode, Architecture, Confirmed } from "@/data/portfolio";

const KIND_LABEL: Record<ArchNode["kind"], string> = {
  client: "Client",
  service: "Service",
  store: "Data store",
  external: "External",
};

// Layout constants, in CSS pixels. The SVG is rendered at 1:1 so its text
// never drops below 13 px; wide diagrams scroll inside their own region.
const NODE_H = 56;
const ROW_GAP = 28;
const COL_GAP = 112;
const PAD = 16;
const LABEL_CHAR_W = 8.6;

type Placed = { node: ArchNode; x: number; y: number };

function layout(architecture: Architecture) {
  const { nodes, edges } = architecture;
  const ids = new Set(nodes.map((node) => node.id));
  const valid = edges.filter(
    (edge) => ids.has(edge.from) && ids.has(edge.to) && edge.from !== edge.to,
  );

  // Longest-path layering, left to right. The bound keeps cycles finite.
  const depth = new Map(nodes.map((node) => [node.id, 0]));
  for (let pass = 0; pass < nodes.length; pass++) {
    let changed = false;
    for (const edge of valid) {
      const next = (depth.get(edge.from) ?? 0) + 1;
      if (next > (depth.get(edge.to) ?? 0) && next < nodes.length) {
        depth.set(edge.to, next);
        changed = true;
      }
    }
    if (!changed) break;
  }

  const columns: ArchNode[][] = [];
  for (const node of nodes) {
    const d = depth.get(node.id) ?? 0;
    (columns[d] ||= []).push(node);
  }
  const filled = columns.filter(Boolean);

  const longest = Math.max(...nodes.map((node) => node.label.length));
  const nodeW = Math.min(260, Math.max(160, Math.ceil(longest * LABEL_CHAR_W) + 32));
  const maxRows = Math.max(...filled.map((column) => column.length));

  const placed = new Map<string, Placed>();
  filled.forEach((column, c) => {
    const offset = ((maxRows - column.length) * (NODE_H + ROW_GAP)) / 2;
    column.forEach((node, r) => {
      placed.set(node.id, {
        node,
        x: PAD + c * (nodeW + COL_GAP),
        y: PAD + offset + r * (NODE_H + ROW_GAP),
      });
    });
  });

  const width = PAD * 2 + filled.length * nodeW + (filled.length - 1) * COL_GAP;
  const height = PAD * 2 + maxRows * NODE_H + (maxRows - 1) * ROW_GAP;
  return { placed, edges: valid, nodeW, width, height };
}

function edgeGeometry(from: Placed, to: Placed, nodeW: number) {
  if (to.x > from.x) {
    const x1 = from.x + nodeW;
    const y1 = from.y + NODE_H / 2;
    const x2 = to.x;
    const y2 = to.y + NODE_H / 2;
    const dx = (x2 - x1) / 2;
    return {
      d: `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`,
      lx: (x1 + x2) / 2,
      ly: (y1 + y2) / 2 - 8,
    };
  }
  // Same column (or a back edge): connect vertically.
  const cx = from.x + nodeW / 2;
  const down = to.y >= from.y;
  const y1 = down ? from.y + NODE_H : from.y;
  const y2 = down ? to.y : to.y + NODE_H;
  return { d: `M ${cx} ${y1} L ${cx} ${y2}`, lx: cx + 8, ly: (y1 + y2) / 2 };
}

type Props = {
  /** Only a value with status "confirmed" renders. */
  architecture?: Confirmed<Architecture>;
  /** Project name, used in the accessible names. */
  name: string;
};

export function ArchitectureDiagram({ architecture, name }: Props) {
  const rawId = useId().replace(/:/g, "");
  if (!architecture || architecture.status !== "confirmed") return null;
  const value = architecture.value;
  if (value.nodes.length === 0) return null;

  const { placed, edges, nodeW, width, height } = layout(value);
  const markerId = `arrow-${rawId}`;
  const titleId = `diagram-title-${rawId}`;
  const labelOf = (id: string) => placed.get(id)?.node.label ?? id;

  return (
    <div className="mt-12">
      <h4 className="font-mono text-label uppercase text-fg-subtle">
        Architecture
      </h4>
      <figure className="mt-4">
        <div
          role="region"
          aria-label={`${name} architecture diagram (scrolls sideways if wide)`}
          tabIndex={0}
          className="overflow-x-auto border border-line"
        >
          <svg
            role="img"
            aria-labelledby={titleId}
            width={width}
            height={height}
            viewBox={`0 0 ${width} ${height}`}
            className="block max-w-none"
          >
            <title id={titleId}>{`${name} architecture. ${value.caption}`}</title>
            <defs>
              <marker
                id={markerId}
                viewBox="0 0 10 10"
                refX="9"
                refY="5"
                markerWidth="8"
                markerHeight="8"
                orient="auto-start-reverse"
              >
                <path d="M 0 0 L 10 5 L 0 10 z" className="fill-fg-subtle" />
              </marker>
            </defs>

            {edges.map((edge) => {
              const from = placed.get(edge.from)!;
              const to = placed.get(edge.to)!;
              const g = edgeGeometry(from, to, nodeW);
              return (
                <g key={`${edge.from}-${edge.to}`}>
                  <path
                    d={g.d}
                    fill="none"
                    strokeWidth={1.5}
                    markerEnd={`url(#${markerId})`}
                    className="stroke-fg-subtle"
                  />
                  {edge.label ? (
                    <text
                      x={g.lx}
                      y={g.ly}
                      textAnchor="middle"
                      fontSize={13}
                      strokeWidth={5}
                      paintOrder="stroke"
                      className="fill-fg-muted stroke-canvas"
                    >
                      {edge.label}
                    </text>
                  ) : null}
                </g>
              );
            })}

            {[...placed.values()].map(({ node, x, y }) => (
              <g key={node.id}>
                <rect
                  x={x}
                  y={y}
                  width={nodeW}
                  height={NODE_H}
                  strokeWidth={1.5}
                  className="fill-surface stroke-fg-subtle"
                />
                <text
                  x={x + 14}
                  y={y + 21}
                  fontSize={13}
                  letterSpacing="0.08em"
                  className="fill-fg-subtle font-mono uppercase"
                >
                  {KIND_LABEL[node.kind]}
                </text>
                <text
                  x={x + 14}
                  y={y + 42}
                  fontSize={15}
                  fontWeight={600}
                  className="fill-fg"
                >
                  {node.label}
                </text>
              </g>
            ))}
          </svg>
        </div>

        <figcaption className="mt-3 text-small text-fg-muted">
          {value.caption}
        </figcaption>

        {/* Text alternative for the connections, for screen readers. */}
        <ul className="sr-only">
          {edges.map((edge) => (
            <li key={`${edge.from}-${edge.to}`}>
              {labelOf(edge.from)} to {labelOf(edge.to)}
              {edge.label ? `: ${edge.label}` : ""}
            </li>
          ))}
        </ul>
      </figure>
    </div>
  );
}
