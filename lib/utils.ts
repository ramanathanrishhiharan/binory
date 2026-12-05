import { twMerge } from 'tailwind-merge'

/** Join class names and resolve Tailwind conflicts (the last class wins). */
export function cn(...classes: Array<string | false | null | undefined>) {
  return twMerge(classes.filter(Boolean).join(' '))
}
