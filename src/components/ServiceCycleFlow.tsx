'use client';

import {
  Handle,
  MarkerType,
  Position,
  ReactFlow,
  type Edge,
  type Node,
  type NodeProps,
} from '@xyflow/react';
import {
  BookOpen,
  Brain,
  Building2,
  ClipboardList,
  Ear,
  HeartHandshake,
  Lightbulb,
  MessagesSquare,
  RefreshCw,
  Sprout,
  UsersRound,
  type LucideIcon,
} from 'lucide-react';
import '@xyflow/react/dist/style.css';
import type { ServiceCycle, ServiceCycleIcon, ServiceCycleStep } from '@/data/services';
import styles from './ServiceCycleFlow.module.css';

type PositionedStep = ServiceCycleStep & Record<string, unknown> & {
  incoming: Position;
  outgoing: Position;
};

type CycleNode = Node<PositionedStep, 'cycleStep'>;

const icons: Record<ServiceCycleIcon, LucideIcon> = {
  listen: Ear,
  understand: Brain,
  reflect: Lightbulb,
  dialogue: MessagesSquare,
  care: HeartHandshake,
  review: RefreshCw,
  workplace: Building2,
  team: UsersRound,
  plan: ClipboardList,
  learn: BookOpen,
  practice: Sprout,
};

const layout = [
  { x: 250, y: 8, incoming: Position.Left, outgoing: Position.Right },
  { x: 490, y: 102, incoming: Position.Left, outgoing: Position.Bottom },
  { x: 490, y: 280, incoming: Position.Top, outgoing: Position.Left },
  { x: 250, y: 378, incoming: Position.Right, outgoing: Position.Left },
  { x: 10, y: 280, incoming: Position.Right, outgoing: Position.Top },
  { x: 10, y: 102, incoming: Position.Bottom, outgoing: Position.Right },
] as const;

function CycleStepNode({ data }: NodeProps<CycleNode>) {
  const Icon = icons[data.icon];

  return (
    <article className={styles.node}>
      <Handle type="target" position={data.incoming} />
      <div className={styles.stepHeading}>
        <span className={styles.stepIcon}><Icon size={19} strokeWidth={1.8} aria-hidden="true" /></span>
        <h4>{data.title}</h4>
      </div>
      <p>{data.description}</p>
      <Handle type="source" position={data.outgoing} />
    </article>
  );
}

const nodeTypes = { cycleStep: CycleStepNode };

export default function ServiceCycleFlow({ cycle }: { cycle: ServiceCycle }) {
  const nodes: CycleNode[] = cycle.steps.map((step, index) => ({
    id: `step-${index}`,
    type: 'cycleStep',
    position: { x: layout[index].x, y: layout[index].y },
    data: { ...step, incoming: layout[index].incoming, outgoing: layout[index].outgoing },
    sourcePosition: layout[index].outgoing,
    targetPosition: layout[index].incoming,
  }));
  const edges: Edge[] = cycle.steps.map((_, index) => ({
    id: `step-${index}-to-${(index + 1) % cycle.steps.length}`,
    source: `step-${index}`,
    target: `step-${(index + 1) % cycle.steps.length}`,
    type: 'default',
    markerEnd: { type: MarkerType.Arrow, color: '#c99196' },
    style: { stroke: '#c99196', strokeWidth: 1.5 },
  }));

  return (
    <section className={styles.cycle} aria-labelledby="service-cycle-title">
      <div className={styles.intro}>
        <p className={styles.eyebrow}>{cycle.eyebrow}</p>
        <h2 id="service-cycle-title">{cycle.title}</h2>
        <p>{cycle.description}</p>
      </div>

      <div className={styles.canvas} role="group" aria-label={`${cycle.title}: a repeating process`}>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          nodeTypes={nodeTypes}
          fitView
          fitViewOptions={{ padding: 0.08 }}
          minZoom={0.55}
          maxZoom={1.1}
          nodesDraggable={false}
          nodesConnectable={false}
          elementsSelectable={false}
          panOnDrag={false}
          zoomOnScroll={false}
          zoomOnPinch={false}
          zoomOnDoubleClick={false}
        />
      </div>

      <ol className={styles.mobileSteps}>
        {cycle.steps.map(({ title, description, icon }) => {
          const Icon = icons[icon];
          return (
            <li key={title}>
              <span className={styles.stepIcon}><Icon size={19} strokeWidth={1.8} aria-hidden="true" /></span>
              <div><h3>{title}</h3><p>{description}</p></div>
            </li>
          );
        })}
      </ol>
      <p className={styles.loopNote}>What you learn helps shape the next conversation.</p>
    </section>
  );
}
