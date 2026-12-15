import React, { useEffect, useMemo, useRef, useState } from 'react';
import subjectMap from '../utils/subjectMap';

function levenshtein(a, b) {
  if (a.length === 0) return b.length;
  if (b.length === 0) return a.length;
  const matrix = [];
  for (let i = 0; i <= b.length; i++) matrix[i] = [i];
  for (let j = 0; j <= a.length; j++) matrix[0][j] = j;
  for (let i = 1; i <= b.length; i++) {
    for (let j = 1; j <= a.length; j++) {
      if (b.charAt(i - 1) === a.charAt(j - 1)) {
        matrix[i][j] = matrix[i - 1][j - 1];
      } else {
        matrix[i][j] = Math.min(
          matrix[i - 1][j - 1] + 1,
          matrix[i][j - 1] + 1,
          matrix[i - 1][j] + 1
        );
      }
    }
  }
  return matrix[b.length][a.length];
}

const SUBJECT_ENTRIES = Object.entries(subjectMap)
  .map(([code, name]) => ({ code, name }))
  .sort((a, b) => a.code.localeCompare(b.code));

function fuzzyFilterSubjects(input) {
  if (!input) return [];
  const q = input.toLowerCase().trim();
  if (q.length === 0) return [];

  const directMatches = SUBJECT_ENTRIES.filter(({ code, name }) =>
    code.toLowerCase().includes(q) || name.toLowerCase().includes(q)
  );
  if (directMatches.length > 0) {
    return directMatches.slice(0, 10);
  }

  return SUBJECT_ENTRIES.filter(({ code, name }) => {
    const codeLower = code.toLowerCase();
    const nameLower = name.toLowerCase();
    if (Math.abs(codeLower.length - q.length) <= 1 && levenshtein(codeLower, q) <= 1) return true;
    const namePrefix = nameLower.slice(0, Math.min(nameLower.length, q.length + 1));
    return levenshtein(namePrefix, q) <= 1;
  }).slice(0, 10);
}

function formatSubjectLabel(code) {
  if (!code) return '';
  return subjectMap[code] ? `${code} — ${subjectMap[code]}` : code;
}

export default function SubjectAutocomplete({
  value,
  onSelect,
  onClear,
  placeholder = 'Filter by subject...',
  containerStyle,
  inputStyle,
  dropdownMinWidth,
}) {
  const [input, setInput] = useState(() => formatSubjectLabel(value));
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    setInput(formatSubjectLabel(value));
  }, [value]);

  useEffect(() => {
    const handler = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const suggestions = useMemo(() => fuzzyFilterSubjects(input), [input]);

  const handleSelect = (code) => {
    setInput(formatSubjectLabel(code));
    setOpen(false);
    onSelect(code);
  };

  const handleClear = () => {
    setInput('');
    setOpen(false);
    onClear();
  };

  return (
    <div ref={containerRef} style={{ position: 'relative', ...containerStyle }}>
      <div style={{ position: 'relative' }}>
        <input
          type="text"
          aria-label="Filter by subject"
          placeholder={placeholder}
          value={input}
          onChange={e => {
            setInput(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          style={{ ...inputStyle, paddingRight: value ? '2rem' : (inputStyle?.paddingRight || '1em') }}
        />
        {value && (
          <button
            type="button"
            onClick={handleClear}
            aria-label="Clear subject filter"
            style={{
              position: 'absolute', right: '8px', top: '50%', transform: 'translateY(-50%)',
              background: 'none', border: 'none', cursor: 'pointer', fontSize: '14px',
              color: 'var(--text-secondary)', lineHeight: 1, padding: '0'
            }}
            title="Clear subject filter"
          >✕</button>
        )}
      </div>
      {open && suggestions.length > 0 && (
        <div style={{
          position: 'absolute', top: '100%', left: 0, right: 0, zIndex: 100,
          background: 'var(--bg-card)', border: '1px solid var(--border-color)',
          borderTop: 'none', borderRadius: '0 0 4px 4px',
          maxHeight: '220px', overflowY: 'auto',
          boxShadow: '0 4px 12px rgba(0,0,0,0.12)',
          ...(dropdownMinWidth ? { minWidth: dropdownMinWidth } : {})
        }}>
          {suggestions.map(({ code, name }) => (
            <div
              key={code}
              onMouseDown={() => handleSelect(code)}
              style={{
                padding: '0.5em 1em', cursor: 'pointer', fontSize: '13px',
                color: 'var(--text-primary)', display: 'flex', gap: '0.5em', alignItems: 'baseline'
              }}
              onMouseOver={e => { e.currentTarget.style.backgroundColor = 'var(--bg-secondary)'; }}
              onMouseOut={e => { e.currentTarget.style.backgroundColor = ''; }}
            >
              <span style={{ fontWeight: 700, color: '#e94b26', minWidth: '45px' }}>{code}</span>
              <span style={{ color: 'var(--text-secondary)' }}>{name}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
