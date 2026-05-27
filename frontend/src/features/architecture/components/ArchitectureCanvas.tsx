import { useMemo, useState, useCallback, useEffect } from 'react';
import {
  ReactFlow,
  Controls,
  Background,
  applyNodeChanges,
  applyEdgeChanges,
  Handle,
  Position,
  BackgroundVariant
} from '@xyflow/react';
import type {
  NodeChange,
  EdgeChange,
  Node,
  Edge
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import type { BlueprintData } from '@/store/blueprintStore';
import { Database, MonitorSmartphone, Server, CloudCog, ShieldCheck, CreditCard, Globe, Sparkles, Cpu } from 'lucide-react';
import dagre from 'dagre';

const dagreGraph = new dagre.graphlib.Graph();
dagreGraph.setDefaultEdgeLabel(() => ({}));

const nodeWidth = 250;
const nodeHeight = 120;

const getLayoutedElements = (nodes: Node[], edges: Edge[], direction = 'TB') => {
  const isHorizontal = direction === 'LR';
  dagreGraph.setGraph({ rankdir: direction, nodesep: 100, ranksep: 100, ranker: 'longest-path' });

  nodes.forEach((node) => {
    dagreGraph.setNode(node.id, { width: nodeWidth, height: nodeHeight });
  });

  edges.forEach((edge) => {
    dagreGraph.setEdge(edge.source, edge.target);
  });

  dagre.layout(dagreGraph);

  const newNodes = nodes.map((node) => {
    const nodeWithPosition = dagreGraph.node(node.id);
    return {
      ...node,
      targetPosition: isHorizontal ? Position.Left : Position.Top,
      sourcePosition: isHorizontal ? Position.Right : Position.Bottom,
      position: {
        x: nodeWithPosition.x - nodeWidth / 2,
        y: nodeWithPosition.y - nodeHeight / 2,
      },
    };
  });

  return { nodes: newNodes, edges };
};

// Custom Nodes with modern premium styles and dynamic category tracking
const CustomNode = ({ data }: { data: any }) => {
  const category = (data.category || 'api').toLowerCase();
  
  const isFrontend = category === 'frontend';
  const isBackend = category === 'backend';
  const isDatabase = category === 'database';
  const isAuth = category === 'auth';
  const isPayment = category === 'payment';
  const isCdn = category === 'cdn';
  const isAi = category === 'ai';

  const Icon = isFrontend ? MonitorSmartphone :
               isBackend ? Server :
               isDatabase ? Database :
               isAuth ? ShieldCheck :
               isPayment ? CreditCard :
               isCdn ? Globe :
               isAi ? Sparkles : Cpu;

  return (
    <div className={`px-5 py-4 shadow-[0_0_20px_rgba(0,0,0,0.3)] rounded-2xl border backdrop-blur-2xl min-w-[200px] relative overflow-hidden group transition-all duration-300 hover:scale-105
      ${isFrontend ? 'bg-blue-950/85 border-blue-500/40 text-blue-100 shadow-blue-500/10 hover:border-blue-400' : 
        isBackend ? 'bg-emerald-950/85 border-emerald-500/40 text-emerald-100 shadow-emerald-500/10 hover:border-emerald-400' :
        isDatabase ? 'bg-orange-950/85 border-orange-500/40 text-orange-100 shadow-orange-500/10 hover:border-orange-400' :
        isAuth ? 'bg-rose-950/85 border-rose-500/40 text-rose-100 shadow-rose-500/10 hover:border-rose-400' :
        isPayment ? 'bg-amber-950/85 border-amber-500/40 text-amber-100 shadow-amber-500/10 hover:border-amber-400' :
        isCdn ? 'bg-indigo-950/85 border-indigo-500/40 text-indigo-100 shadow-indigo-500/10 hover:border-indigo-400' :
        isAi ? 'bg-purple-950/85 border-purple-500/40 text-purple-100 shadow-purple-500/10 hover:border-purple-400' :
        'bg-slate-900/85 border-slate-700/40 text-slate-100 shadow-slate-500/10 hover:border-slate-500'
      }
    `}>
      <Handle type="target" position={Position.Top} className="w-2.5 h-2.5 !bg-slate-500 border-none !opacity-85" />
      <div className="flex flex-col items-center gap-2 relative z-10">
        <div className={`p-2.5 rounded-xl ${
          isFrontend ? 'bg-blue-500/20 text-blue-400' : 
          isBackend ? 'bg-emerald-500/20 text-emerald-400' : 
          isDatabase ? 'bg-orange-500/20 text-orange-400' : 
          isAuth ? 'bg-rose-500/20 text-rose-400' : 
          isPayment ? 'bg-amber-500/20 text-amber-400' : 
          isCdn ? 'bg-indigo-500/20 text-indigo-400' : 
          isAi ? 'bg-purple-500/20 text-purple-400' : 
          'bg-slate-500/20 text-slate-400'
        }`}>
          <Icon className="w-5 h-5" />
        </div>
        <div className="text-sm font-semibold text-center tracking-tight mt-0.5">{data.label}</div>
        {data.tech && <div className="text-[10px] uppercase tracking-widest font-bold opacity-60 text-center">{data.tech}</div>}
      </div>
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-b from-white/10 to-transparent pointer-events-none" />
      <Handle type="source" position={Position.Bottom} className="w-2.5 h-2.5 !bg-slate-500 border-none !opacity-85" />
    </div>
  );
};

const nodeTypes = {
  custom: CustomNode,
};

interface ArchitectureCanvasProps {
  blueprint: BlueprintData;
}

const DEFAULT_NODES: Node[] = [
  { id: '1', type: 'custom', position: { x: 0, y: 0 }, data: { label: 'Web Application', tech: 'React', category: 'frontend' } },
  { id: '2', type: 'custom', position: { x: 0, y: 0 }, data: { label: 'API Gateway', tech: 'Node.js', category: 'backend' } },
  { id: '3', type: 'custom', position: { x: 0, y: 0 }, data: { label: 'Main Database', tech: 'PostgreSQL', category: 'database' } }
];

const DEFAULT_EDGES: Edge[] = [
  { id: 'e1-2', source: '1', target: '2', animated: true, style: { stroke: '#475569', strokeWidth: 2 } },
  { id: 'e2-3', source: '2', target: '3', animated: true, style: { stroke: '#475569', strokeWidth: 2 } }
];

export function ArchitectureCanvas({ blueprint }: ArchitectureCanvasProps) {
  const hasValidData = blueprint?.architecture && Array.isArray(blueprint.architecture.nodes) && blueprint.architecture.nodes.length > 0;

  const rawNodes: Node[] = hasValidData ? blueprint.architecture.nodes.map((node: any, i: number) => ({
    id: node.id || `node-${i}`,
    type: 'custom',
    position: { x: 0, y: 0 },
    data: {
      label: node.data?.label || node.label || 'Service',
      tech: node.data?.tech || '',
      category: node.data?.category || node.type || 'api'
    }
  })) : DEFAULT_NODES;

  const rawEdges: Edge[] = (hasValidData && Array.isArray(blueprint.architecture.edges)) 
    ? blueprint.architecture.edges.map((edge: any, i: number) => ({
      id: edge.id || `e-${i}`,
      source: edge.source,
      target: edge.target,
      animated: edge.animated ?? true,
      style: { stroke: '#64748b', strokeWidth: 2 }
    })) 
    : DEFAULT_EDGES;

  const { nodes: layoutedNodes, edges: layoutedEdges } = getLayoutedElements(
    rawNodes,
    rawEdges,
    'TB'
  );

  const [nodes, setNodes] = useState<Node[]>(layoutedNodes);
  const [edges, setEdges] = useState<Edge[]>(layoutedEdges);

  // Re-run layout if blueprint changes
  useEffect(() => {
    const { nodes: layoutedNodes, edges: layoutedEdges } = getLayoutedElements(
      rawNodes,
      rawEdges,
      'TB'
    );
    setNodes(layoutedNodes);
    setEdges(layoutedEdges);
  }, [blueprint]);

  const onNodesChange = useCallback(
    (changes: NodeChange<Node>[]) => setNodes((nds) => applyNodeChanges(changes, nds)),
    [],
  );
  const onEdgesChange = useCallback(
    (changes: EdgeChange<Edge>[]) => setEdges((eds) => applyEdgeChanges(changes, eds)),
    [],
  );

  return (
    <div className="w-full h-[600px] md:h-full min-h-[500px] rounded-xl overflow-hidden border border-slate-800">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        nodeTypes={nodeTypes}
        fitView
        className="bg-slate-950"
      >
        <Background variant={BackgroundVariant.Dots} gap={16} size={1} color="#334155" />
        <Controls className="!bg-slate-900 !border-slate-800 fill-slate-300" />
      </ReactFlow>
    </div>
  );
}
