'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  getSegmentIds,
  SegmentedControl,
} from '../molecules/segmented-control';

export type SegmentedTab = {
  id: string;
  label: string;
  content: ReactNode;
};

type SegmentedTabsProps = {
  label: string;
  idBase: string;
  tabs: readonly SegmentedTab[];
};

/**
 * A segmented control with the panels it switches. Every panel stays in the
 * HTML (hidden when not selected) so the content is readable without scripts.
 */
export function SegmentedTabs({ label, idBase, tabs }: SegmentedTabsProps) {
  const [selectedId, setSelectedId] = useState(tabs[0]?.id ?? '');
  // Animate panels only after the visitor switches, never on first load.
  const [hasSwitched, setHasSwitched] = useState(false);
  // The panel being switched away from stays visible while it fades out.
  const [leavingId, setLeavingId] = useState<string | null>(null);
  const leaveTimer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(leaveTimer.current), []);

  function select(id: string) {
    if (id === selectedId) return;
    setHasSwitched(true);
    setLeavingId(selectedId);
    setSelectedId(id);
    window.clearTimeout(leaveTimer.current);
    // Matches the seg-card-out duration in globals.css.
    leaveTimer.current = window.setTimeout(() => setLeavingId(null), 220);
  }

  // A link to a tab (for example /#audience-tab-job-seekers) selects that tab.
  useEffect(() => {
    function selectTabFromHash() {
      const hash = window.location.hash.slice(1);
      const match = tabs.find(
        (tab) => getSegmentIds(idBase, tab.id).tabId === hash,
      );
      if (match) setSelectedId(match.id);
    }
    selectTabFromHash();
    window.addEventListener('hashchange', selectTabFromHash);
    return () => window.removeEventListener('hashchange', selectTabFromHash);
  }, [idBase, tabs]);

  return (
    <>
      <div className="flex justify-center">
        <SegmentedControl
          label={label}
          idBase={idBase}
          options={tabs}
          value={selectedId}
          onChange={select}
        />
      </div>
      {/* Panels share one grid cell so the old and new cards overlap while they cross-fade. */}
      <div className="mt-14 grid">
        {tabs.map((tab) => {
          const { tabId, panelId } = getSegmentIds(idBase, tab.id);
          const isLeaving = tab.id === leavingId;
          return (
            <div
              key={tab.id}
              id={panelId}
              role="tabpanel"
              aria-labelledby={tabId}
              hidden={tab.id !== selectedId && !isLeaving}
              aria-hidden={isLeaving || undefined}
              inert={isLeaving}
              data-animate={hasSwitched}
              data-leaving={isLeaving}
              className="col-start-1 row-start-1 data-[leaving=true]:pointer-events-none"
            >
              {tab.content}
            </div>
          );
        })}
      </div>
    </>
  );
}
