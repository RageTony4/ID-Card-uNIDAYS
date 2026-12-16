import React, { useRef, useState } from 'react';
import { Search, X } from 'lucide-react';
import type { IdCardTemplate } from '../types';

// Preserve the original grid order, labels, and template colours on light backgrounds.
const templates = {
  utas: ['UTAS', 'border-[#B91C1C] bg-[#B91C1C]/15 text-[#B91C1C] shadow-md font-black ring-2 ring-[#B91C1C]/30'],
  brunel: ['Brunel', 'border-[#0B1F3A] bg-[#0B1F3A]/15 text-[#0B1F3A] shadow-md font-black ring-2 ring-[#0B1F3A]/30'],
  curtin: ['Curtin', 'border-[#CA9A1C] bg-[#CA9A1C]/15 text-[#8A6508] shadow-md font-black ring-2 ring-[#CA9A1C]/30'],
  durham: ['Durham', 'border-[#68246D] bg-[#68246D]/15 text-[#68246D] shadow-md font-black ring-2 ring-[#68246D]/30'],
  seton: ['Seton HS', 'border-[#C53030] bg-[#C53030]/15 text-[#C53030] shadow-md font-black ring-2 ring-[#C53030]/30'],
  harvard: ['Harvard', 'border-[#9E1B32] bg-[#9E1B32]/15 text-[#9E1B32] shadow-md font-black ring-2 ring-[#9E1B32]/30'],
  byu: ['BYU', 'border-[#181C24] bg-[#181C24]/20 text-[#181C24] shadow-md font-black ring-2 ring-[#B68D40]/40'],
  usu: ['USU Card', 'border-[#0A1E46] bg-[#6EA1D4]/20 text-[#0A1E46] shadow-md font-black ring-2 ring-[#6EA1D4]/40'],
  hws: ['Hobart & WS', 'border-[#1E296B] bg-[#1E296B]/15 text-[#1E296B] shadow-md font-black ring-2 ring-[#1E296B]/30'],
  hcu: ['HCU', 'border-[#102182] bg-[#102182]/20 text-[#102182] shadow-md font-black ring-2 ring-[#102182]/40'],
  nsu: ['Newport St', 'border-[#25134D] bg-[#25134D]/20 text-[#25134D] shadow-md font-black ring-2 ring-[#25134D]/40'],
  glasgow: ['Glasgow', 'border-[#163268] bg-[#163268]/20 text-[#163268] shadow-md font-black ring-2 ring-[#163268]/40'],
  williampenn: ['Wm Penn HS', 'border-[#D1322A] bg-[#D1322A]/20 text-[#D1322A] shadow-md font-black ring-2 ring-[#D1322A]/40'],
  stanford: ['Stanford', 'border-[#8C1515] bg-[#8C1515]/20 text-[#8C1515] shadow-md font-black ring-2 ring-[#8C1515]/40'],
  g1: ['G1', 'border-[#D9B04C] bg-[#061E3E]/15 text-[#061E3E] shadow-md font-black ring-2 ring-[#D9B04C]/40'],
  g2: ['G2', 'border-[#0E3A2A] bg-[#0E3A2A]/15 text-[#0E3A2A] shadow-md font-black ring-2 ring-[#0E3A2A]/40'],
  g3: ['G3', 'border-[#00D4FF] bg-[#03122B]/15 text-[#0284C7] shadow-md font-black ring-2 ring-[#00D4FF]/40'],
  g4: ['G4', 'border-[#F97316] bg-[#041A33]/15 text-[#0F766E] shadow-md font-black ring-2 ring-[#F97316]/40'],
  m1: ['M1', 'border-[#A6192E] bg-[#A6192E]/15 text-[#A6192E] shadow-md font-black ring-2 ring-[#A6192E]/40'],
  m2: ['M2', 'border-[#56B847] bg-[#78D460]/20 text-[#2E7D32] shadow-md font-black ring-2 ring-[#78D460]/40'],
  m3: ['M3', 'border-[#B91C1C] bg-[#1C2024]/15 text-[#1C2024] shadow-md font-black ring-2 ring-[#B91C1C]/40'],
  m4: ['M4', 'border-[#0077B5] bg-[#0077B5]/15 text-[#215732] shadow-md font-black ring-2 ring-[#0077B5]/40'],
  m5: ['M5', 'border-[#D9531E] bg-[#002D62]/15 text-[#002D62] shadow-md font-black ring-2 ring-[#EAA000]/40'],
  m6: ['M6', 'border-[#B45309] bg-[#B45309]/15 text-[#92400E] shadow-md font-black ring-2 ring-[#B45309]/40'],
  m7: ['M7', 'border-[#7E3538] bg-[#7E3538]/15 text-[#7E3538] shadow-md font-black ring-2 ring-[#7E3538]/40'],
  nthu: ['NTHU', 'border-[#6A2B8F] bg-[#6A2B8F]/15 text-[#6A2B8F] shadow-md font-black ring-2 ring-[#6A2B8F]/40'],
  ntu: ['NTU', 'border-[#1D294D] bg-[#C22737]/15 text-[#1D294D] shadow-md font-black ring-2 ring-[#C22737]/40'],
  nccu: ['NCCU', 'border-[#74B536] bg-[#74B536]/15 text-[#254B14] shadow-md font-black ring-2 ring-[#74B536]/40'],
  nus: ['NUS', 'border-[#C94A0F] bg-[#C94A0F]/15 text-[#C94A0F] shadow-md font-black ring-2 ring-[#C94A0F]/40'],
  eastbridge: ['Eastbridge', 'border-[#242831] bg-[#242831]/20 text-[#1E2229] shadow-md font-black ring-2 ring-[#242831]/40'],
  ind1: ['IND1', 'border-[#365B8C] bg-[#365B8C]/15 text-[#193B68] shadow-md font-black ring-2 ring-[#365B8C]/40'],
  ind2: ['IND2', 'border-[#1F1C26] bg-[#1F1C26]/15 text-[#1F1C26] shadow-md font-black ring-2 ring-[#1F1C26]/40'],
  tem1: ['Tem1', 'border-[#E44436] bg-[#E44436]/15 text-[#D93829] shadow-md font-black ring-2 ring-[#E44436]/40'],
  tem2: ['Tem2', 'border-[#8C1D35] bg-[#8C1D35]/15 text-[#8C1D35] shadow-md font-black ring-2 ring-[#8C1D35]/40'],
  tem3: ['Tem3', 'border-[#114232] bg-[#114232]/15 text-[#114232] shadow-md font-black ring-2 ring-[#114232]/40'],
  tem4: ['Tem4', 'border-[#243B4E] bg-[#243B4E]/15 text-[#1E3346] shadow-md font-black ring-2 ring-[#243B4E]/40'],
  tem5: ['Tem5', 'border-[#4E2A84] bg-[#4E2A84]/15 text-[#4E2A84] shadow-md font-black ring-2 ring-[#4E2A84]/40'],
  tem6: ['Tem6', 'border-[#7E9CC5] bg-[#8FAAD0]/20 text-[#16325B] shadow-md font-black ring-2 ring-[#8FAAD0]/40'],
  tem7: ['Tem7', 'border-[#D81E3B] bg-[#162647]/10 text-[#162647] shadow-md font-black ring-2 ring-[#D81E3B]/35'],
  tem8: ['Tem8', 'border-[#C81E2B] bg-[#111827]/12 text-[#111827] shadow-md font-black ring-2 ring-[#C81E2B]/40'],
  sainik: ['Sainik', 'border-[#1B345D] bg-[#1B345D]/15 text-[#1B345D] shadow-md font-black ring-2 ring-[#1B345D]/30'],
  uoflife: ['U of Life', 'border-[#8B1E2D] bg-[#8B1E2D]/15 text-[#8B1E2D] shadow-md font-black ring-2 ring-[#8B1E2D]/30'],
  international: ['Intl Univ', 'border-[#0284C7] bg-[#0284C7]/15 text-[#0284C7] shadow-md font-black ring-2 ring-[#0284C7]/30'],
  t3: ['T3', 'border-[#0284C7] bg-[#0284C7]/15 text-[#0284C7] shadow-md font-black ring-2 ring-[#0284C7]/30'],
  t2: ['T2', 'border-[#142144] bg-[#142144]/15 text-[#142144] shadow-md font-black ring-2 ring-[#142144]/30'],
  t1: ['T1', 'border-[#BF5700] bg-[#BF5700]/15 text-[#BF5700] shadow-md font-black ring-2 ring-[#BF5700]/30'],
  d2: ['D2', 'border-[#24304A] bg-[#24304A]/15 text-[#24304A] shadow-md font-black ring-2 ring-[#24304A]/30'],
  d1: ['D1', 'border-[#0B2545] bg-[#0B2545]/10 text-[#0B2545] shadow-md font-black ring-2 ring-[#0B2545]/30'],
  westdale: ['Westdale', 'border-[#7b0d1e] bg-[#7b0d1e]/15 text-[#7b0d1e] shadow-md font-black ring-2 ring-[#7b0d1e]/30'],
  shepherd: ['Shepherd', 'border-[#2B5842] bg-[#F8F6ED] text-[#2B5842] shadow-md'],
  elegant: ['Elegant', 'border-purple-600 bg-purple-50 text-purple-700 shadow-md'],
  modern: ['Modern', 'border-blue-600 bg-blue-50 text-blue-700 shadow-md'],
  official: ['Official', 'border-gray-800 bg-gray-100 text-gray-900 shadow-md'],
  classic: ['Classic', 'border-orange-600 bg-orange-50 text-orange-700 shadow-md'],
  northfield: ['Northfield', 'border-[#002B49] bg-[#E2EAF4] text-[#002B49] shadow-md'],
} satisfies Record<IdCardTemplate, [label: string, selectedStyle: string]>;

const ids = Object.keys(templates) as IdCardTemplate[];
const normalize = (value: string) => value.toLowerCase().replace(/[\s&.-]+/g, '');

interface TemplatePickerProps {
  template: IdCardTemplate;
  isDark: boolean;
  onTemplateChange: (template: IdCardTemplate) => void;
}

export function TemplatePicker({ template, isDark, onTemplateChange }: TemplatePickerProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const search = normalize(query);
  const matches = ids.filter(id => normalize(id).includes(search) || normalize(templates[id][0]).includes(search));

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <label htmlFor="template-filter" className={`text-xs sm:text-sm font-bold uppercase tracking-wide ${isDark ? 'text-zinc-400' : 'text-gray-700'}`}>
          Design Template
        </label>
        <div className="relative flex-1 min-w-[132px] max-w-[190px]">
          <Search aria-hidden="true" className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-zinc-400 pointer-events-none" />
          <input
            ref={inputRef}
            id="template-filter"
            type="search"
            placeholder="Find template"
            aria-label="Search templates"
            autoComplete="off"
            value={query}
            onChange={event => setQuery(event.target.value)}
            onKeyDown={event => {
              if (event.nativeEvent.isComposing) return;
              if (event.key === 'Escape') setQuery('');
              if (event.key === 'Enter' && search) {
                const exact = matches.find(id => normalize(id) === search || normalize(templates[id][0]) === search);
                if (exact || matches.length === 1) onTemplateChange(exact ?? matches[0]);
              }
            }}
            className={`w-full text-xs pl-8 pr-7 h-8 rounded-lg border focus:outline-none focus:ring-2 focus:ring-purple-500 [&::-webkit-search-cancel-button]:hidden ${isDark
              ? 'bg-zinc-950/50 border-zinc-700 placeholder:text-zinc-400 text-zinc-100'
              : 'bg-gray-50 border-gray-300 placeholder:text-gray-500 text-gray-900'}`}
          />
          {query && (
            <button
              type="button"
              aria-label="Clear template search"
              onClick={() => {
                setQuery('');
                inputRef.current?.focus();
              }}
              className="absolute top-0 right-0 h-8 w-8 grid place-items-center text-zinc-400 hover:text-purple-500"
            >
              <X aria-hidden="true" size={15} />
            </button>
          )}
        </div>
      </div>
      <div className="grid gap-1.5" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(74px, 1fr))' }} role="group" aria-label="Design templates">
        {matches.map(id => {
          const [label, selectedStyle] = templates[id];
          return (
            <button
              key={id}
              type="button"
              aria-pressed={template === id}
              onClick={() => onTemplateChange(id)}
              className={`min-w-0 min-h-[38px] px-1 py-1 rounded-lg border-2 text-[11px] leading-tight font-semibold transition-colors focus-visible:outline-purple-500 ${
                template === id
                  ? isDark ? 'bg-purple-500/15 border-purple-500 text-purple-100' : selectedStyle
                  : isDark ? 'border-zinc-800 text-zinc-300 hover:bg-zinc-800 hover:border-zinc-600' : 'border-gray-200 text-gray-600 hover:border-gray-400'
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>
      {query && (
        <p role="status" className={matches.length ? 'sr-only' : 'text-sm py-2'}>
          {matches.length ? `${matches.length} matching templates` : 'No templates found. Try a different name or code.'}
        </p>
      )}
    </div>
  );
}
