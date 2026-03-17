import { Box, Typography } from "@mui/material";

const KeyResponsibility = ({
  title,
  description,
}: {
  title: string;
  description: string;
}) => {
  return (
    <Box
      mt={1.25}
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        bgcolor: "#DC2626",
        p: 1.25,
        gap: "4px",
        borderRadius: "4px",
      }}
    >
      <Typography fontSize={12} fontWeight={700} color="white">
        {title}
      </Typography>
      <Typography
        fontSize={12}
        fontWeight={400}
        color="white"
        sx={{ lineHeight: "16px" }}
      >
        {description}
      </Typography>
    </Box>
  );
};

export default KeyResponsibility;
