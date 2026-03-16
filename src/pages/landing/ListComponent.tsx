import { Box, List, ListItem, Typography } from "@mui/material";

type ListComponentProps = {
  title: string;
  listItems?: { title: string; description?: string }[];
  bgColor?: string;
  children?: React.ReactNode;
  textColor?: string;
  description?: string;
  borderColor?: string;
  subTitle?: string;
  subTitleDescription?: string;
};

const ListComponent = ({
  title,
  listItems,
  bgColor = "#F0FDF4",
  textColor = "#15803D",
  description,
  borderColor,
  subTitle,
  subTitleDescription,
  children,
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
        {subTitle && subTitleDescription && (
          <Typography
            fontSize={14}
            fontWeight={600}
            color={textColor}
            mt={1.25}
          >
            {subTitle}{" "}
            {subTitleDescription && (
              <span style={{ fontWeight: 400 }}>{subTitleDescription}</span>
            )}
          </Typography>
        )}
        {listItems && listItems.length > 0 && (
          <List
            component="ul"
            sx={{
              pl: 3,
              color: textColor,
              pt: 0,
              pb: 0,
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
                {item.title && (
                  <Typography component="span" fontWeight={700} fontSize={14}>
                    {item.title}
                  </Typography>
                )}
                {item.description && (
                  <Typography component="span" fontSize={14}>
                    {" "}
                    {item.description}
                  </Typography>
                )}
              </ListItem>
            ))}
          </List>
        )}
        {children && <Box mt={1}>{children}</Box>}
        {(!listItems || listItems.length === 0) && (
          <Box mt={1.25}>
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
