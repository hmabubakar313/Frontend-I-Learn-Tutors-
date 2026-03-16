import { Box, List, ListItem, Typography } from "@mui/material";

type BestPracticeSubItem = {
  title: string;
};

type BestPracticeItem = {
  title: string;
  listItems: BestPracticeSubItem[];
};

type BestPracticesData = {
  title: string;
  bgColor?: string;
  textColor?: string;
  listItems: BestPracticeItem[];
};

const SessionBestPractices = ({ data }: { data: BestPracticesData }) => {
  console.log("data :>> ", data);
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        bgcolor: data.bgColor,
        gap: "10px",
        p: 2,
        mt: 1.5,
        borderRadius: "12px",
        alignItems: "flex-start",
      }}
    >
      <Typography fontWeight={700} fontSize={14}>
        {data.title}
      </Typography>

      <Box
        sx={{
          display: "flex",
          gap: "12px",
          width: "100%",
          justifyContent: "space-between",
        }}
      >
        {data.listItems.map((item, index) => (
          <Box
            key={index}
            sx={{
              display: "flex",
              flex: 1,
              justifyContent: "space-between",
              flexDirection: "column",
              gap: "8px",
            }}
          >
            <Typography fontSize={12} fontWeight={700} color={data.textColor}>
              {item.title}
            </Typography>
            <List
              key={index}
              component="ul"
              sx={{
                pl: 3,
                color: "#2B2720",
                pt: 0,
                pb: 0,
                listStyle: "disc",
                "& li": {
                  mb: 1.25,
                },
                "& li::marker": {
                  color: "#2B2720",
                  fontSize: "14px",
                },
              }}
            >
              {item.listItems.map(
                (subItem: { title: string }, subIndex: number) => (
                  <ListItem
                    key={subIndex}
                    component="li"
                    disablePadding
                    sx={{ display: "list-item" }}
                  >
                    {item.title && (
                      <Typography
                        component="span"
                        fontSize={12}
                        fontWeight={400}
                      >
                        {" "}
                        {subItem.title}
                      </Typography>
                    )}
                  </ListItem>
                ),
              )}
            </List>
          </Box>
        ))}
      </Box>
    </Box>
  );
};

export default SessionBestPractices;
