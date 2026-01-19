import {
  Box,
  FormHelperText,
  Paper,
  Stack,
  Tab,
  ToggleButton,
  Typography,
} from "@mui/material";
import { useMemo, useState } from "react";
import { Controller, type UseFormReturn } from "react-hook-form";
import { useTranslation } from "react-i18next";
import ControlledTextField from "@/components/new/Form/ControlledTextField";
import { buildWeekWorklyDays } from "./config";
import { StyledTabs } from "./StyledTab";
import type { TutorSignupFormType } from "./schema";

type DayKey =
  | "monday"
  | "tuesday"
  | "wednesday"
  | "thursday"
  | "friday"
  | "saturday";

type FormValues = {
  availability: Record<DayKey, string[]>;
  note?: string;
};

// Helper function to convert 24h format to 12h AM/PM format
const formatTo12Hour = (time24: string): string => {
  const [hours, minutes] = time24.split(":").map(Number);
  const period = hours >= 12 ? "PM" : "AM";
  const hours12 = hours === 0 ? 12 : hours > 12 ? hours - 12 : hours;
  return `${hours12}:${minutes.toString().padStart(2, "0")} ${period}`;
};

// 1-hour slots by default: 09:00, 10:00 ... 20:00 (24h format)
const makeSlots = (startHour = 7, endHour = 23, stepMinutes = 60) => {
  const slots: string[] = [];
  for (let h = startHour; h <= endHour; h++) {
    for (let m = 0; m < 60; m += stepMinutes) {
      slots.push(
        `${h.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")}`,
      );
    }
  }

  // Add 00:00 (12 AM) if endHour is 24
  if (endHour === 23) {
    slots.push("00:00");
  }
  return slots;
};

export default function WeeklyAvailability({
  signupForm,
}: {
  signupForm: UseFormReturn<TutorSignupFormType>;
}) {
  const { t } = useTranslation();

  const defaultSlots = useMemo(() => makeSlots(7, 23, 60), []);
  const workingDays = useMemo(buildWeekWorklyDays, []);

  const [selectedDayIndex, setSelectedDayIndex] = useState(() => {
    const todayIndex = workingDays.findIndex((d) => d.isToday);
    return todayIndex >= 0 ? todayIndex : 0;
  });

  const selectedDay = workingDays[selectedDayIndex];

  const { control, watch, setValue, handleSubmit } = signupForm;

  const selectedByDay = watch("availability");

  const toggleSlot = (day: DayKey, slot: string, current: string[]) => {
    const exists = current.includes(slot);
    const next = exists
      ? current.filter((s) => s !== slot)
      : [...current, slot];
    setValue(`availability.${day}`, next, { shouldDirty: true });
    signupForm.trigger("availability");
  };

  const onSubmit = (data: FormValues) => {
    console.log("Form submit payload:", data);
    // availability: { monday: ['09:00', '16:00'], ... }
  };

  const handleTabChange = (_event: React.SyntheticEvent, newValue: number) => {
    setSelectedDayIndex(newValue);
  };

  return (
    <Paper
      elevation={1}
      sx={{
        boxShadow: "none",
        mt: 1,
      }}
    >
      <Box component="form" onSubmit={handleSubmit(onSubmit)}>
        <Stack spacing={3}>
          <Typography variant="h6" fontWeight={500} fontSize={16}>
            {t("tutor-signup:form.weekly_availability.label")}
            <span style={{ color: "#287C74", fontSize: "1rem" }}> * </span>
          </Typography>

          <Box>
            <StyledTabs
              value={selectedDayIndex}
              onChange={handleTabChange}
              variant="scrollable"
              scrollButtons="auto"
              allowScrollButtonsMobile
            >
              {workingDays.map((day, index) => (
                <Tab
                  key={day.key}
                  label={
                    <Stack spacing={0.5} alignItems="center">
                      <Typography
                        variant="body1"
                        fontWeight={500}
                        fontSize={16}
                        sx={{
                          lineHeight: 1.1,
                          textTransform: "capitalize",
                          color:
                            selectedDayIndex === index ? "#FFFFFF" : "#000000",
                        }}
                      >
                        {day.isToday ? day.label : day.label.slice(0, 3)}
                      </Typography>
                      {day.isToday && (
                        <Typography
                          variant="body1"
                          fontWeight={500}
                          fontSize={16}
                          sx={{
                            lineHeight: 1.1,
                            textTransform: "capitalize",
                            color:
                              selectedDayIndex === index
                                ? "#FFFFFF"
                                : "#000000",
                          }}
                        >
                          Today
                        </Typography>
                      )}
                    </Stack>
                  }
                  sx={(theme) => ({
                    bgcolor:
                      selectedDayIndex === index
                        ? `${theme.palette.primary.main} !important`
                        : "transparent",
                  })}
                />
              ))}
            </StyledTabs>
          </Box>

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
              flexWrap: "wrap",
            }}
          >
            {defaultSlots.map((slot) => {
              const isSelected =
                selectedByDay?.[selectedDay.key]?.includes(slot);

              return (
                <Box key={`${selectedDay.key}-${slot}`}>
                  <Controller
                    control={control}
                    name={`availability.${selectedDay.key}`}
                    render={({ field }) => (
                      <ToggleButton
                        value={slot}
                        selected={isSelected}
                        fullWidth
                        onChange={() =>
                          toggleSlot(selectedDay.key, slot, field.value || [])
                        }
                        sx={(theme) => ({
                          width: 120,
                          height: 61,
                          borderRadius: "15px",
                          border: "none",
                          backgroundColor: isSelected
                            ? `${theme.palette.primary.main} !important`
                            : "#F4F5F7",
                          color: isSelected ? "#fff !important" : "#6C717A",
                          fontWeight: 500,
                        })}
                      >
                        {formatTo12Hour(slot)}
                      </ToggleButton>
                    )}
                  />
                </Box>
              );
            })}
          </Box>
          {signupForm.formState.errors.availability && (
            <FormHelperText error>
              {t(signupForm.formState.errors.availability.message || "")}
            </FormHelperText>
          )}

          <ControlledTextField
            control={control}
            name="customAvailabilityNote"
            label={t("tutor-signup:form.custom_availability_note.label")}
            placeholder={t(
              "tutor-signup:form.custom_availability_note.placeholder",
            )}
            TextFieldProps={{
              fullWidth: true,
              name: "customAvailabilityNote",
              multiline: true,
              minRows: 3,
              maxRows: 3,
            }}
          />
        </Stack>
      </Box>
    </Paper>
  );
}
