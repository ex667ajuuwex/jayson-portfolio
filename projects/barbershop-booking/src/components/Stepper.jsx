const steps = ["Service", "Date & time", "Your details"];

export default function Stepper({ step, onJump }) {
  return (
    <ol className="stepper">
      {steps.map((label, i) => (
        <li key={label} className={i === step ? "is-current" : i < step ? "is-done" : ""}>
          <button type="button" onClick={() => onJump(i)} disabled={i >= step}>
            <span className="dot">{i < step ? "✓" : i + 1}</span>
            {label}
          </button>
        </li>
      ))}
    </ol>
  );
}
