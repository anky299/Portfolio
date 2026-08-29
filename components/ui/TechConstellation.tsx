'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { techNodesData, TechNode } from '@/data/skills';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { cn } from '@/lib/utils';
import {
  FileCode,
  Cpu,
  Globe,
  Layout,
  Database,
  GitBranch,
  Github,
  Layers,
  Terminal,
  Code,
  FolderGit2,
  ListFilter,
  Network,
} from 'lucide-react';

const iconMap: Record<string, React.ReactNode> = {
  FileCode: <FileCode className="w-4 h-4" />,
  Cpu: <Cpu className="w-4 h-4" />,
  Globe: <Globe className="w-4 h-4" />,
  Layout: <Layout className="w-4 h-4" />,
  Database: <Database className="w-4 h-4" />,
  GitBranch: <GitBranch className="w-4 h-4" />,
  Github: <Github className="w-4 h-4" />,
  Layers: <Layers className="w-4 h-4" />,
  Terminal: <Terminal className="w-4 h-4" />,
  Code: <Code className="w-4 h-4" />,
};

interface TechConstellationProps {
  onHoverSkill?: (id: string | null) => void;
}

export function TechConstellation({ onHoverSkill }: TechConstellationProps) {
  const [selectedNodeId, setSelectedNodeId] = useState<string>('python');
  const [viewMode, setViewMode] = useState<'constellation' | 'list'>('constellation');

  const handleSelectNode = (id: string) => {
    setSelectedNodeId(id);
    if (onHoverSkill) onHoverSkill(id);
  };

  const selectedNode = techNodesData.find((node) => node.id === selectedNodeId) || techNodesData[0];

  // Helper to check if two nodes are connected
  const isConnected = (nodeA: string, nodeB: string) => {
    const a = techNodesData.find((n) => n.id === nodeA);
    const b = techNodesData.find((n) => n.id === nodeB);
    return (
      (a && a.connectedTo.includes(nodeB)) ||
      (b && b.connectedTo.includes(nodeA))
    );
  };

  return (
    <div className="space-y-8">
      {/* Controls & View Mode Toggle */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-800/80">
        <div className="flex items-center gap-2 font-mono-code text-xs text-sky-400 font-semibold uppercase tracking-wider">
          <Network className="w-4 h-4" />
          <span>INTERACTIVE TECHNOLOGY CONSTELLATION</span>
        </div>

        {/* View mode switcher for accessibility */}
        <div className="flex items-center gap-2 bg-slate-950 p-1 rounded-lg border border-slate-800 font-mono-code text-xs">
          <button
            onClick={() => setViewMode('constellation')}
            className={cn(
              'px-3 py-1.5 rounded-md transition-all flex items-center gap-1.5 cursor-pointer',
              viewMode === 'constellation'
                ? 'bg-sky-500/20 text-sky-300 font-bold border border-sky-500/30'
                : 'text-slate-400 hover:text-slate-200'
            )}
          >
            <Network className="w-3.5 h-3.5" />
            <span>Constellation View</span>
          </button>
          <button
            onClick={() => setViewMode('list')}
            className={cn(
              'px-3 py-1.5 rounded-md transition-all flex items-center gap-1.5 cursor-pointer',
              viewMode === 'list'
                ? 'bg-sky-500/20 text-sky-300 font-bold border border-sky-500/30'
                : 'text-slate-400 hover:text-slate-200'
            )}
          >
            <ListFilter className="w-3.5 h-3.5" />
            <span>List View</span>
          </button>
        </div>
      </div>

      {viewMode === 'constellation' ? (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
        >
          {/* Interactive Constellation Visual Canvas (7 cols) */}
          <div className="lg:col-span-7 relative min-h-[420px] sm:min-h-[480px] rounded-2xl bg-[#070b14]/90 border border-slate-800/90 p-6 backdrop-blur-xl overflow-hidden universe-grid">
            {/* SVG Connecting Lines between Nodes */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
              {techNodesData.map((node) =>
                node.connectedTo.map((targetId) => {
                  const targetNode = techNodesData.find((n) => n.id === targetId);
                  if (!targetNode) return null;

                  const isLineActive =
                    node.id === selectedNodeId || targetId === selectedNodeId;

                  return (
                    <motion.line
                      key={`${node.id}-${targetId}`}
                      initial={{ pathLength: 0, opacity: 0 }}
                      whileInView={{ pathLength: 1, opacity: isLineActive ? 0.8 : 0.25 }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.2 }}
                      x1={`${node.x}%`}
                      y1={`${node.y}%`}
                      x2={`${targetNode.x}%`}
                      y2={`${targetNode.y}%`}
                      stroke={isLineActive ? '#38bdf8' : '#334155'}
                      strokeWidth={isLineActive ? '1.8' : '0.8'}
                      strokeDasharray={isLineActive ? 'none' : '3 3'}
                      className="transition-colors duration-300"
                    />
                  );
                })
              )}
            </svg>

            {/* Central System Core Node */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 pointer-events-none">
              <div className="w-16 h-16 rounded-full bg-sky-950/80 border border-sky-500/40 flex items-center justify-center shadow-[0_0_25px_rgba(14,165,233,0.2)]">
                <div className="w-10 h-10 rounded-full bg-sky-500/20 border border-sky-400 flex items-center justify-center font-mono-code text-[10px] font-bold text-sky-300">
                  CORE
                </div>
              </div>
            </div>

            {/* Tech Nodes */}
            {techNodesData.map((node, index) => {
              const isSelected = node.id === selectedNodeId;
              const isNodeConnected =
                isSelected || isConnected(node.id, selectedNodeId);

              return (
                <motion.button
                  key={node.id}
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: isSelected ? 1.15 : isNodeConnected ? 1 : 0.9 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.1 + index * 0.05 }}
                  onClick={() => setSelectedNodeId(node.id)}
                  onMouseEnter={() => setSelectedNodeId(node.id)}
                  onFocus={() => setSelectedNodeId(node.id)}
                  style={{ left: `${node.x}%`, top: `${node.y}%` }}
                  className={cn(
                    'absolute -translate-x-1/2 -translate-y-1/2 z-20 focus:outline-none focus:ring-2 focus:ring-sky-400 rounded-full transition-all duration-300 cursor-pointer group',
                    isSelected ? 'z-30' : isNodeConnected ? 'opacity-90' : 'opacity-40 hover:opacity-100'
                  )}
                  aria-label={`Select ${node.name}`}
                >
                  <div
                    className={cn(
                      'flex items-center gap-2 px-3 py-1.5 rounded-full backdrop-blur-md border transition-all duration-300 shadow-md font-mono-code text-xs',
                      isSelected
                        ? 'bg-sky-500 text-slate-950 font-bold border-sky-400 shadow-[0_0_20px_rgba(14,165,233,0.4)]'
                        : isNodeConnected
                        ? 'bg-slate-900/90 text-sky-300 border-sky-500/40'
                        : 'bg-slate-950/80 text-slate-400 border-slate-800'
                    )}
                  >
                    <span className="inline-flex items-center">{iconMap[node.iconName]}</span>
                    <span>{node.name}</span>
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Technology Detail Telemetry Panel (5 cols) */}
          <div className="lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedNode.id}
                initial={{ opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -15 }}
                transition={{ duration: 0.25 }}
              >
                <Card variant="telemetry" className="p-7 space-y-6">
                  <div className="flex items-center justify-between border-b border-slate-800/80 pb-4">
                    <div className="flex items-center gap-2">
                      <div className="p-2 rounded-lg bg-sky-500/10 border border-sky-500/30 text-sky-400">
                        {iconMap[selectedNode.iconName]}
                      </div>
                      <div>
                        <h3 className="font-heading text-2xl font-bold text-slate-100">
                          {selectedNode.name}
                        </h3>
                        <Badge variant="sky" size="sm" className="mt-0.5">
                          {selectedNode.category}
                        </Badge>
                      </div>
                    </div>

                    <span className="font-mono-code text-[10px] text-sky-400 uppercase">
                      NODE.ID: {selectedNode.id}
                    </span>
                  </div>

                  <p className="text-slate-300 text-sm leading-relaxed font-sans">
                    {selectedNode.description}
                  </p>

                  {/* Project Relationships Supported by User CV */}
                  {selectedNode.usedInProjects && selectedNode.usedInProjects.length > 0 ? (
                    <div className="p-4 rounded-xl bg-slate-950/80 border border-sky-500/20 space-y-2">
                      <div className="flex items-center gap-2 font-mono-code text-xs text-sky-400 font-semibold">
                        <FolderGit2 className="w-3.5 h-3.5" />
                        <span>Used In Project Systems:</span>
                      </div>
                      <div className="flex flex-wrap gap-2 pt-1">
                        {selectedNode.usedInProjects.map((project) => (
                          <Badge key={project} variant="indicator" size="md">
                            {project}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="p-3.5 rounded-lg bg-slate-950/50 border border-slate-800/80 text-xs font-mono-code text-slate-500">
                      Core technical capability applied across software assignments and system builds.
                    </div>
                  )}

                  {/* Connected Network Nodes Summary */}
                  <div className="pt-2 border-t border-slate-800/80">
                    <div className="font-mono-code text-[11px] text-slate-400 mb-2">
                      Connected Ecosystem Nodes:
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedNode.connectedTo.map((cId) => {
                        const cNode = techNodesData.find((n) => n.id === cId);
                        return cNode ? (
                          <button
                            key={cId}
                            onClick={() => setSelectedNodeId(cId)}
                            className="font-mono-code text-[10px] px-2 py-0.5 rounded bg-slate-900 text-slate-300 hover:text-sky-300 hover:border-sky-500/30 border border-slate-800 transition-colors cursor-pointer"
                          >
                            {cNode.name}
                          </button>
                        ) : null;
                      })}
                    </div>
                  </div>
                </Card>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      ) : (
        /* Accessible List View Fallback */
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {techNodesData.map((node) => (
            <Card key={node.id} variant="glass" glowColor="sky">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-sky-400">
                    {iconMap[node.iconName]}
                  </div>
                  <h4 className="font-heading text-lg font-bold text-slate-100">{node.name}</h4>
                </div>
                <Badge variant="sky" size="sm">
                  {node.category}
                </Badge>
              </div>

              <p className="text-slate-300 text-xs leading-relaxed font-sans mb-3">
                {node.description}
              </p>

              {node.usedInProjects && node.usedInProjects.length > 0 && (
                <div className="flex items-center gap-2 font-mono-code text-xs text-sky-400">
                  <span>Used In:</span>
                  {node.usedInProjects.map((p) => (
                    <Badge key={p} variant="indicator" size="sm">
                      {p}
                    </Badge>
                  ))}
                </div>
              )}
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
