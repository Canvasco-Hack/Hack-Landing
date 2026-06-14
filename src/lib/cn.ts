import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** Compose + dedupe Tailwind class lists. */
export const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));
