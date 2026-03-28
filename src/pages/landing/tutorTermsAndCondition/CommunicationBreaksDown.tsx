import { Box, Typography } from "@mui/material";

const CommunicationBreaksDown = ({
  data,
}: {
  data: { title: string; description: string };
}) => {
  return (
    <Box
      sx={{
        bgcolor: "#FFFFFF",
        borderRadius: "4px",
        p: 1.5,
        mt: 1.25,
        color: "#9A3412",
      }}
    >
      <Typography fontSize={14} fontWeight={700}>
        {data.title}{" "}
        <span style={{ fontWeight: 400, fontSize: 14 }}>
          {data.description}
        </span>
      </Typography>
    </Box>
  );
};

export default CommunicationBreaksDown;
