import { Box, List, ListItem, Typography } from "@mui/material";
import React from "react";
import { Trans } from "react-i18next";

type ListComponentProps = {
  title: string | undefined;
  listItems?: { title: string; description?: string }[];
  bgColor?: string;
  children?: React.ReactNode;
  textColor?: string;
  listColor?: string;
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
  listColor,
  description,
  borderColor,
  subTitle,
  subTitleDescription,
  children,
}: ListComponentProps) => {
  const hasChildren = React.Children.count(children) > 0;
  return (
    <Box
      sx={{
        bgcolor: bgColor,
        borderLeft: `4px solid ${borderColor}`,
        borderRadius: "12px",
        flex: 1,
      }}
    >
      <Box
        p={2}
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: 1.25,
        }}
      >
        <Typography fontSize={14} fontWeight={700} color={textColor}>
          {title}
        </Typography>
        {subTitle && subTitleDescription && (
          <Typography
            fontSize={14}
            fontWeight={600}
            color={textColor}
            // mt={1.25}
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
              color: listColor || textColor,
              pt: 0,
              pb: 0,
              listStyle: "disc",
              "& li": {
                mb: 0.75,
              },
              "& li::marker": {
                color: listColor || textColor,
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
        {hasChildren && <>{children}</>}
        {description && (
          <Typography fontSize={14} color={textColor}>
            <Trans
              i18nKey={description}
              components={{
                italic: <span style={{ fontStyle: "italic" }} />,
              }}
            />
          </Typography>
        )}
      </Box>
    </Box>
  );
};

export default ListComponent;
