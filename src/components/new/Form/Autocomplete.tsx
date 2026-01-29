import ExpandMoreRoundedIcon from "@mui/icons-material/ExpandMoreRounded";
import {
  Box,
  FormControl,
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
    <Box>
      {label && (
        <InputLabel
          htmlFor={name}
          error={invalid}
          sx={{
            mb: "10px",
            color: "#000",
            fontWeight: 500,
            textWrap: "wrap",
            fontSize: 16,
          }}
        >
          {label}
          {isRequired && (
            <span style={{ color: "#287C74", fontSize: "1rem" }}> * </span>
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
            return t(option.label) || "";
          }}
          isOptionEqualToValue={(option, value) => option.value === value.value}
          popupIcon={
            <ExpandMoreRoundedIcon
              sx={{
                color: (theme) => theme.palette.primary.main,
                width: 24,
                height: 24,
              }}
            />
          }
          renderInput={(params) => {
            return (
              <TextField
                {...params}
                name={name}
                label={null}
                placeholder={placeholder}
                error={error}
                helperText={t(error?.message || "")}
                slotProps={{
                  htmlInput: {
                    ...params.inputProps,
                    autoComplete: "new-password",
                  },
                }}
              />
            );
          }}
          sx={{
            "& .MuiInputBase-root": {
              paddingLeft: "12px !important",

              "& .MuiAutocomplete-endAdornment": {
                right: "20px",
              },
            },
          }}
          {...props}
        />
      </FormControl>
    </Box>
  );
}
