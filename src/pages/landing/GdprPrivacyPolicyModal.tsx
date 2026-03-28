import { Box } from "@mui/material";
import { useTranslation } from "react-i18next";
import ListComponent from "./ListComponent";
import CustomModal from "./Modal";
import type { SectionProps } from "./type";

type GdprPrivacyPolicyModalProps = {
  open: boolean;
  onClose: () => void;
  title: string;
};

const GdprPrivacyPolicyModal = ({
  open,
  onClose,
  title,
}: GdprPrivacyPolicyModalProps) => {
  const { t } = useTranslation("landing");
  const gdprPrivacyPolicy = t("landing:footer.gdpr-privacy-policy.sections", {
    returnObjects: true,
  }) as SectionProps[];

  const hasChildren = (section: SectionProps) =>
    section["personal-information"] || section["educational-data"];

  return (
    <CustomModal openModal={open} onClose={onClose} title={title}>
      {gdprPrivacyPolicy.map((section, index) => {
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
                {section["personal-information"] && (
                  <ListComponent
                    title={section["personal-information"].title}
                    listItems={section["personal-information"].listItems}
                    bgColor={section.bgColor}
                    textColor={section.textColor}
                  />
                )}
                {section["educational-data"] && (
                  <ListComponent
                    title={section["educational-data"].title}
                    listItems={section["educational-data"].listItems}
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

export default GdprPrivacyPolicyModal;
