import { Box, FormControlLabel, FormGroup, Typography } from "@mui/material";
import { useState } from "react";
import type { UseFormReturn } from "react-hook-form";
import { Trans, useTranslation } from "react-i18next";
import Checkbox from "@/components/new/Form/Checkbox";
import PolicyDialog from "../PolicyDialog";
import type { StudentSignupFormType } from "./schema";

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
  signupForm: UseFormReturn<StudentSignupFormType>;
}

export default function ConditionAndPoliciesCheckboxes({
  signupForm,
}: ConditionAndPoliciesCheckboxesProps) {
  const { t } = useTranslation();
  const { setValue, trigger, watch } = signupForm;

  const [openPolicy, setOpenPolicy] = useState<OpenStates | null>(null);

  const updateCheckbox = (key: OpenStates, value: boolean) => {
    setValue(key, value);
    trigger(key);
  };

  const openDialog = (policy: OpenStates) => setOpenPolicy(policy);

  return (
    <>
      <FormGroup sx={{ mt: 2 }}>
        {/* <FormControlLabel
          control={<Checkbox />}
          label={
            <Typography sx={{ color: "#6C717A", fontWeight: 500 }}>
              <Trans
                i18nKey="auth:register.policies.payment.checkbox.label"
                components={[
                  <button
                    key="payment-policy-link"
                    type="button"
                    onClick={() => openDialog("payment")}
                    style={{
                      background: "none",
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
        /> */}
        <FormControlLabel
          control={
            <Checkbox
              checked={signupForm.watch("gdpr_and_safeguard")}
              onChange={(e) => {
                setValue("gdpr_and_safeguard", e.target.checked);
                trigger("gdpr_and_safeguard");
              }}
            />
          }
          label={
            <Typography
              sx={{ color: "#6C717A", fontWeight: 500 }}
              variant="body2"
            >
              <Trans
                i18nKey="auth:register.policies.gdpr_and_safeguard.checkbox.label"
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
              checked={signupForm.watch("payment_terms")}
              onChange={(e) => {
                setValue("payment_terms", e.target.checked);
                trigger("payment_terms");
              }}
            />
          }
          label={
            <Typography
              sx={{ color: "#6C717A", fontWeight: 500 }}
              variant="body2"
            >
              <Trans
                i18nKey="auth:register.policies.payment_terms.checkbox.label"
                components={[
                  <button
                    key="terms-policy-link"
                    type="button"
                    onClick={() => openDialog("payment_terms")}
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
      </FormGroup>

      {(signupForm.formState.errors.gdpr_and_safeguard ||
        signupForm.formState.errors.payment_terms) && (
        <Typography variant="body2" color="error" mt={1}>
          {t("form.required_policies")}
        </Typography>
      )}

      <PolicyDialogBox
        open={Boolean(openPolicy)}
        onClose={() => setOpenPolicy(null)}
        policyName={openPolicy}
        checked={openPolicy ? watch(openPolicy) : false}
        onChecked={(val) => {
          openPolicy && updateCheckbox(openPolicy, val);
        }}
      />
    </>
  );
}

function PolicyDialogBox(props: PolicyDailogProps) {
  const { t } = useTranslation();
  const { onClose, open, policyName, onChecked, checked } = props;

  if (!policyName) return null;

  const sections = policyName
    ? (t(`auth:register.policies.${policyName}.sections`, {
        returnObjects: true,
      }) as PoliciesSectionProps[])
    : [];
  return (
    <PolicyDialog
      isOpen={open}
      onClose={onClose}
      title={`auth:register.policies.${policyName}.title`}
    >
      <Box sx={{ flex: 1, overflowY: "auto" }}>
        {sections.map((policy) => (
          <Box key={`payment-${policy.title}`} mb={0.5}>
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
                fontSize: "14px",
                fontWeight: 500,
                color: "#6C717A",
                listStyle: "disc",
                listStylePosition: "inside",
                paddingLeft: "10px",
              }}
            >
              {policy.list.map((item) => (
                <li key={`what_we_offer-${item}`}>{item}</li>
              ))}
            </ul>
          </Box>
        ))}
      </Box>
      <Box>
        <FormControlLabel
          control={
            <Checkbox
              checked={checked}
              onChange={(e) => onChecked(e.target.checked)}
            />
          }
          label={
            <Typography
              sx={{ color: "#6C717A", fontWeight: 500, fontSize: "12px" }}
            >
              <Trans
                i18nKey={`auth:register.policies.${policyName}.checkbox.label`}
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
      </Box>
    </PolicyDialog>
  );
}
