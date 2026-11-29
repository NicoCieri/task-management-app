export const formatDeadline = (deadline: string | Date) =>
  new Date(deadline).toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });

export const isOverdue = (deadline: string | Date) =>
  new Date(deadline).getTime() < Date.now();
