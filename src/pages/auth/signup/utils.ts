import type { AutocompleteOption } from "@/components/new/Form/Autocomplete";

export const keyStageOptions: AutocompleteOption[] = [
  { value: "key_stage_1", label: "Key Stage 1 (Ages 5-7)" },
  { value: "key_stage_2", label: "Key Stage 2 (Ages 7-11)" },
  { value: "key_stage_3", label: "Key Stage 3 (Ages 11-14)" },
  { value: "key_stage_4", label: "Key Stage 4 (GCSE, Ages 14-16)" },
  { value: "a_levels", label: "A-Levels (Ages 16-18)" },
  { value: "college", label: "College/University" },
  { value: "adult", label: "Adult Learner" },
];
