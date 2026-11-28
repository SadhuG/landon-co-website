"use client";

import { ProcessPanel, useStepPanel } from "@/components/site/process-panel";
import { processSteps } from "@/copy/process";

/**
 * The five step panels on /process. Nothing on the page opens them (Figma's
 * Process page has no panel links: the step is already on the page); they
 * open from the URL, e.g. /process#step-03. On close, focus moves to that
 * step's title.
 */
export function ProcessPanels() {
  const [open, setOpen] = useStepPanel(processSteps);
  return (
    <ProcessPanel
      steps={processSteps}
      open={open}
      onOpenChange={setOpen}
      returnFocus={(i) =>
        document.getElementById(`${processSteps[i].id}-title`)
      }
    />
  );
}
