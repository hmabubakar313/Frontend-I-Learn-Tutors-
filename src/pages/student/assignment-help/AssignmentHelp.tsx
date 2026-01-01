import { Box, Grid, Typography, useTheme } from "@mui/material";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import PageLayout from "@/app-layout/PageLayout";
import Breadcrumbs from "@/components/new/Breadcrumbs";
import ButtonTabs from "@/components/new/ButtonTabs";
import AssignmentCard from "./AssignmentCard";
import { keyStageOptionsWithIcon, subjectOptions } from "./config";

export default function AssignmentHelp() {
  const { t } = useTranslation(["assignment-help"]);
  const theme = useTheme();
  const [statusTab, setStatusTab] = useState<"ALL" | "PENDING" | "COMPLETED">(
    "ALL",
  );

  return (
    <PageLayout
      title={
        <Breadcrumbs
          items={[
            { labelKey: "page_titles.learning_hub" },
            { labelKey: "page_titles.learning_hub.assignment_help" },
          ]}
        />
      }
    >
      <Box sx={{ bgcolor: "#fff", borderRadius: "60px", padding: "30px" }}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 2,
          }}
        >
          <ButtonTabs
            selectedTab={statusTab ?? ""}
            onTabChange={(newTab) => {
              setStatusTab(newTab as "ALL" | "PENDING" | "COMPLETED");
            }}
            label="select counter tabs"
            tabButtons={[
              {
                value: "ALL",
                label: "assignment-help:tabs.all",
              },
              {
                value: "PENDING",
                label: "assignment-help:tabs.pending",
              },
              {
                value: "COMPLETED",
                label: "assignment-help:tabs.completed",
              },
            ]}
          />

          <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
            {keyStageOptionsWithIcon.map((option) => {
              const Icon = option.icon;
              return (
                <Box
                  key={option.value}
                  sx={{
                    height: "42px",
                    borderRadius: "60px",
                    bgcolor: (theme) => theme.palette.keystage[option.bgColor],
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                    padding: "5px 16px",
                  }}
                >
                  <Icon width={34} height={34} />
                  <Typography
                    sx={{
                      color: (theme) =>
                        theme.palette.keystage[option.textColor],
                    }}
                  >
                    {t(`assignment-help:key_stages.${option.label}`)}
                  </Typography>
                </Box>
              );
            })}
          </Box>
        </Box>

        <Grid
          container
          mt={4}
          spacing={2}
          columns={{ xs: 12, sm: 12, md: 12, lg: 12, xl: 20 }}
        >
          {subjectOptions.map((option) => {
            return (
              <Grid
                size={{ xs: 12, sm: 6, md: 4, lg: 3, xl: 4 }}
                key={option.label}
              >
                <AssignmentCard
                  sx={{
                    backgroundColor: theme.palette.keystage[option.bgColor],
                  }}
                  icon={<option.icon />}
                  label={
                    <Typography
                      sx={{
                        fontWeight: 500,
                        fontSize: 16,
                        color: theme.palette.keystage[option.textColor],
                      }}
                    >
                      {option.label}
                      {/* {t(
                        `assignment-help:subjects.${option.label
                          .replace(/\s+/g, "_")
                          .toLowerCase()}`
                      )} */}
                    </Typography>
                  }
                />
              </Grid>
            );
          })}
        </Grid>
      </Box>
    </PageLayout>
  );
}
