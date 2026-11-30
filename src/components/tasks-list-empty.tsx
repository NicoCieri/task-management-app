import { Inbox } from "lucide-react";

interface TasksListEmptyProps {
  emptyMessage: string;
}

export const TasksListEmpty = ({ emptyMessage }: TasksListEmptyProps) => {
  return (
    <div className="bg-white flex flex-col items-center justify-center gap-2 rounded-xl border flex-1 md:flex-none p-4 min-h-72 text-center">
      <div className="flex size-12 items-center justify-center rounded-full bg-muted">
        <Inbox className="size-6 text-primary" />
      </div>
      <h3 className="text-base font-medium">{emptyMessage}</h3>
    </div>
  );
};
