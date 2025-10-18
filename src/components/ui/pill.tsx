type PillProps = {
  label: string;
};

export const Pill = ({ label }: PillProps) => (
  <span className="rounded-full border border-slate-800 px-4 py-2 text-sm text-slate-400">
    {label}
  </span>
);
