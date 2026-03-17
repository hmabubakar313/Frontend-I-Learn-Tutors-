import { Box, List, ListItem, Typography } from "@mui/material";

const PaymentExamples = ({
  data,
}: {
  data: { title: string; listItems: { title: string; price: string }[] };
}) => {
  return (
    <Box
      p={2}
      sx={{
        display: "flex",
        flexDirection: "column",
        bgcolor: "#FFFFFF",
        borderRadius: "12px",
        gap: "10px",
      }}
    >
      <Typography fontSize={14} fontWeight={700} color="#000000">
        {data.title}
      </Typography>
      {data.listItems && data.listItems.length > 0 && (
        <List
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
          {data.listItems.map((item, index) => (
            <ListItem
              key={index}
              component="li"
              disablePadding
              sx={{ display: "list-item" }}
            >
              {item.title && (
                <Typography component="span" fontWeight={400} fontSize={14}>
                  {item.title}
                </Typography>
              )}
              {item.price && (
                <Typography component="span" fontSize={14} fontWeight={700}>
                  {" "}
                  {item.price}
                </Typography>
              )}
            </ListItem>
          ))}
        </List>
      )}
    </Box>
  );
};

export default PaymentExamples;
