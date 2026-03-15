import { Box, List, ListItem, Typography } from "@mui/material";

type ListComponentProps = {
  title: string;
  listItems?: { title: string; description: string }[];
  bgColor?: string;
  textColor?: string;
  description?: string;
  borderColor?: string;
};

const ListComponent = ({
  title,
  listItems,
  bgColor = "#F0FDF4",
  textColor = "#15803D",
  description,
  borderColor,
}: ListComponentProps) => {
  return (
    <Box
      sx={{
        bgcolor: bgColor,
        borderLeft: `4px solid ${borderColor}`,
        borderRadius: "12px",
      }}
    >
      <Box
        p={2}
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: !description ? 1.25 : 0.75,
        }}
      >
        <Typography fontSize={14} fontWeight={600} color={textColor}>
          {title}
        </Typography>
        {listItems && listItems.length > 0 && (
          <List
            component="ul"
            sx={{
              pl: 3,
              color: textColor,
              listStyle: "disc",
              "& li": {
                mb: 0.75,
              },
              "& li::marker": {
                color: textColor,
                fontSize: "14px",
              },
            }}
          >
            {listItems.map((item, index) => (
              <ListItem
                key={index}
                component="li"
                disablePadding
                sx={{ display: "list-item" }}
              >
                <Typography component="span" fontWeight={700} fontSize={14}>
                  {item.title}
                </Typography>

                <Typography component="span" fontSize={14}>
                  {" "}
                  – {item.description}
                </Typography>
              </ListItem>
            ))}
          </List>
        )}
        {(!listItems || listItems.length === 0) && (
          <Box>
            <Typography fontSize={14} fontWeight={400} color={textColor}>
              {description}
            </Typography>
          </Box>
        )}
      </Box>
    </Box>
  );
};

export default ListComponent;
