interface TabCountBadgeProps {
  count: number;
}

export const TabCountBadge = ({ count }: TabCountBadgeProps) => (
  <span className="inline-flex size-5 items-center justify-center rounded-full bg-transparent text-xs text-primary group-data-active:bg-primary group-data-active:text-white">
    {count}
  </span>
);
