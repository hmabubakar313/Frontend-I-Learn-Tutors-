import { Grid } from "@mui/material";
import { useForm } from "react-hook-form";
import Autocomplete from "@/components/new/Form/Autocomplete";
import ControlledTextField from "@/components/new/Form/ControlledTextField";
import DatePicker from "@/components/new/Form/DatePicker";

export default function StudentProfile() {
  const { control } = useForm();

  return (
    <Grid container mt={4} spacing={2}>
      <Grid size={{ xs: 12, md: 6 }}>
        <ControlledTextField
          label="Full Name"
          control={control}
          name="example"
          placeholder="John Doe"
          TextFieldProps={{ fullWidth: true, name: "example" }}
        />
      </Grid>
      <Grid size={{ xs: 12, md: 6 }}>
        <DatePicker name="dateOfBirth" label="Date of Birth" />
      </Grid>
      <Grid size={{ xs: 12, md: 6 }}>
        <Autocomplete
          name="asds"
          placeholder=""
          label="Keystage"
          options={[
            {
              label: "Option 1",
              value: "option1",
            },
            {
              label: "Option 2",
              value: "option2",
            },
          ]}
        />
      </Grid>
      <Grid size={{ xs: 12, md: 6 }}>
        <ControlledTextField
          label="School Name"
          control={control}
          name="example"
          placeholder="St. Mary high school"
          TextFieldProps={{ fullWidth: true, name: "example" }}
        />
      </Grid>
    </Grid>
  );
}
