import { Box } from "@mui/material";
import { useTranslation } from "react-i18next";
import ListComponent from "./ListComponent";
import CustomModal from "./Modal";
import type { SectionProps } from "./type";

type TermAndConditionModalProps = {
  open: boolean;
  onClose: () => void;
  title: string;
};

const TermAndConditionModal = ({
  open,
  onClose,
  title,
}: TermAndConditionModalProps) => {
  const { t } = useTranslation(["landing"]);
  const termsAndConditions = t("landing:footer.terms-and-conditions.sections", {
    returnObjects: true,
  }) as SectionProps[];

  const hasChildren = (section: SectionProps) =>
    section["students-parents"] || section["tutors"];

  return (
    <CustomModal openModal={open} onClose={onClose} title={title}>
      {termsAndConditions.map((section, index) => {
        if (hasChildren(section)) {
          return (
            <ListComponent
              title={section.title}
              bgColor={section.bgColor}
              textColor={section.textColor}
              borderColor={section.borderColor}
              listItems={section.listItems}
              description={section.description}
            >
              <Box
                sx={{
                  display: "flex",
                  flexWrap: "wrap",
                }}
              >
                {section["students-parents"] && (
                  <ListComponent
                    title={section["students-parents"].title}
                    listItems={section["students-parents"].listItems}
                    bgColor={section.bgColor}
                    textColor={section.textColor}
                  />
                )}
                {section["tutors"] && (
                  <ListComponent
                    title={section["tutors"].title}
                    listItems={section["tutors"].listItems}
                    bgColor={section.bgColor}
                    textColor={section.textColor}
                  />
                )}
              </Box>
            </ListComponent>
          );
        }
        return (
          <ListComponent
            key={index}
            title={section.title}
            listItems={section.listItems}
            bgColor={section.bgColor}
            textColor={section.textColor}
            borderColor={section.borderColor}
            subTitle={section.sub_title?.title}
            subTitleDescription={section.sub_title?.description}
            description={section.description}
          />
        );
      })}
    </CustomModal>
  );
};

export default TermAndConditionModal;
