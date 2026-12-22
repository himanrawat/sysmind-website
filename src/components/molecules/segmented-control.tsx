'use client';

import { useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react';
import { nextTabIndex } from './next-tab-index';

export type SegmentOption = {
  id: string;
  label: string;
};

type SegmentedControlProps = {
  /** Accessible name for the whole control. */
  label: string;
  /** Prefix shared with the panels this control switches, for aria wiring. */
  idBase: string;
  options: readonly SegmentOption[];
  value: string;
  onChange: (id: string) => void;
};

export function getSegmentIds(idBase: string, optionId: string) {
  return {
    tabId: `${idBase}-tab-${optionId}`,
    panelId: `${idBase}-panel-${optionId}`,
  };
}

/** Pill-shaped tab list: one option is selected at a time. */
export function SegmentedControl({
  label,
  idBase,
  options,
  value,
  onChange,
}: SegmentedControlProps) {
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const listRef = useRef<HTMLDivElement>(null);
  const [initialValue] = useState(value);
  const [indicator, setIndicator] = useState<{
    left: number;
    top: number;
    width: number;
    height: number;
  } | null>(null);

  // Measure the selected tab so the plate can slide to it; re-measure on resize.
  useLayoutEffect(() => {
    const list = listRef.current;
    if (!list) return;
    function measure() {
      const active = list?.querySelector<HTMLElement>('[aria-selected="true"]');
      setIndicator(
        active
          ? {
              left: active.offsetLeft,
              top: active.offsetTop,
              width: active.offsetWidth,
              height: active.offsetHeight,
            }
          : null,
      );
    }
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(list);
    list
      .querySelectorAll('[role="tab"]')
      .forEach((tab) => observer.observe(tab));
    return () => observer.disconnect();
  }, [value, options]);

  function handleKeyDown(event: KeyboardEvent, index: number) {
    const target = nextTabIndex(index, event.key, options.length);
    const targetOption = target === null ? undefined : options[target];
    if (target === null || !targetOption) return;
    event.preventDefault();
    onChange(targetOption.id);
    tabRefs.current[target]?.focus();
  }

  return (
    <div
      ref={listRef}
      role="tablist"
      aria-label={label}
      className="relative inline-flex gap-1 rounded-full bg-pill p-1"
    >
      {indicator && (
        <span
          aria-hidden="true"
          data-slot="seg-indicator"
          className="absolute top-0 left-0"
          style={{
            width: indicator.width,
            height: indicator.height,
            transform: `translate(${indicator.left}px, ${indicator.top}px)`,
          }}
        >
          <span
            key={value}
            data-slot="seg-plate"
            data-moved={value !== initialValue}
            className="block size-full rounded-full bg-white shadow-seg"
          />
        </span>
      )}
      {options.map((option, index) => {
        const isSelected = option.id === value;
        const { tabId, panelId } = getSegmentIds(idBase, option.id);
        return (
          <button
            key={option.id}
            ref={(element) => {
              tabRefs.current[index] = element;
            }}
            id={tabId}
            type="button"
            role="tab"
            aria-selected={isSelected}
            aria-controls={panelId}
            tabIndex={isSelected ? 0 : -1}
            onClick={() => onChange(option.id)}
            onKeyDown={(event) => handleKeyDown(event, index)}
            className={
              // Until the plate is measured (server render), the selected tab paints its own.
              isSelected
                ? `relative z-10 h-11 cursor-pointer rounded-full px-6 font-medium text-ink ${indicator ? '' : 'bg-white shadow-seg'}`
                : 'relative z-10 h-11 cursor-pointer rounded-full px-6 font-medium text-muted hover:text-ink motion-safe:transition-colors'
            }
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
