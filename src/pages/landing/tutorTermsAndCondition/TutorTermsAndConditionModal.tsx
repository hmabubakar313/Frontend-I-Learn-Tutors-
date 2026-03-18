import { Box } from "@mui/material";
import { useTranslation } from "react-i18next";
import Confirm from "../Confirm";
import ListComponent from "../ListComponent";
import CustomModal from "../Modal";
import type { SectionProps } from "../type";
import CommunicationBreaksDown from "./CommunicationBreaksDown";
import ImmediateConsequences from "./ImmediateConsequences";
import KeyResponsibility from "./KeyResponsibility";
import PaymentExamples from "./PaymentExamples";
import ReadyToApply from "./ReadyToApply";
import SessionBestPractices from "./SessionBestPractices";

type TutorTermsAndConditionModalProps = {
  open: boolean;
  onClose: () => void;
  title: string;
};

const hasChildren = (section: SectionProps) =>
  section["payment-examples"] ||
  section["immediate-consequences"] ||
  section["communication-breaks-down"] ||
  section["do's"] ||
  section["dont's"] ||
  section["best-practices"] ||
  section["platform-monitoring"] ||
  section["late-arrival-policy"] ||
  section["no-refund-policy"] ||
  section["constant-absence-consequences"] ||
  section["commission-on-refunds"] ||
  section["refund-process"] ||
  section["key-responsibility"];

const TutorTermsAndConditionModal = ({
  open,
  onClose,
  title,
}: TutorTermsAndConditionModalProps) => {
  const { t } = useTranslation();
  const tutorsTermsConditions = t("landing:footer.work-with-us.sections", {
    returnObjects: true,
  }) as SectionProps[];

  return (
    <CustomModal openModal={open} onClose={onClose} title={title}>
      {tutorsTermsConditions.map((section, index) => {
        if (hasChildren(section)) {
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
            >
              {section["payment-examples"] && (
                <PaymentExamples data={section["payment-examples"]} />
              )}
              {section["immediate-consequences"] && (
                <ImmediateConsequences
                  data={section["immediate-consequences"]}
                />
              )}
              {section["communication-breaks-down"] && (
                <CommunicationBreaksDown
                  data={section["communication-breaks-down"]}
                />
              )}
              {(section["do's"] || section["dont's"]) && (
                <Box sx={{ display: "flex", gap: 2, alignItems: "flex-start" }}>
                  {section["do's"] && (
                    <ListComponent
                      title={section["do's"].title}
                      listItems={section["do's"].listItems}
                      bgColor={section["do's"].bgColor}
                      textColor={section["do's"].textColor}
                      listColor="#15803D"
                      borderColor={section["do's"].borderColor}
                    />
                  )}
                  {section["dont's"] && (
                    <ListComponent
                      title={section["dont's"].title}
                      listItems={section["dont's"].listItems}
                      bgColor={section["dont's"].bgColor}
                      textColor={section["dont's"].textColor}
                      listColor="#B91C1C"
                      borderColor={section["dont's"].borderColor}
                    />
                  )}
                </Box>
              )}
              {section["best-practices"] && (
                <SessionBestPractices data={section["best-practices"]} />
              )}
              {section["platform-monitoring"] && (
                <Box mt={1}>
                  <ListComponent
                    title={section["platform-monitoring"].title}
                    subTitle={section["platform-monitoring"].sub_title?.title}
                    subTitleDescription={
                      section["platform-monitoring"].sub_title?.description
                    }
                    bgColor="#FFFFFF"
                    textColor="#000000"
                  />
                </Box>
              )}
              {section["late-arrival-policy"] && (
                <Box mt={1}>
                  <ListComponent
                    title={section["late-arrival-policy"].title}
                    listItems={section["late-arrival-policy"].listItems}
                    bgColor="#FFFFFF"
                    textColor="#000000"
                  />
                </Box>
              )}
              {section["no-refund-policy"] && (
                <Box mt={1}>
                  <ListComponent
                    title={section["no-refund-policy"].title}
                    listItems={section["no-refund-policy"].listItems}
                    bgColor="#FFFFFF"
                    textColor="#000000"
                  />
                </Box>
              )}
              {section["constant-absence-consequences"] && (
                <Box mt={1}>
                  <ListComponent
                    title={section["constant-absence-consequences"].title}
                    listItems={
                      section["constant-absence-consequences"].listItems
                    }
                    bgColor="#FFFFFF"
                    textColor="#000000"
                  />
                </Box>
              )}
              {section["commission-on-refunds"] && (
                <Box mt={1}>
                  <ListComponent
                    title={section["commission-on-refunds"].title}
                    listItems={section["commission-on-refunds"].listItems}
                    bgColor="#FFFFFF"
                    textColor="#000000"
                  />
                </Box>
              )}
              {section["refund-process"] && (
                <Box mt={1}>
                  <ListComponent
                    title={section["refund-process"].title}
                    listItems={section["refund-process"].listItems}
                    bgColor="#FFFFFF"
                    textColor="#000000"
                  />
                </Box>
              )}
              {section["key-responsibility"] && (
                <KeyResponsibility
                  title={section["key-responsibility"].title}
                  description={section["key-responsibility"].description}
                />
              )}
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
      <ReadyToApply />
      <Confirm />
    </CustomModal>
  );
};

export default TutorTermsAndConditionModal;
