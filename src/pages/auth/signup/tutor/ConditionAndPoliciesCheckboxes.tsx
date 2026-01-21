import { Box, FormControlLabel, FormGroup, Typography } from "@mui/material";
import { useState } from "react";
import type { UseFormReturn } from "react-hook-form";
import { Trans, useTranslation } from "react-i18next";
import Checkbox from "@/components/new/Form/Checkbox";
import PolicyDialog from "../PolicyDialog";
import type { TutorSignupFormType } from "./schema";

interface PolicyDailogProps {
  open: boolean;
  onClose: () => void;
  policyName: OpenStates | null;
  checked?: boolean;
  onChecked: (val: boolean) => void;
}

interface PoliciesSectionProps {
  title: string;
  description?: string;
  list: string[];
}
type OpenStates = "payment_terms" | "gdpr_and_safeguard";

interface ConditionAndPoliciesCheckboxesProps {
  signupForm: UseFormReturn<TutorSignupFormType>;
}

export default function ConditionAndPoliciesCheckboxes({
  signupForm,
}: ConditionAndPoliciesCheckboxesProps) {
  const { t } = useTranslation();
  const {
    setValue,
    trigger,
    watch,
    formState: { errors },
  } = signupForm;

  const [openPolicy, setOpenPolicy] = useState<OpenStates | null>(null);

  const updateCheckbox = (key: OpenStates, value: boolean) => {
    setValue(key, value);
    trigger(key);
  };

  const openDialog = (policy: OpenStates) => setOpenPolicy(policy);

  return (
    <>
      <FormControlLabel
        control={
          <Checkbox
            checked={watch("upload_consent")}
            onChange={(e) => {
              setValue("upload_consent", e.target.checked);
              trigger("upload_consent");
            }}
          />
        }
        label={
          <Typography
            sx={{ color: "#6C717A", fontWeight: 500 }}
            variant="body2"
          >
            <Trans i18nKey="tutor-signup:policies.upload_consent.checkbox.label" />
          </Typography>
        }
      />
      <FormGroup>
        <FormControlLabel
          control={
            <Checkbox
              checked={watch("gdpr_and_safeguard")}
              onChange={(e) => {
                setValue("gdpr_and_safeguard", e.target.checked);
                trigger("gdpr_and_safeguard");
              }}
            />
          }
          label={
            <Typography
              sx={{ color: "#6C717A", fontWeight: 500 }}
              fontSize={12}
            >
              <Trans
                i18nKey="tutor-signup:policies.gdpr_and_safeguard.checkbox.label"
                components={[
                  <button
                    key="gdpr-policy-link"
                    type="button"
                    onClick={() => openDialog("gdpr_and_safeguard")}
                    style={{
                      background: "none",
                      border: "none",
                      color: "#287C74",
                      textDecoration: "underline",
                      cursor: "pointer",
                      padding: 0,
                      font: "inherit",
                      fontWeight: "700",
                    }}
                  />,
                ]}
              />
            </Typography>
          }
        />
        <FormControlLabel
          control={
            <Checkbox
              checked={watch("payment_terms")}
              onChange={(e) => {
                setValue("payment_terms", e.target.checked);
                trigger("payment_terms");
              }}
            />
          }
          label={
            <Typography
              sx={{ color: "#6C717A", fontWeight: 500 }}
              fontSize={12}
            >
              <Trans
                i18nKey="tutor-signup:policies.payment_terms.checkbox.label"
                components={[
                  <button
                    key="terms-policy-link"
                    type="button"
                    onClick={() => openDialog("payment_terms")}
                    style={{
                      background: "",
                      border: "none",
                      color: "#287C74",
                      textDecoration: "underline",
                      cursor: "pointer",
                      padding: 0,
                      font: "inherit",
                      fontWeight: 700,
                    }}
                  />,
                ]}
              />
            </Typography>
          }
        />
      </FormGroup>

      {(errors.gdpr_and_safeguard ||
        errors.payment_terms ||
        errors.upload_consent) && (
        <Typography variant="body2" color="error" mt={1}>
          {t("form.required_policies")}
        </Typography>
      )}

      <PolicyDailog
        open={Boolean(openPolicy)}
        onClose={() => setOpenPolicy(null)}
        policyName={openPolicy}
        checked={openPolicy ? watch(openPolicy) : false}
        onChecked={(val) => openPolicy && updateCheckbox(openPolicy, val)}
      />
    </>
  );
}

function PolicyDailog(props: PolicyDailogProps) {
  const { t } = useTranslation();
  const { onClose, open, policyName, onChecked, checked } = props;

  if (!policyName) return null;

  const sections = policyName
    ? (t(`tutor-signup:policies.${policyName}.sections`, {
        returnObjects: true,
      }) as PoliciesSectionProps[])
    : [];
  return (
    <PolicyDialog
      isOpen={open}
      onClose={onClose}
      title={`tutor-signup:policies.${policyName}.title`}
    >
      <Box sx={{ flex: 1, overflowY: "auto" }}>
        {sections.map((policy) => (
          <Box key={`payment-${policy.title}`}>
            <Typography fontSize={14} fontWeight={700}>
              <Trans i18nKey={policy.title} />
            </Typography>

            {policy.description && (
              <Typography fontSize={14} fontWeight={500} color="#6C717A" mb={2}>
                <Trans i18nKey={policy.description} />
              </Typography>
            )}
            <ul
              style={{
                fontWeight: 500,
                listStyle: "disc",
                fontSize: 14,
                paddingLeft: "17px",
                color: "#575757",
              }}
            >
              {policy.list.map((item) => (
                <li key={`what_we_offer-${item}`}>{item}</li>
              ))}
            </ul>
          </Box>
        ))}
      </Box>
      <FormControlLabel
        control={
          <Checkbox
            checked={checked}
            onChange={(e) => onChecked(e.target.checked)}
          />
        }
        label={
          <Typography
            sx={{ color: "#6C717A", fontWeight: 500 }}
            variant="body2"
          >
            <Trans
              i18nKey={`tutor-signup:policies.${policyName}.checkbox.label`}
              components={[
                <span
                  key="gdpr-policy-link"
                  style={{
                    textDecoration: "underline",
                    fontWeight: 700,
                    color: "#287C74",
                  }}
                />,
              ]}
            />
          </Typography>
        }
      />
    </PolicyDialog>
  );
}
