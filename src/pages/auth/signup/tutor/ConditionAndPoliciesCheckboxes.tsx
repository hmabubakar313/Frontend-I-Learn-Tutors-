import ArrowBackIosNewRoundedIcon from "@mui/icons-material/ArrowBackIosNewRounded";
import {
  Box,
  type CheckboxProps,
  Container,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControlLabel,
  FormGroup,
  IconButton,
  Checkbox as MUICheckbox,
  styled,
  Typography,
} from "@mui/material";
import { useState } from "react";
import type { UseFormReturn } from "react-hook-form";
import { Trans, useTranslation } from "react-i18next";
import Button from "@/components/new/Button";
import type { TutorSignupFormType } from "./schema";

const BpIcon = styled("span")({
  borderRadius: "6px",
  width: 20,
  height: 20,
  backgroundColor: "#fff",
  border: "1px solid #A1A1AA",

  "input:hover ~ &": {
    backgroundColor: "#A1A1AA",
  },
});

const StyledCheckbox = styled(BpIcon)({
  backgroundColor: "#A1A1AA",

  "&::before": {
    display: "block",
    width: 18,
    height: 18,
    backgroundImage:
      "url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpolyline points='3 8 6 11 13 4' stroke='%23fff' stroke-width='2' fill='none'/%3E%3C/svg%3E\")",
    content: '""',
  },
});

function Checkbox(props: CheckboxProps) {
  return (
    <MUICheckbox
      sx={{ "&:hover": { bgcolor: "transparent" } }}
      disableRipple
      color="default"
      checkedIcon={<StyledCheckbox />}
      icon={<BpIcon />}
      slotProps={{ input: { "aria-label": "Checkbox demo" } }}
      {...props}
    />
  );
}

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
          <Typography sx={{ color: "#6C717A", fontWeight: 500 }}>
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
            <Typography sx={{ color: "#6C717A", fontWeight: 500 }}>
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
            <Typography sx={{ color: "#6C717A", fontWeight: 500 }}>
              <Trans
                i18nKey="tutor-signup:policies.payment_terms.checkbox.label"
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
  const { t, i18n } = useTranslation();
  const { onClose, open, policyName, onChecked, checked } = props;

  if (!policyName) return null;

  const sections = policyName
    ? (t(`tutor-signup:policies.${policyName}.sections`, {
        returnObjects: true,
      }) as PoliciesSectionProps[])
    : [];
  return (
    <Dialog
      onClose={onClose}
      open={open}
      sx={{
        "& .MuiBackdrop-root": {
          bgcolor: "#F5F5F5",
        },
      }}
      PaperComponent={Container}
      slotProps={{
        paper: {
          sx: {
            bgcolor: "#fff",
            boxShadow: "none",
            minHeight: 810,
            maxWidth: "810px !important",
            width: "100%",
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
          <Trans i18nKey={`tutor-signup:policies.${policyName}.title`} />
        </Typography>
        <Box />
      </DialogTitle>
      <DialogContent
        sx={{
          border: "1px solid #E7E7E7",
          borderRadius: "20px",
          p: 0,
          display: "flex",
          flexDirection: "column",
        }}
      >
        <Box sx={{ flex: 1, p: 2 }}>
          {sections.map((policy) => (
            <Box key={`payment-${policy.title}`}>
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
        </Box>
      </DialogContent>
      <DialogActions
        sx={{ textAlign: "center", justifyContent: "center", pt: 3, pb: 2 }}
      >
        <Button
          variant="contained"
          label={t(`tutor-signup:policies.button.confirm`)}
          sx={{ minWidth: 300 }}
          onClick={onClose}
        />
      </DialogActions>
    </Dialog>
  );
}
