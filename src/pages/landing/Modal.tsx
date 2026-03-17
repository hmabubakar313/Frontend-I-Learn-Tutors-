import { Box, Button, IconButton, Modal } from "@mui/material";
import { useTranslation } from "react-i18next";
import CrossIcon from "@/assets/icons/landing/cross.svg?react";
import Typography from "./Typography";

type ModalProps = {
  openModal: boolean;
  onClose: () => void;
  title: string;
  children?: React.ReactNode;
};

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: "90%",
  bgcolor: "background.paper",
  boxShadow: 24,
  p: 4,
  borderRadius: 5,
  maxHeight: "90vh",
  display: "flex",
  flexDirection: "column",
};

const CustomModal = ({ openModal, onClose, title, children }: ModalProps) => {
  const { t } = useTranslation(["common"]);
  return (
    <Modal
      open={openModal}
      onClose={onClose}
      aria-labelledby="modal-title"
      aria-describedby="modal-description"
    >
      <Box sx={style}>
        <Box
          display="flex"
          justifyContent="space-between"
          alignItems="center"
          borderBottom={"1px solid #E0E0E0"}
          pb={4}
          mb={3}
        >
          <Typography id="modal-title" fontSize={30} fontWeight={700}>
            {title}
          </Typography>
          <IconButton onClick={onClose} sx={{ p: 0 }}>
            <CrossIcon width={16} height={16} />
          </IconButton>
        </Box>
        <Box
          sx={{
            flex: 1,
            overflowY: "auto",
            scrollBehavior: "smooth",
            display: "flex",
            flexDirection: "column",
            gap: "24px",
          }}
        >
          {children}
        </Box>
        <Box
          id="modal-button"
          mt={3}
          pt={4}
          borderTop="1px solid #E0E0E0"
          display="flex"
          justifyContent="flex-end"
        >
          <Button
            variant="contained"
            sx={{
              bgcolor: "#B82B4A",
              px: 5,
              py: 1.25,
              borderRadius: "60px",
              fontSize: 14,
              fontWeight: 500,
              textTransform: "capitalize",
              "&:hover": { bgcolor: "#A0263F" },
            }}
            onClick={onClose}
          >
            {t("common:common.button.close")}
          </Button>
        </Box>
      </Box>
    </Modal>
  );
};

export default CustomModal;
