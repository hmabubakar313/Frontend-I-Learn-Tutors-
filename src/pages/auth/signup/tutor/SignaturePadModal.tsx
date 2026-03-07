import {
  Container,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
} from "@mui/material";
import { useCallback, useRef } from "react";
import SignatureCanvas from "react-signature-canvas";
import Button from "@/components/new/Button";

interface SignaturePadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave?: (dataUrl: string) => void;
}

export default function SignaturePadModal({
  isOpen,
  onClose,
  onSave,
}: SignaturePadModalProps) {
  const sigRef = useRef<SignatureCanvas | null>(null);

  function getDataUrl() {
    const sig = sigRef.current;
    if (!sig) return { empty: true, dataUrl: "" };

    const empty = sig.isEmpty();

    const dataUrl = empty ? "" : sig.getTrimmedCanvas().toDataURL("image/png");

    return { empty, dataUrl };
  }

  function handleSave() {
    const { empty, dataUrl } = getDataUrl();
    if (empty) return; // you can show a toast/snackbar here if you want

    if (onSave) {
      onSave(dataUrl);
    }
    onClose();
  }

  const handleClear = useCallback(() => {
    const sig = sigRef.current;
    if (!sig) return;

    sig.clear();
  }, []);

  return (
    <Dialog
      open={isOpen}
      onClose={onClose}
      component={Container}
      maxWidth="sm"
      fullWidth
    >
      <DialogTitle>Add your signature</DialogTitle>
      <DialogContent>
        <SignatureCanvas
          ref={sigRef}
          penColor="black"
          canvasProps={{
            width: 520,
            height: 240,
            style: {
              border: "1px solid #d0d0d0",
              borderRadius: 8,
              width: "100%",
              maxWidth: 500,
              touchAction: "none",
              background: "#fff",
            },
          }}
        />
      </DialogContent>
      <DialogActions>
        <Button label="Save" variant="contained" onClick={handleSave} />
        <Button
          label="Clear"
          variant="outlined"
          sx={{ borderWidth: 1 }}
          onClick={handleClear}
        />
      </DialogActions>
    </Dialog>
  );
}
