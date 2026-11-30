import { Button } from "@/components/ui/button";

interface TaskDeleteConfirmProps {
  onCancel: () => void;
  onDelete: () => void;
}

export const TaskDeleteConfirm = ({
  onCancel,
  onDelete,
}: TaskDeleteConfirmProps) => {
  return (
    <div className="flex flex-col gap-4">
      <p className="text-sm text-muted-foreground">
        Are you sure you want to delete this task?
      </p>
      <div className="flex gap-2 justify-end flex-col sm:flex-row pb-4 sm:pb-0">
        <Button
          size="lg"
          variant="secondary"
          onClick={onCancel}
          className="w-full sm:w-auto"
        >
          Cancel
        </Button>
        <Button
          size="lg"
          variant="destructive"
          onClick={onDelete}
          className="w-full sm:w-auto"
        >
          Delete task
        </Button>
      </div>
    </div>
  );
};
