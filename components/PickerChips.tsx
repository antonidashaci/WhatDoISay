interface ChipOption {
  id: string;
  emoji: string;
  label: string;
  color?: string;
}

interface Props {
  label: string;
  options: ChipOption[];
  value: string | null;
  onChange: (id: string) => void;
}

export function PickerChips({ label, options, value, onChange }: Props) {
  return (
    <div>
      <div className="section-label">{label}</div>
      <div className="chip-group">
        {options.map((opt) => {
          const active = value === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => onChange(opt.id)}
              className={`chip ${active ? (opt.color ? "active-custom" : "active") : ""}`}
              style={
                active && opt.color
                  ? { backgroundColor: opt.color, borderColor: "transparent" }
                  : undefined
              }
            >
              <span className="chip-emoji">{opt.emoji}</span>
              {opt.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
