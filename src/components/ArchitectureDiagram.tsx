import { Fragment } from "react";
import type { ArchitectureFlow } from "../data/types";

/** Renders a vertical flow diagram with optional branching side-panels. */
export function ArchitectureDiagram({ flow }: { flow: ArchitectureFlow }) {
  return (
    <div className="arch-card">
      <div className="arch-label">{flow.label}</div>
      <div className="arch-flow">
        {flow.steps.map((s, i) => (
          <Fragment key={`${s.label}-${i}`}>
            <div className="arch-step">
              {s.label}
              {s.detail && <span className="arch-step-detail">{s.detail}</span>}
            </div>
            {i < flow.steps.length - 1 && <div className="arch-arrow" />}
          </Fragment>
        ))}
      </div>
      {flow.branches?.map((b) => (
        <div className="arch-branch" key={b.label}>
          <div className="arch-branch-label">{b.label}</div>
          <div className="arch-branch-steps">
            {b.steps.map((s) => (
              <span key={s}>{s}</span>
            ))}
          </div>
          {b.note && <div className="arch-branch-note">{b.note}</div>}
        </div>
      ))}
    </div>
  );
}