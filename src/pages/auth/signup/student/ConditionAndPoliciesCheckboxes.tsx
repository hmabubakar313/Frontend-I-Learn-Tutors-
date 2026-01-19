import ArrowBackIosNewRoundedIcon from "@mui/icons-material/ArrowBackIosNewRounded";
import {
  Box,
  Container,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControlLabel,
  FormGroup,
  IconButton,
  Typography,
} from "@mui/material";
import { useState } from "react";
import type { UseFormReturn } from "react-hook-form";
import { Trans, useTranslation } from "react-i18next";
import Button from "@/components/new/Button";
import Checkbox from "@/components/new/Form/Checkbox";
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

      <PolicyDailog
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

function PolicyDailog(props: PolicyDailogProps) {
  const { t, i18n } = useTranslation();
  const { onClose, open, policyName, onChecked, checked } = props;

  if (!policyName) return null;

  const sections = policyName
    ? (t(`auth:register.policies.${policyName}.sections`, {
        returnObjects: true,
      }) as PoliciesSectionProps[])
    : [];
  return (
    <Dialog
      open={open}
      sx={{
        "& .MuiBackdrop-root": {
          bgcolor: "transparent",
        },
      }}
      PaperComponent={Container}
      slotProps={{
        paper: {
          sx: {
            bgcolor: "#fff",
            boxShadow: "none",
            width: "100%",
            maxWidth: "810px !important",
            minHeight: 810,
            borderRadius: "20px",
            p: 0,
            minWidth: 320,
          },
        },
      }}
      maxWidth="lg"
    >
      <DialogTitle
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 2,
          px: 0,
          py: 2,
        }}
      >
        <IconButton
          sx={(theme) => ({
            width: 40,
            height: 40,
            bgcolor: theme.palette.button.secondary,
            "&:hover": {
              bgcolor: theme.palette.button.secondary,
              opacity: 0.9,
            },
          })}
          onClick={() => onClose()}
        >
          <ArrowBackIosNewRoundedIcon
            sx={{
              color: "#fff",
              width: 24,
              height: 24,
              rotate: i18n.language === "ar" ? "180deg" : "0deg",
            }}
          />
        </IconButton>
        <Typography
          variant="h5"
          fontSize={24}
          fontWeight={600}
          sx={{ color: "#111111" }}
        >
          <Trans i18nKey={`auth:register.policies.${policyName}.title`} />
        </Typography>
        <Box />
      </DialogTitle>
      <DialogContent
        sx={{
          border: "1px solid #E7E7E7",
          borderRadius: "20px",
          p: 0,
          overflow: "hidden",
          flex: 1,
          minHeight: 0, // critical in flex layouts for scroll to work
          display: "flex",
          flexDirection: "column",
        }}
      >
        <Box sx={{ flex: 1, minHeight: 0, overflowY: "auto", p: 2 }}>
          {sections.map((policy) => (
            <Box key={`payment-${policy.title}`} mb={0.5}>
              <Typography fontSize={14} fontWeight={700}>
                <Trans i18nKey={policy.title} />
              </Typography>

              {policy.description && (
                <Typography
                  fontSize={14}
                  fontWeight={500}
                  color="#6C717A"
                  mb={2}
                >
                  <Trans i18nKey={policy.description} />
                </Typography>
              )}

              {/* <br /> */}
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

        <Box
          pl={2}
          sx={{
            position: "sticky",
            bottom: -1,
            left: 0,
            right: 0,
            py: 1,
            backgroundColor: "white",
          }}
        >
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
                      }}
                    />,
                  ]}
                />
              </Typography>
            }
          />
        </Box>
      </DialogContent>
      <DialogActions
        sx={{ textAlign: "center", justifyContent: "center", pt: 3, pb: 2 }}
      >
        <Button
          variant="contained"
          label={t(`auth:register.policies.button.confirm`)}
          sx={{ minWidth: 300 }}
          onClick={onClose}
        />
      </DialogActions>
    </Dialog>
  );
}
