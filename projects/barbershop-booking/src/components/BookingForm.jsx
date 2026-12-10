function Field({ label, error, optional, children }) {
  return (
    <label className={`field ${error ? "has-error" : ""}`}>
      <span className="field-label">
        {label} {optional && <em>(optional)</em>}
      </span>
      {children}
      {error && <span className="field-error">{error}</span>}
    </label>
  );
}

export default function BookingForm({ form, errors, staff, onChange, onBack, onSubmit }) {
  const bind = (field) => ({
    value: form[field],
    onChange: (e) => onChange(field, e.target.value),
  });

  return (
    <form onSubmit={onSubmit} noValidate>
      <h2 className="panel-title">Your details</h2>
      <div className="form-grid">
        <Field label="Full name" error={errors.name}>
          <input autoComplete="name" placeholder="Alex Johnson" {...bind("name")} />
        </Field>
        <Field label="Phone number" error={errors.phone}>
          <input type="tel" autoComplete="tel" inputMode="tel" placeholder="(555) 123-4567" {...bind("phone")} />
        </Field>
        <Field label="Email" optional error={errors.email}>
          <input type="email" autoComplete="email" placeholder="you@email.com" {...bind("email")} />
        </Field>
        <Field label="Preferred staff">
          <select {...bind("staff")}>
            {staff.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Notes" optional>
          <textarea rows={3} placeholder="Anything we should know?" {...bind("notes")} />
        </Field>
      </div>
      <div className="actions">
        <button type="button" className="btn ghost" onClick={onBack}>
          Back
        </button>
        <button type="submit" className="btn">
          Confirm booking
        </button>
      </div>
    </form>
  );
}
