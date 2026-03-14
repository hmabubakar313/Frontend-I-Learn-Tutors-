import AddIcon from "@mui/icons-material/Add";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import CloseIcon from "@mui/icons-material/Close";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Container,
} from "@mui/material";
import { useState } from "react";
import { Trans, useTranslation } from "react-i18next";
import Typography from "./Typography";

interface FAQItem {
  question: string;
  answer: string;
}

interface FAQCategory {
  title: string;
  items: FAQItem[];
}

export default function FAQs() {
  const { t } = useTranslation();

  const faqData = t("landing:faq.categories", {
    returnObjects: true,
  }) as FAQCategory[];

  const [categoryExpanded, setCategoryExpanded] = useState<string | false>(
    false,
  );
  const [expandedItem, setExpandedItem] = useState<string | false>(false);

  return (
    <Box py="60px">
      <Container maxWidth="xl">
        <Typography fontSize={{ xs: 24, md: 44 }}>
          {t("landing:faq.title")}
        </Typography>
        <Typography light fontSize={{ xs: 18, md: 24 }} mb="20px">
          {t("landing:faq.description")}
        </Typography>
        {faqData.map((category, catIndex) => (
          <Accordion
            key={catIndex}
            expanded={categoryExpanded === category.title}
            disableGutters
            sx={{
              mb: "20px",
              border: "1px solid #E7E7E7",
              overflow: "hidden",
              boxShadow: "none",
              borderRadius: "40px",
              pl: "30px",
            }}
            elevation={0}
            square
            onChange={() =>
              setCategoryExpanded(
                categoryExpanded === category.title ? false : category.title,
              )
            }
          >
            <AccordionSummary
              expandIcon={
                <ArrowDropDownIcon fontSize="large" sx={{ color: "#0D1216" }} />
              }
              sx={{
                borderBottom:
                  categoryExpanded === category.title
                    ? "1px solid #0D1216"
                    : "none",
              }}
            >
              <Typography fontWeight={700} fontSize={{ xs: 24, md: 36 }}>
                {t(`landing:faq.categories.${catIndex}.title`)}
              </Typography>
            </AccordionSummary>

            <AccordionDetails>
              {category.items ? (
                category.items.map((_, index) => {
                  const panelId = `${catIndex}-${index}`;

                  return (
                    <Accordion
                      key={panelId}
                      expanded={expandedItem === panelId}
                      disableGutters
                      onChange={() =>
                        setExpandedItem(
                          expandedItem === panelId ? false : panelId,
                        )
                      }
                      sx={{
                        boxShadow: "none",
                        border: "none",
                        "&::before": {
                          display: "none",
                        },
                        "&.Mui-expanded": {
                          margin: 0,
                        },
                      }}
                    >
                      <AccordionSummary
                        expandIcon={
                          expandedItem === panelId ? <CloseIcon /> : <AddIcon />
                        }
                      >
                        <Typography
                          fontWeight={600}
                          fontSize={{ xs: 20, md: 26 }}
                        >
                          {t(
                            `landing:faq.categories.${catIndex}.items.${index}.question`,
                          )}
                        </Typography>
                      </AccordionSummary>

                      <AccordionDetails>
                        <Typography light fontSize={{ xs: 18, md: 24 }}>
                          <Trans
                            i18nKey={`landing:faq.categories.${catIndex}.items.${index}.answer`}
                            components={{
                              ul: (
                                <ul
                                  style={{
                                    listStyle: "disc",
                                    marginLeft: "20px",
                                  }}
                                />
                              ),
                              li: <li />,
                              br: <br />,
                            }}
                          />
                        </Typography>
                      </AccordionDetails>
                    </Accordion>
                  );
                })
              ) : (
                <Typography light fontSize={{ xs: 18, md: 24 }}>
                  <Trans
                    i18nKey={`landing:faq.categories.${catIndex}.description`}
                    components={{
                      ul: (
                        <ul
                          style={{
                            listStyle: "disc",
                            marginLeft: "20px",
                          }}
                        />
                      ),
                      li: <li />,
                      br: <br />,
                    }}
                  />
                </Typography>
              )}
            </AccordionDetails>
          </Accordion>
        ))}
      </Container>
    </Box>
  );
}
