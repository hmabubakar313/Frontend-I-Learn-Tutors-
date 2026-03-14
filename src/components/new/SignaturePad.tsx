import type React from "react";
import { useCallback, useMemo, useRef } from "react";
import SignatureCanvas from "react-signature-canvas";

export type SignaturePadValue = {
  dataUrl: string; // PNG base64
  isEmpty: boolean;
};

type Props = {
  value?: string | null; // existing signature dataUrl (optional)
  onChange: (value: SignaturePadValue) => void;

  width?: number;
  height?: number;
  disabled?: boolean;

  // styling hooks
  className?: string;
  style?: React.CSSProperties;
};

export default function SignaturePad({
  value,
  onChange,
  width = 520,
  height = 180,
  disabled = false,
  className,
  style,
}: Props) {
  const sigRef = useRef<SignatureCanvas | null>(null);

  const canvasProps = useMemo(
    () => ({
      width,
      height,
      style: {
        border: "1px solid #d0d0d0",
        borderRadius: 8,
        width: "100%",
        maxWidth: width,
        touchAction: "none", // IMPORTANT for mobile scrolling issues
        background: "#fff",
        ...(style ?? {}),
      } as React.CSSProperties,
    }),
    [width, height, style],
  );

  const emit = useCallback(() => {
    const sig = sigRef.current;
    if (!sig) return;

    const empty = sig.isEmpty();
    const dataUrl = empty ? "" : sig.getTrimmedCanvas().toDataURL("image/png");
    onChange({ dataUrl, isEmpty: empty });
  }, [onChange]);

  const clear = useCallback(() => {
    const sig = sigRef.current;
    if (!sig) return;

    sig.clear();
    onChange({ dataUrl: "", isEmpty: true });
  }, [onChange]);

  // When user finishes drawing, emit value
  const onEnd = useCallback(() => {
    // emit();
  }, [emit]);

  return (
    <div className={className}>
      <SignatureCanvas
        ref={(instance) => {
          sigRef.current = instance;
          // If you want to "load" an existing signature:
          // NOTE: SignatureCanvas can load fromDataURL
          if (instance && value) {
            try {
              instance.fromDataURL(value);
            } catch {
              // ignore invalid dataUrl
            }
          }
        }}
        penColor="black"
        canvasProps={canvasProps}
        onEnd={onEnd}
        // react-signature-canvas doesn't have a native disabled prop;
        // you can just block pointer events via style if disabled:
        // (we do it below)
      />

      <div
        style={{ display: "flex", gap: 8, marginTop: 10, alignItems: "center" }}
      >
        <button
          type="button"
          onClick={clear}
          disabled={disabled}
          style={{ padding: "8px 12px" }}
        >
          Clear
        </button>

        <button
          type="button"
          onClick={emit}
          disabled={disabled}
          style={{ padding: "8px 12px" }}
        >
          Save
        </button>

        {disabled && (
          <span style={{ fontSize: 12, opacity: 0.7 }}>Disabled</span>
        )}
      </div>

      {/* Disable interaction (optional) */}
      {disabled && (
        <div
          style={{
            position: "relative",
            marginTop: -height - 48, // quick overlay; you can do cleaner layout if you want
            height: height + 48,
            pointerEvents: "none",
          }}
        />
      )}
    </div>
  );
}
