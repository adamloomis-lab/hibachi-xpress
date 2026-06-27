// Shared "fluid" form controls for Hibachi Xpress, adapted from the Blooming
// Acres pattern to this site's plain-CSS, Japanese-font theme. Floating-label
// fields (animated center-out underline + red focus glow), icon topic cards,
// and the animated drawn checkmark for the personalized thank-you state.
// Styling lives in src/styles/global.css (.fluid-* classes).

export function FluidField({
  name, label, type = 'text', required, textarea, rows = 5, autoComplete, idPrefix = 'f',
}) {
  const id = `${idPrefix}-${name}`
  return (
    <div className="fluid-field">
      {textarea ? (
        <textarea id={id} name={name} rows={rows} required={required} placeholder=" " />
      ) : (
        <input id={id} name={name} type={type} required={required} autoComplete={autoComplete} placeholder=" " />
      )}
      <label htmlFor={id}>
        {label}{required && <span className="req">*</span>}
      </label>
      <span className="fluid-underline" aria-hidden="true" />
    </div>
  )
}

// Single-select icon cards. `options` = [{ value, label, Icon }].
// Renders a hidden input named `name` so the Netlify backend receives a value
// identical to a plain select.
export function IconCardSelect({ name, value, onChange, options, legend }) {
  return (
    <fieldset className="fluid-cards" aria-label={legend}>
      {legend && <legend>{legend}</legend>}
      <div className="fluid-cards-row">
        {options.map(({ value: v, label, Icon }) => {
          const active = value === v
          return (
            <button
              type="button"
              key={v}
              className={`fluid-card${active ? ' active' : ''}`}
              aria-pressed={active}
              onClick={() => onChange(v)}
            >
              <Icon size={22} strokeWidth={2} aria-hidden="true" />
              <span>{label}</span>
            </button>
          )
        })}
      </div>
      <input type="hidden" name={name} value={value} />
    </fieldset>
  )
}

// Animated drawn checkmark for the personalized thank-you state.
export function SuccessCheck() {
  return (
    <svg viewBox="0 0 52 52" className="fluid-check" aria-hidden="true">
      <circle
        cx="26" cy="26" r="24" fill="none" stroke="var(--red)" strokeWidth="3"
        strokeDasharray="151" strokeDashoffset="151"
        style={{ animation: 'fluid-draw 0.6s ease forwards' }}
      />
      <path
        d="M15 27 l7 7 l15 -16" fill="none" stroke="var(--red)" strokeWidth="4"
        strokeLinecap="round" strokeLinejoin="round"
        strokeDasharray="40" strokeDashoffset="40"
        style={{ animation: 'fluid-draw 0.4s 0.5s ease forwards' }}
      />
    </svg>
  )
}
