export type InputFieldError = {
  message: string;
  params?: Record<string, unknown>;
} | null;

export type RadioOption = {
  value: string | number | boolean;
  label: string;
  disabled?: boolean;
};
