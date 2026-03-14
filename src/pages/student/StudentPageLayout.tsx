import {
  Box,
  Pagination,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { type ReactNode, useState } from "react";
import { useTranslation } from "react-i18next";
import ButtonTabs from "@/components/new/ButtonTabs";
import {
  keyStageOptionsWithIcon,
  studyMaterialTabs,
} from "./interactive-lesson/config";

const StudentPageLayout = ({ children }: { children: ReactNode }) => {
  const { t } = useTranslation(["common"]);

  const [activetab, setActiveTab] = useState<
    "ALL" | "English" | "History" | "Math" | "Science"
  >("ALL");
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  return (
    <Box
      sx={{
        bgcolor: "#fff",
        height: "100%",
        borderRadius: "60px",
        padding: "30px",
        display: "flex",
        flexDirection: "column",
        position: "relative",
      }}
    >
      <Box
        sx={{
          bgcolor: "#fff",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 2,
          flexShrink: 0,
          mb: 0.5,
        }}
      >
        <ButtonTabs
          selectedTab={activetab ?? ""}
          onTabChange={(newTab) =>
            setActiveTab(
              newTab as "ALL" | "English" | "History" | "Math" | "Science",
            )
          }
          label="select tabs"
          tabButtons={studyMaterialTabs}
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
                    color: (theme) => theme.palette.keystage[option.textColor],
                  }}
                >
                  {t(`common:study_material_key_stages.${option.label}`)}
                </Typography>
              </Box>
            );
          })}
        </Box>
      </Box>
      <Box
        sx={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          overflowY: "auto",
          pt: 2.5,
          minHeight: 0,
        }}
      >
        <Box>{children}</Box>
        <Box
          sx={{
            width: "fit-content",
            alignSelf: "flex-end",
            mt: "auto",
            py: 1.5,
          }}
        >
          <Pagination count={isMobile ? 5 : 10} shape="rounded" />
        </Box>
      </Box>
    </Box>
  );
};

export default StudentPageLayout;
