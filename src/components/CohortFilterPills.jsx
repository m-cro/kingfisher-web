import React from 'react';

export default function CohortFilterPills({
  tags,
  getTagState,
  onToggleInclude,
  onToggleExclude,
  label = 'Cohorts & Details:',
  trailing,
}) {
  if (!tags || tags.length === 0) return null;

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center' }}>
      <span style={{ fontSize: '11px', color: 'var(--text-secondary)', fontWeight: 700, textTransform: 'uppercase', marginRight: '0.25em' }}>
        {label}
      </span>
      {tags.map(tag => {
        const state = getTagState(tag.id);
        const isIncluded = state === 'include';
        const isExcluded = state === 'exclude';

        let bg = 'var(--bg-secondary)';
        let border = 'var(--border-color)';
        let textColor = 'var(--text-secondary)';
        let notBtnBg = 'var(--bg-card)';
        let notBtnBorder = '1px solid var(--border-color)';
        let notBtnColor = 'var(--text-secondary)';

        if (isIncluded) {
          bg = '#2563eb';
          border = '#2563eb';
          textColor = '#ffffff';
          notBtnBg = 'var(--bg-card)';
          notBtnBorder = '1px solid rgba(255, 255, 255, 0.4)';
          notBtnColor = '#2563eb';
        } else if (isExcluded) {
          bg = 'rgba(220, 38, 38, 0.08)';
          border = '#dc2626';
          textColor = '#dc2626';
          notBtnBg = '#dc2626';
          notBtnBorder = '1px solid #dc2626';
          notBtnColor = '#ffffff';
        }

        return (
          <span
            key={tag.id}
            style={{
              padding: '0.2em 0.7em 0.2em 0.35em',
              borderRadius: '999px',
              fontSize: '12px',
              fontWeight: '600',
              border: `1px solid ${border}`,
              backgroundColor: bg,
              color: textColor,
              userSelect: 'none',
              transition: 'all 0.15s ease',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem'
            }}
          >
            <button
              type="button"
              onClick={() => onToggleExclude(tag.id)}
              title={isExcluded ? `Remove NOT filter for ${tag.label}` : `Exclude (NOT ${tag.label})`}
              aria-label={isExcluded ? `Remove exclude filter for ${tag.label}` : `Exclude ${tag.label}`}
              aria-pressed={isExcluded}
              style={{
                width: '18px',
                height: '18px',
                borderRadius: '50%',
                border: notBtnBorder,
                backgroundColor: notBtnBg,
                color: notBtnColor,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '12px',
                fontWeight: '400',
                cursor: 'pointer',
                padding: 0,
                lineHeight: 1,
                transition: 'all 0.15s ease'
              }}
            >
              !
            </button>
            <button
              type="button"
              onClick={() => onToggleInclude(tag.id)}
              title={isExcluded ? `NOT ${tag.label} (excluded) - click label to include` : isIncluded ? `${tag.label} (included) - click label to remove` : `Click to include ${tag.label}`}
              aria-pressed={isIncluded}
              style={{
                background: 'none',
                border: 'none',
                padding: 0,
                color: 'inherit',
                font: 'inherit',
                cursor: 'pointer',
                textDecoration: isExcluded ? 'line-through' : 'none'
              }}
            >
              {isExcluded ? `NOT ${tag.label}` : tag.label}
            </button>
          </span>
        );
      })}
      {trailing}
    </div>
  );
}
