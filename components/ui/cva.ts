type ClassValue = string | undefined | null | false;
export function cn(...classes: ClassValue[]) {
  return classes.filter(Boolean).join(" ");
}
export function cva(base: string, options: any) {
  return (input?: { [k: string]: any; className?: string }) => {
    const { variants = {}, defaultVariants = {} } = options;
    const classes = [base];
    const provided = input || {};
    for (const key of Object.keys(variants)) {
      const value = provided[key] ?? defaultVariants[key];
      const variantClass = variants[key][value];
      if (variantClass) classes.push(variantClass);
    }
    if (provided.className) classes.push(provided.className);
    return classes.join(" ");
  };
}
export type VariantProps<T> = any;
