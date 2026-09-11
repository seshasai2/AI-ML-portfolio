import { DiagramNode, DiagramEdge } from '@/data/types';

const NODE_W = 130;
const NODE_H = 50;
const COL_GAP = 60;
const ROW_GAP = 40;

type Layout = { x: number; y: number; node: DiagramNode };

function layoutNodes(nodes: DiagramNode[]): Layout[] {
  // Group by type into columns
  const typeOrder: DiagramNode['type'][] = [
    'client',
    'sdk',
    'infra',
    'api',
    'worker',
    'model',
    'eval',
    'cache',
    'db',
    'external',
  ];
  const cols: DiagramNode[][] = typeOrder.map((t) => nodes.filter((n) => n.type === t));
  // Include any nodes whose type was not listed (defensive)
  const known = new Set(typeOrder);
  const leftover = nodes.filter((n) => !known.has(n.type));
  if (leftover.length) cols.push(leftover);
  const nonEmpty = cols.filter((c) => c.length > 0);

  const layouts: Layout[] = [];
  nonEmpty.forEach((col, colIdx) => {
    col.forEach((node, rowIdx) => {
      layouts.push({
        node,
        x: colIdx * (NODE_W + COL_GAP) + 10,
        y: rowIdx * (NODE_H + ROW_GAP) + 10,
      });
    });
  });
  return layouts;
}

function nodeColor(type: DiagramNode['type']): string {
  const colors: Record<DiagramNode['type'], string> = {
    client: '#1E3A5F',
    sdk: '#2D1B69',
    infra: '#1A2E1A',
    api: '#1E2D3D',
    worker: '#2D1E1E',
    model: '#0F2F3A',
    eval: '#2A2410',
    cache: '#2D2A1E',
    db: '#1E2D2D',
    external: '#2A1E2D',
  };
  return colors[type] || '#16191F';
}

function nodeBorder(type: DiagramNode['type']): string {
  const borders: Record<DiagramNode['type'], string> = {
    client: '#4F9CF9',
    sdk: '#7C3AED',
    infra: '#34D399',
    api: '#60A5FA',
    worker: '#F87171',
    model: '#22D3EE',
    eval: '#FB923C',
    cache: '#FBBF24',
    db: '#34D399',
    external: '#A78BFA',
  };
  return borders[type] || '#22262E';
}

export function SystemDiagram({ nodes, edges }: { nodes: DiagramNode[]; edges: DiagramEdge[] }) {
  const layouts = layoutNodes(nodes);
  const posMap = new Map<string, { cx: number; cy: number }>();
  layouts.forEach((l) => {
    posMap.set(l.node.id, { cx: l.x + NODE_W / 2, cy: l.y + NODE_H / 2 });
  });

  const maxX = Math.max(...layouts.map((l) => l.x + NODE_W)) + 10;
  const maxY = Math.max(...layouts.map((l) => l.y + NODE_H)) + 10;

  return (
    <svg
      viewBox={`0 0 ${maxX} ${maxY}`}
      width="100%"
      style={{ maxWidth: maxX, height: 'auto' }}
      role="img"
      aria-labelledby="diagram-title diagram-desc"
      className="overflow-visible"
    >
      <title id="diagram-title">System Architecture Diagram</title>
      <desc id="diagram-desc">Architecture diagram showing {nodes.length} components and their connections.</desc>

      <defs>
        <marker id="arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0,0 L8,4 L0,8 Z" fill="#6B7280" />
        </marker>
      </defs>

      {/* Edges */}
      {edges.map((edge, i) => {
        const from = posMap.get(edge.from);
        const to = posMap.get(edge.to);
        if (!from || !to) return null;
        return (
          <line
            key={i}
            x1={from.cx}
            y1={from.cy}
            x2={to.cx}
            y2={to.cy}
            stroke="#4B5563"
            strokeWidth={1.5}
            strokeDasharray={edge.dashed ? '5,3' : undefined}
            markerEnd="url(#arrow)"
          />
        );
      })}

      {/* Edge labels */}
      {edges.map((edge, i) => {
        const from = posMap.get(edge.from);
        const to = posMap.get(edge.to);
        if (!from || !to || !edge.label) return null;
        const mx = (from.cx + to.cx) / 2;
        const my = (from.cy + to.cy) / 2;
        return (
          <text key={`lbl-${i}`} x={mx} y={my - 4} textAnchor="middle" fontSize={9} fill="#6B7280">
            {edge.label}
          </text>
        );
      })}

      {/* Nodes */}
      {layouts.map(({ node, x, y }) => {
        const isDB = node.type === 'db';
        const fill = nodeColor(node.type);
        const stroke = nodeBorder(node.type);
        return (
          <g key={node.id}>
            {isDB ? (
              <>
                <rect x={x} y={y + 8} width={NODE_W} height={NODE_H - 8} rx={4} fill={fill} stroke={stroke} strokeWidth={1} />
                <ellipse cx={x + NODE_W / 2} cy={y + 8} rx={NODE_W / 2} ry={8} fill={fill} stroke={stroke} strokeWidth={1} />
                <ellipse cx={x + NODE_W / 2} cy={y + 8} rx={NODE_W / 2} ry={8} fill="none" stroke={stroke} strokeWidth={1} />
              </>
            ) : (
              <rect x={x} y={y} width={NODE_W} height={NODE_H} rx={6} fill={fill} stroke={stroke} strokeWidth={1} />
            )}
            <text x={x + NODE_W / 2} y={y + (node.sublabel ? 18 : 28)} textAnchor="middle" fontSize={11} fontWeight="600" fill="#E8EAED">
              {node.label}
            </text>
            {node.sublabel && (
              <text x={x + NODE_W / 2} y={y + 32} textAnchor="middle" fontSize={9} fill="#9BA1AC">
                {node.sublabel}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}
