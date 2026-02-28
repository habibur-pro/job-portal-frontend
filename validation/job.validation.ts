import { JobType } from "@/type";
import { z } from "zod";
export const categories = [
  "Design",
  "Sales",
  "Marketing",
  "Engineering",
  "Business",
  "Human Resource",
  "Finance",
];

export const jobTypeOptions = Object.keys(JobType).map((key) => ({
  label: key.replace(/_/g, " "), // Replace underscores with spaces for better display
  value: JobType[key as keyof typeof JobType], // Use the enum value
}));

export const jobFormSchema = z.object({
  title: z.string().min(3, "Job title must be at least 3 characters"),
  company: z.string().min(2, "Company name must be at least 2 characters"),
  category: z.string().min(1, "Please select a category"),
  location: z.string().min(2, "Location must be at least 2 characters"),
  salary: z.string().min(3, "Salary range is required"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  type: z.nativeEnum(JobType, {
    errorMap: () => ({ message: "Please select a job type" }),
  }),
  requirements: z
    .array(
      z.object({
        value: z.string().min(1, "Requirement cannot be empty"),
      }),
    )
    .min(1, "Please add at least one requirement"),
});

export const jobTypePairs: Record<string, JobType> = {
  FullTime: JobType.FULL_TIME,
  PartTime: JobType.PART_TIME,
  Contract: JobType.CONTRACT,
  Internship: JobType.INTERN,
};

export type JobFormValues = z.infer<typeof jobFormSchema>;
