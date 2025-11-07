interface ReimbursableBadgeProps {
  reimbursable: boolean;
}

export default function ReimbursableBadge({ reimbursable }: ReimbursableBadgeProps) {
  if (!reimbursable) {
    return <span className="mt-2 inline-flex rounded-full bg-slate-800 px-2 py-0.5 text-[10px] uppercase text-slate-400">Non-reimbursable</span>;
  }

  return (
    <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-success/10 px-2 py-0.5 text-[10px] uppercase text-success">
      Reimbursable
    </span>
  );
}
