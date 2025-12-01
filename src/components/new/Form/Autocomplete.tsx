import ExpandMoreRoundedIcon from "@mui/icons-material/ExpandMoreRounded";
import {
  Box,
  FormControl,
  FormHelperText,
  InputLabel,
  Autocomplete as MUIAutocomplete,
  type AutocompleteProps as MUIAutocompleteProps,
} from "@mui/material";
import { useTranslation } from "react-i18next";
import TextField from "./TextField";
import type { InputFieldError } from "./types";

export type AutocompleteOption = { value: string; label: string };

export interface AutocompleteProps
  extends Omit<
    MUIAutocompleteProps<AutocompleteOption, false, false, false>,
    "renderInput" | "options"
  > {
  name: string;
  label?: React.ReactNode;
  options: AutocompleteOption[];
  error?: InputFieldError;
  isRequired?: boolean;
  placeholder?: string;
}

export default function Autocomplete({
  error,
  name,
  label,
  options,
  placeholder,
  isRequired,
  ...props
}: AutocompleteProps) {
  const invalid = Boolean(error);
  const { t } = useTranslation();

  return (
    <Box sx={{ mb: 1 }}>
      {label && (
        <InputLabel
          htmlFor={name}
          error={invalid}
          sx={{
            mb: 1,
            color: "#000",
            fontWeight: 500,
            textWrap: "wrap",
            fontSize: 16,
          }}
        >
          {label}
          {isRequired && (
            <span style={{ color: "red", fontSize: "1rem" }}> * </span>
          )}
        </InputLabel>
      )}
      <FormControl
        sx={{ backgroundColor: "white", m: 0 }}
        fullWidth
        margin="normal"
      >
        <MUIAutocomplete
          fullWidth
          size="small"
          options={options}
          getOptionLabel={(option) => {
            return option.label || "";
          }}
          isOptionEqualToValue={(option, value) => option.value === value.value}
          popupIcon={<ExpandMoreRoundedIcon />}
          renderInput={(params) => (
            <TextField
              {...params}
              name={name}
              label={null}
              placeholder={placeholder}
            />
          )}
          {...props}
        />
        {error?.message ? (
          <FormHelperText error>{t(error.message)}</FormHelperText>
        ) : null}
      </FormControl>
    </Box>
  );
}
