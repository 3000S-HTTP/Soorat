"use client";

type Props = {
  label: string;
  value: number;
  min: number;
  max: number;
  suffix?: string;
  disabled?: boolean;
  onChange: (value: number) => void;
};

export default function ClassicSlider({
  label,
  value,
  min,
  max,
  suffix = "",
  disabled,
  onChange,
}: Props) {
  return (
    <label className="classic-slider">
      <span className="classic-slider-label">
        {label}
        <output>
          {Math.round(value)}
          {suffix}
        </output>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        disabled={disabled}
        onInput={(e) => onChange(Number(e.currentTarget.value))}
      />
    </label>
  );
}
