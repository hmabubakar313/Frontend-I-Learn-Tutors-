import { Box, Typography } from "@mui/material";

const ImmediateConsequences = ({
  data,
}: {
  data: { title: string; label: string; "sub-title": string };
}) => {
  return (
    <Box
      sx={{
        bgcolor: "#DC2626",
        color: "#FFFFFF",
        borderRadius: "4px",
        pt: 1.5,
        pb: 1.5,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "4px",
      }}
    >
      <Typography fontSize={14} fontWeight={700}>
        {data.title}
      </Typography>
      <Typography fontSize={14} fontWeight={400}>
        {data.label}
      </Typography>
      <Typography fontSize={14} fontWeight={700}>
        {data["sub-title"]}
      </Typography>
    </Box>
  );
};

export default ImmediateConsequences;
