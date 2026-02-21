'use client';

import { useState, useRef, useEffect, useCallback, useMemo } from 'react';

const DAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];
const MONTHS_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function toISO(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function parseISO(iso: string): Date | null {
  if (!iso) return null;
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d);
}

function isSameDay(a: Date, b: Date): boolean {
  return a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate();
}

function isBetween(d: Date, start: Date, end: Date): boolean {
  const t = d.getTime();
  return t > start.getTime() && t < end.getTime();
}

function formatDisplay(iso: string): string {
  if (!iso) return '';
  const d = parseISO(iso);
  if (!d) return '';
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

function getDaysInMonth(year: number, month: number): Date[] {
  const days: Date[] = [];
  const d = new Date(year, month, 1);
  while (d.getMonth() === month) {
    days.push(new Date(d));
    d.setDate(d.getDate() + 1);
  }
  return days;
}

function monthKey(year: number, month: number): string {
  return `${year}-${String(month + 1).padStart(2, '0')}`;
}

function generateMonths(centerDate: Date, before: number, after: number): { year: number; month: number }[] {
  const result: { year: number; month: number }[] = [];
  const start = new Date(centerDate.getFullYear(), centerDate.getMonth() - before, 1);
  const total = before + after + 1;
  for (let i = 0; i < total; i++) {
    const d = new Date(start.getFullYear(), start.getMonth() + i, 1);
    result.push({ year: d.getFullYear(), month: d.getMonth() });
  }
  return result;
}

// ── Month Grid ──────────────────────────────────────────────────────────────

interface MonthGridProps {
  year: number;
  month: number;
  today: Date;
  rangeStart?: Date | null;
  rangeEnd?: Date | null;
  hovered?: Date | null;
  onSelect: (d: Date) => void;
  onHover?: (d: Date | null) => void;
}

function MonthGrid({ year, month, today, rangeStart, rangeEnd, hovered, onSelect, onHover }: MonthGridProps) {
  const days = getDaysInMonth(year, month);
  const startDay = days[0].getDay();
  const blanks = Array.from({ length: startDay });

  function getRangeState(d: Date): 'start' | 'end' | 'mid' | 'none' {
    const s = rangeStart;
    const e = rangeEnd || (hovered && s && !rangeEnd ? hovered : null);
    if (!s || !e) return 'none';
    const [lo, hi] = s.getTime() <= e.getTime() ? [s, e] : [e, s];
    if (isSameDay(d, lo)) return 'start';
    if (isSameDay(d, hi)) return 'end';
    if (isBetween(d, lo, hi)) return 'mid';
    return 'none';
  }

  return (
    <div className="drp-month-grid">
      {blanks.map((_, i) => <div key={`b-${i}`} />)}
      {days.map(d => {
        const isToday = isSameDay(d, today);
        const isSelected =
          (rangeStart && isSameDay(d, rangeStart)) ||
          (rangeEnd && isSameDay(d, rangeEnd));
        const range = getRangeState(d);

        return (
          <div key={d.getTime()} className={`drp-day-cell ${range !== 'none' ? `drp-range-${range}` : ''}`}>
            <button
              type="button"
              onClick={() => onSelect(d)}
              onMouseEnter={() => onHover?.(d)}
              onMouseLeave={() => onHover?.(null)}
              className={`drp-day ${isSelected ? 'selected' : ''} ${isToday ? 'today' : ''}`}
            >
              {d.getDate()}
            </button>
          </div>
        );
      })}
    </div>
  );
}

// ── Scroll Calendar ─────────────────────────────────────────────────────────

interface ScrollCalendarProps {
  rangeStart?: Date | null;
  rangeEnd?: Date | null;
  hovered?: Date | null;
  onSelect: (d: Date) => void;
  onHover?: (d: Date | null) => void;
  onClose?: () => void;
}

function ScrollCalendar({ rangeStart, rangeEnd, hovered, onSelect, onHover, onClose }: ScrollCalendarProps) {
  const today = useMemo(() => new Date(), []);
  const focusDate = rangeStart || today;
  const months = useMemo(() => generateMonths(focusDate, 12, 3), []);
  const scrollRef = useRef<HTMLDivElement>(null);
  const monthRefs = useRef<Map<string, HTMLDivElement>>(new Map());
  const [visibleMonth, setVisibleMonth] = useState({ year: focusDate.getFullYear(), month: focusDate.getMonth() });
  const [showJumper, setShowJumper] = useState(false);
  const [jumperYear, setJumperYear] = useState(focusDate.getFullYear());
  const initialScrollDone = useRef(false);

  useEffect(() => {
    if (initialScrollDone.current) return;
    const key = monthKey(focusDate.getFullYear(), focusDate.getMonth());
    const el = monthRefs.current.get(key);
    if (el && scrollRef.current) {
      requestAnimationFrame(() => {
        el.scrollIntoView({ block: 'start' });
        initialScrollDone.current = true;
      });
    }
  }, []);

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;
    const observer = new IntersectionObserver(
      (entries) => {
        let best: IntersectionObserverEntry | null = null;
        for (const entry of entries) {
          if (entry.isIntersecting) {
            if (!best || entry.intersectionRatio > best.intersectionRatio) best = entry;
          }
        }
        if (best) {
          const key = (best.target as HTMLElement).dataset.month;
          if (key) {
            const [y, m] = key.split('-').map(Number);
            setVisibleMonth({ year: y, month: m - 1 });
          }
        }
      },
      { root: container, rootMargin: '-10% 0px -70% 0px', threshold: [0, 0.25, 0.5, 0.75, 1] }
    );
    monthRefs.current.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  function scrollToMonth(year: number, month: number) {
    const key = monthKey(year, month);
    const el = monthRefs.current.get(key);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setShowJumper(false);
  }

  return (
    <div className="drp-calendar">
      {/* Sticky header */}
      <div className="drp-cal-header">
        <div className="drp-cal-header-row">
          <span className="drp-cal-title">{MONTHS[visibleMonth.month]} {visibleMonth.year}</span>
          <div className="drp-cal-actions">
            <button type="button" onClick={() => scrollToMonth(today.getFullYear(), today.getMonth())} className="drp-today-btn">Today</button>
            <button
              type="button"
              onClick={() => { setShowJumper(!showJumper); setJumperYear(visibleMonth.year); }}
              className="drp-jumper-toggle"
            >
              {MONTHS_SHORT[visibleMonth.month]} {visibleMonth.year}
              <svg className={`drp-chevron ${showJumper ? 'open' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" width="12" height="12">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            {onClose && (
              <button type="button" onClick={onClose} className="drp-close-btn">
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="16" height="16">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>
        </div>
        <div className="drp-day-labels">
          {DAYS.map(d => <div key={d}>{d}</div>)}
        </div>
      </div>

      {/* Jumper */}
      {showJumper && (
        <div className="drp-jumper">
          <div className="drp-jumper-year">
            <button type="button" onClick={() => setJumperYear(y => y - 1)} className="drp-jumper-arrow">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="14" height="14">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <span className="drp-jumper-year-label">{jumperYear}</span>
            <button type="button" onClick={() => setJumperYear(y => y + 1)} className="drp-jumper-arrow">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="14" height="14">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
          <div className="drp-jumper-months">
            {MONTHS_SHORT.map((m, i) => {
              const isCurrent = jumperYear === visibleMonth.year && i === visibleMonth.month;
              const isThisMonth = jumperYear === today.getFullYear() && i === today.getMonth();
              return (
                <button
                  key={m}
                  type="button"
                  onClick={() => scrollToMonth(jumperYear, i)}
                  className={`drp-jumper-month ${isCurrent ? 'current' : ''} ${isThisMonth ? 'this-month' : ''}`}
                >
                  {m}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Scrollable months */}
      <div ref={scrollRef} className="drp-months-scroll">
        {months.map(({ year, month: m }) => {
          const key = monthKey(year, m);
          return (
            <div
              key={key}
              data-month={key}
              ref={(el) => { if (el) monthRefs.current.set(key, el); }}
              className="drp-month-section"
            >
              <div className="drp-month-label">{MONTHS[m]} {year}</div>
              <MonthGrid
                year={year}
                month={m}
                today={today}
                rangeStart={rangeStart}
                rangeEnd={rangeEnd}
                hovered={hovered}
                onSelect={onSelect}
                onHover={onHover}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ── Calendar Panel ──────────────────────────────────────────────────────────

interface CalendarPanelProps {
  children: React.ReactNode;
  open: boolean;
  onClose: () => void;
  containerRef: React.RefObject<HTMLDivElement | null>;
}

function CalendarPanel({ children, open, onClose }: CalendarPanelProps) {
  if (!open) return null;
  return (
    <>
      {/* Mobile bottom sheet */}
      <div className="drp-mobile-overlay">
        <div className="drp-backdrop" onClick={onClose} />
        <div className="drp-sheet">
          <div className="drp-sheet-handle" />
          {children}
        </div>
      </div>
      {/* Desktop dropdown */}
      <div className="drp-dropdown">
        {children}
      </div>
    </>
  );
}

// ── DateRangePicker ─────────────────────────────────────────────────────────

interface DateRangePickerProps {
  startValue: string;
  endValue: string;
  onStartChange: (value: string) => void;
  onEndChange: (value: string) => void;
  onApply?: () => void;
}

export default function DateRangePicker({
  startValue,
  endValue,
  onStartChange,
  onEndChange,
  onApply,
}: DateRangePickerProps) {
  const [open, setOpen] = useState(false);
  const [picking, setPicking] = useState<'start' | 'end'>('start');
  const [hovered, setHovered] = useState<Date | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const start = parseISO(startValue);
  const end = parseISO(endValue);

  useEffect(() => {
    if (!open) return;
    function handle(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handle);
    return () => document.removeEventListener('mousedown', handle);
  }, [open]);

  const handleSelect = useCallback((d: Date) => {
    const iso = toISO(d);
    if (picking === 'start') {
      onStartChange(iso);
      if (end && d.getTime() > end.getTime()) {
        onEndChange('');
      }
      setPicking('end');
    } else {
      if (start && d.getTime() < start.getTime()) {
        onStartChange(iso);
        onEndChange(startValue);
      } else {
        onEndChange(iso);
      }
      setOpen(false);
      setPicking('start');
      setTimeout(() => onApply?.(), 0);
    }
  }, [picking, start, end, startValue, onStartChange, onEndChange, onApply]);

  function openPicker(which: 'start' | 'end') {
    setPicking(which);
    setOpen(true);
  }

  function clearAll(e: React.MouseEvent) {
    e.stopPropagation();
    onStartChange('');
    onEndChange('');
    setOpen(false);
  }

  const hasValue = startValue || endValue;

  const rangeTabs = (
    <div className="drp-tabs">
      <div className="drp-tabs-inner">
        <button
          type="button"
          onClick={() => setPicking('start')}
          className={`drp-tab ${picking === 'start' ? 'active' : ''}`}
        >
          {startValue ? formatDisplay(startValue) : 'Start Date'}
        </button>
        <button
          type="button"
          onClick={() => setPicking('end')}
          className={`drp-tab ${picking === 'end' ? 'active' : ''}`}
        >
          {endValue ? formatDisplay(endValue) : 'End Date'}
        </button>
      </div>
    </div>
  );

  return (
    <div className="drp-container" ref={containerRef}>
      <div className={`drp-trigger ${open ? 'open' : ''}`}>
        <button type="button" onClick={() => openPicker('start')} className={`drp-trigger-btn ${picking === 'start' && open ? 'active' : ''}`}>
          <svg className="drp-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" width="16" height="16">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          <span className={startValue ? 'has-value' : ''}>{startValue ? formatDisplay(startValue) : 'Start'}</span>
        </button>

        <svg className="drp-arrow-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" width="16" height="16">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
        </svg>

        <button type="button" onClick={() => openPicker('end')} className={`drp-trigger-btn ${picking === 'end' && open ? 'active' : ''}`}>
          <span className={endValue ? 'has-value' : ''}>{endValue ? formatDisplay(endValue) : 'End'}</span>
        </button>

        {hasValue && (
          <button type="button" onClick={clearAll} className="drp-clear">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="14" height="14">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>

      <CalendarPanel open={open} onClose={() => setOpen(false)} containerRef={containerRef}>
        <div className="drp-panel-inner">
          {rangeTabs}
          <div className="drp-panel-scroll">
            <ScrollCalendar
              rangeStart={start}
              rangeEnd={end}
              hovered={hovered}
              onSelect={handleSelect}
              onHover={setHovered}
              onClose={() => setOpen(false)}
            />
          </div>
        </div>
      </CalendarPanel>
    </div>
  );
}
