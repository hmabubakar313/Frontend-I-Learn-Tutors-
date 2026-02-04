import { Box, List, ListItem, Typography } from "@mui/material";

type IsListComponentProps = {
  list: string[];
};

export function IsListComponent({ list }: IsListComponentProps) {
  return (
    <List
      sx={{
        listStyleType: "decimal",
        pl: 3,
      }}
    >
      {list.map((item, index) => (
        <ListItem
          key={index}
          sx={{
            display: "list-item",
            padding: 0,
            mb: 1,
          }}
        >
          <Box
            sx={{
              borderRadius: "12px",
              display: "flex",
              flexDirection: "column",
              gap: "4px",
              width: "100%",
              pr: 4,
            }}
          >
            <Typography
              fontSize={14}
              fontWeight={500}
              sx={{ lineHeight: "20px", letterSpacing: -0.6 }}
              color="#1E293B"
            >
              {item}
            </Typography>
          </Box>
        </ListItem>
      ))}
    </List>
  );
}
