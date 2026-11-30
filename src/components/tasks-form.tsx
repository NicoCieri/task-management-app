"use client";

import { yupResolver } from "@hookform/resolvers/yup";
import { useForm, useWatch } from "react-hook-form";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { DESCRIPTION_MAX_LENGTH } from "@/constants";
import { Task } from "@/types";
import { taskSchema, TaskFormValues } from "@/schemas";
import { createId } from "@/utils/id";

interface TasksFormProps {
  onSubmit: (task: Task) => void;
  editingTask: Task | null;
}

export const TasksForm = ({ onSubmit, editingTask }: TasksFormProps) => {
  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors, isSubmitting },
  } = useForm<TaskFormValues>({
    resolver: yupResolver(taskSchema),
    defaultValues: editingTask
      ? {
          title: editingTask.title,
          description: editingTask.description || "",
          deadline: editingTask.deadline || "",
        }
      : { title: "", description: "", deadline: "" },
  });

  const description = useWatch({ control, name: "description" });
  const descriptionLength = description?.length ?? 0;

  const submit = (values: TaskFormValues) => {
    onSubmit({
      id: editingTask?.id || createId(),
      title: values.title,
      description: values.description || undefined,
      deadline: values.deadline || undefined,
      completed: editingTask?.completed || false,
    });
    reset();
  };

  return (
    <form onSubmit={handleSubmit(submit)} noValidate>
      <FieldGroup>
        <Field data-invalid={!!errors.title}>
          <FieldLabel htmlFor="title">Title</FieldLabel>
          <Input
            id="title"
            aria-invalid={!!errors.title}
            {...register("title")}
          />
          <FieldError errors={[errors.title]} />
        </Field>

        <Field data-invalid={!!errors.description}>
          <FieldLabel htmlFor="description">Description</FieldLabel>
          <Textarea
            id="description"
            aria-invalid={!!errors.description}
            maxLength={DESCRIPTION_MAX_LENGTH}
            {...register("description")}
          />
          <p className="text-right text-xs text-muted-foreground">
            {descriptionLength}/{DESCRIPTION_MAX_LENGTH}
          </p>
          <FieldError errors={[errors.description]} />
        </Field>

        <Field data-invalid={!!errors.deadline}>
          <FieldLabel htmlFor="deadline">Deadline</FieldLabel>
          <Input
            id="deadline"
            type="datetime-local"
            className="appearance-none [&::-webkit-date-and-time-value]:text-left"
            aria-invalid={!!errors.deadline}
            {...register("deadline")}
          />
          <FieldError errors={[errors.deadline]} />
        </Field>

        <Button type="submit" size="lg" disabled={isSubmitting}>
          {editingTask ? "Update task" : "Create task"}
        </Button>
      </FieldGroup>
    </form>
  );
};
