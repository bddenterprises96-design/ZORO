import type { InputHTMLAttributes } from "react";

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
};

export default function Input({ label, id, ...props }: InputProps) {
  const inputId = id ?? props.name;

  return (
    <label className="grid gap-2 text-sm font-medium" htmlFor={inputId}>
      {label}
      <input
        id={inputId}
        className="rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-orange-600 focus:ring-2 focus:ring-orange-100"
        {...props}
      />
    </label>
  );
}
