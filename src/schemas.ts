import * as yup from "yup";

import { DESCRIPTION_MAX_LENGTH, TITLE_MAX_LENGTH } from "@/constants";

export const taskSchema = yup.object({
  title: yup
    .string()
    .trim()
    .required("Title is required")
    .max(TITLE_MAX_LENGTH, `Maximum ${TITLE_MAX_LENGTH} characters`),
  description: yup
    .string()
    .trim()
    .max(
      DESCRIPTION_MAX_LENGTH,
      `Maximum ${DESCRIPTION_MAX_LENGTH} characters`,
    ),
  deadline: yup.string(),
});

export type TaskFormValues = yup.InferType<typeof taskSchema>;
