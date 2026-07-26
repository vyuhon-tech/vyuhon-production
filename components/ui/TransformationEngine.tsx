'use client';

import { useState } from 'react';
import Link from 'next/link';
import { SERVICES, Service } from '@/data/services';
import DisciplineVisual from '@/components/ui/DisciplineVisual';

// Value metrics per discipline to enrich the interactive HUD
const DISCIPLINE_METRICS: Record<string, { label: string; value: string; detail: string }> = {
  '01': { label: 'Transformation Velocity', value: '3.5x', detail: 'Faster alignment from vision to approved executive roadmap.' },
  '02': { label: 'Time-to-Market', value: '< 90 Days', detail: 'Rapid MVP discovery, validation, and production rollout.' },
  '03': { label: 'Adoption Rate', value: '98%', detail: 'Intuitive design systems built for high enterprise engagement.' },
  '04': { label: 'Workflow Automation', value: '100%', detail: 'Autonomous AI agents & LLM integrations natively embedded.' },
  '05': { label: 'Code Quality & Uptime', value: '99.99%', detail: 'Full-stack cloud architectures built for resilient scale.' },
  '06': { label: 'Platform Integration', value: 'Seamless', detail: 'Zero operational friction with enterprise legacy stack.' },
  '07': { label: 'Continuous Growth', value: '24/7', detail: 'Real-time telemetry, model tuning, and managed operations.' },
};

// Capability detail tooltips/previews when clicking chips
const CHIP_DETAILS: Record<string, string> = {
  'AI Roadmapping': 'Strategic evaluation of high-ROI AI use cases tailored to core business metrics.',
  'Digital Transformation': 'Holistic modernization of enterprise operations, systems, and teams.',
  'AI Governance': 'Ethical, compliant, and security-first AI frameworks built for enterprise safety.',
  'Product Discovery': 'User interviews, competitive analysis, and rapid prototyping to refine concepts.',
  'Roadmaps': 'Prioritized execution timelines with clear technical and business milestones.',
  'MVP Development': 'Lean engineering designed to ship user-tested products into market fast.',
  'UX Research': 'Data-backed user testing and workflow analysis to remove adoption friction.',
  'UI Design': 'Modern, high-craft aesthetics tailored to complex SaaS and enterprise platforms.',
  'Design Systems': 'Scalable UI component libraries that unify brand and engineering efficiency.',
  'AI Agents': 'Autonomous intelligent agents capable of multi-step task execution.',
  'GenAI': 'Custom generative models fine-tuned on proprietary organizational knowledge.',
  'LLM Integration': 'Enterprise-grade LLM orchestration with guardrails, RAG, and memory.',
  'Full-Stack': 'End-to-end web & mobile software engineering using modern frameworks.',
  'Mobile': 'High-performance iOS & Android applications with native responsiveness.',
  'Cloud & DevOps': 'Automated CI/CD pipelines, container orchestration, and multi-cloud infra.',
  'Implementation & Deployment': 'Turnkey deployment into staging and production without downtime.',
  'Integration & Migration': 'Secure API bridges and database migrations connecting existing stack.',
  'Adoption & Change': 'Comprehensive team onboarding and training to maximize user buy-in.',
  'Support': 'Dedicated SLA-backed engineering team ready to resolve issues instantly.',
  'Monitoring': 'Real-time observability tracking performance, error rates, and AI model health.',
  'Optimisation': 'Iterative performance tuning, cost reduction, and continuous upgrades.',
};

// Theme color tokens matching each discipline
const DISCIPLINE_THEMES: Record<string, { accent: string; glow: string; border: string }> = {
  '01': { accent: '#9775FF', glow: 'rgba(151, 117, 255, 0.18)', border: 'rgba(151, 117, 255, 0.4)' },
  '02': { accent: '#29DCA4', glow: 'rgba(41, 220, 164, 0.18)', border: 'rgba(41, 220, 164, 0.4)' },
  '03': { accent: '#3B75FD', glow: 'rgba(59, 117, 253, 0.18)', border: 'rgba(59, 117, 253, 0.4)' },
  '04': { accent: '#E8A33D', glow: 'rgba(232, 163, 61, 0.18)', border: 'rgba(232, 163, 61, 0.4)' },
  '05': { accent: '#8B5CF6', glow: 'rgba(139, 92, 246, 0.18)', border: 'rgba(139, 92, 246, 0.4)' },
  '06': { accent: '#F87171', glow: 'rgba(248, 113, 113, 0.18)', border: 'rgba(248, 113, 113, 0.4)' },
  '07': { accent: '#10B981', glow: 'rgba(16, 185, 129, 0.18)', border: 'rgba(16, 185, 129, 0.4)' },
};

const TAB_SCROLL_STEP = 550; // px per discipline scroll step

export default function TransformationEngine() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [selectedChip, setSelectedChip] = useState<string | null>(null);

  const N = SERVICES.length;
  const currentSvc: Service = SERVICES[activeIdx];
  const metric = DISCIPLINE_METRICS[currentSvc.num];
  const theme = DISCIPLINE_THEMES[currentSvc.num] || DISCIPLINE_THEMES['01'];

  // Select node handler
  const handleSelectNode = (i: number) => {
    setActiveIdx(i);
    setSelectedChip(null);
  };

  // Keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      handleSelectNode((activeIdx + 1) % N);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      handleSelectNode((activeIdx - 1 + N) % N);
    }
  };

  return (
    <section 
      className="sec sec-rule-top te-section reveal" 
      aria-label="Interactive Transformation Engine"
      onKeyDown={handleKeyDown}
      tabIndex={0}
    >
        <div className="container">
          {/* Section Header */}
          <div className="te-header reveal">
            <div className="te-header-main">
              <div className="eyebrow" style={{ marginBottom: 18 }}>Transformation Studio</div>
              <h2 className="display-lg">
                One studio.<br />
                <span className="display-it accent-purple te-subtitle-line">Seven connected disciplines.</span>
              </h2>
              <p className="body-md te-desc-line" style={{ marginTop: 16 }}>
                A unified engine for modern business transformation — from high-level strategy to continuous AI scale.
              </p>
            </div>
          </div>

          {/* Dynamic Engine Interconnected Rail */}
          <div className="te-rail-wrapper reveal">
            <div className="te-rail-line" />
            <div 
              className="te-rail-progress"
              style={{
                width: `${(activeIdx / (N - 1)) * 100}%`,
                background: theme.accent,
              }}
            />
            <div className="te-rail" role="tablist" aria-label="Engine Disciplines">
              {SERVICES.map((s, i) => {
                const isActive = activeIdx === i;
                const nodeTheme = DISCIPLINE_THEMES[s.num];
                return (
                  <button
                    key={s.num}
                    role="tab"
                    id={`te-tab-${s.num}`}
                    aria-selected={isActive}
                    aria-controls={`te-panel-${s.num}`}
                    className={`te-node ${isActive ? 'active' : ''}`}
                    onClick={() => handleSelectNode(i)}
                    style={{
                      '--node-accent': nodeTheme.accent,
                      '--node-glow': nodeTheme.glow,
                    } as React.CSSProperties}
                  >
                    <div className="te-node-outer">
                      <div className="te-node-circle">
                        <span className="te-node-num">{s.num}</span>
                      </div>
                    </div>
                    <span className="te-node-title">{s.title}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Holographic Interactive HUD Canvas Stage */}
          <div
            key={currentSvc.num}
            id={`te-panel-${currentSvc.num}`}
            role="tabpanel"
            aria-labelledby={`te-tab-${currentSvc.num}`}
            className="te-stage"
            style={{
              '--theme-accent': theme.accent,
              '--theme-glow': theme.glow,
              '--theme-border': theme.border,
            } as React.CSSProperties}
          >
            {/* Left / Primary HUD Info */}
            <div className="te-stage-content">
              <div className="te-stage-eyebrow te-stagger-1">
                <span className="te-stage-num">STAGE {currentSvc.num} // 07</span>
                <span className="te-stage-divider" />
                <span className="te-stage-tag">ACTIVE ENGINE MODULE</span>
              </div>

              <h3 className="display-md te-stage-title te-stagger-2">{currentSvc.title}</h3>
              <p className="body-md te-stage-desc te-stagger-3">{currentSvc.desc}</p>

              {/* Interactive Capability Chips */}
              <div className="te-chips-area te-stagger-4">
                <div className="te-chips-label">CORE CAPABILITIES</div>
                <div className="te-chips-group">
                  {currentSvc.chips.map((chip) => {
                    const isSelected = selectedChip === chip;
                    return (
                      <button
                        key={chip}
                        onClick={() => setSelectedChip(isSelected ? null : chip)}
                        className={`te-chip ${isSelected ? 'active' : ''}`}
                        type="button"
                      >
                        <span>{chip}</span>
                        <span className="te-chip-icon">{isSelected ? '✓' : '+'}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Dynamic Chip Tooltip Detail */}
                {selectedChip && CHIP_DETAILS[selectedChip] && (
                  <div className="te-chip-preview">
                    <span className="te-preview-icon">💡</span>
                    <div>
                      <strong>{selectedChip}:</strong> {CHIP_DETAILS[selectedChip]}
                    </div>
                  </div>
                )}
              </div>

              {/* Value Metric Card */}
              {metric && (
                <div className="te-metric-card te-stagger-5">
                  <div className="te-metric-v">
                    <span className="te-metric-num">{metric.value}</span>
                    <span className="te-metric-lbl">{metric.label}</span>
                  </div>
                  <p className="te-metric-detail">{metric.detail}</p>
                </div>
              )}

              {/* Direct CTA */}
              <div className="te-stage-cta te-stagger-6">
                <Link href="/services" className="btn btn-ink btn-sm te-cta-btn">
                  <span>Explore {currentSvc.title} Services</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>

            {/* Right / Visual Stage */}
            <div className="te-stage-visual-wrap te-stagger-visual">
              <div className="te-visual-card">
                <div className="te-visual-header">
                  <div className="te-window-dots">
                    <span className="dot red" />
                    <span className="dot yellow" />
                    <span className="dot green" />
                  </div>
                  <div className="te-window-title">vyuhon://engine/{currentSvc.title.toLowerCase().replace(/[^a-z0-9]/g, '-')}</div>
                </div>
                <div className="te-visual-body">
                  <DisciplineVisual num={currentSvc.num} />
                </div>
              </div>
            </div>
          </div>

          {/* SEO Structured Fallback List */}
          <div className="sr-only">
            <h3>All 7 Service Disciplines</h3>
            <ul>
              {SERVICES.map((s) => (
                <li key={s.num}>
                  <h4>{s.title}</h4>
                  <p>{s.desc}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
  );
}
