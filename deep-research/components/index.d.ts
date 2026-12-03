import type { ReactNode } from 'react';

export interface LabelProps { children?: ReactNode; className?: string }
/** Opens a page or section. `title` may contain "\n" for line breaks. */
export interface SectionHeaderProps { number?: string; title: string; kicker?: string; className?: string }
/** One-sentence finding in a bordered box. */
export interface AnswerBoxProps { label?: string; children?: ReactNode; className?: string }
/** Mist panel for supporting context. */
export interface EvidencePanelProps { title?: string; refText?: string; children?: ReactNode; className?: string }
/** How sure a claim is. Solid, hatched or dashed mark. */
export interface CertaintyChipProps { level: 'known' | 'inferred' | 'guessed'; children?: ReactNode; className?: string }
/** 3–5 numbered steps joined by arrows. */
export interface ProcessFlowProps { steps: string[]; highlightLast?: boolean; className?: string }
/** One numbered source reference. */
export interface SourceLineProps { n?: number; children?: ReactNode; className?: string }
/** Ruled comparison table. */
export interface DataTableProps { columns: string[]; rows: ReactNode[][]; numericColumns?: number[]; striped?: boolean; caption?: string; className?: string }
/** 2–4 key numbers with labels. */
export interface StatRowProps { stats: { value: ReactNode; label: string; accent?: boolean }[]; className?: string }

export declare function Label(p: LabelProps): JSX.Element;
export declare function SectionHeader(p: SectionHeaderProps): JSX.Element;
export declare function AnswerBox(p: AnswerBoxProps): JSX.Element;
export declare function EvidencePanel(p: EvidencePanelProps): JSX.Element;
export declare function CertaintyChip(p: CertaintyChipProps): JSX.Element;
export declare function ProcessFlow(p: ProcessFlowProps): JSX.Element;
export declare function SourceLine(p: SourceLineProps): JSX.Element;
export declare function DataTable(p: DataTableProps): JSX.Element;
export declare function StatRow(p: StatRowProps): JSX.Element;
