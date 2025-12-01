import { Paper } from "@mui/material";
import { useCallback } from "react";
import { useDropzone } from "react-dropzone";

export default function StudentVerification() {
  const onDrop = useCallback((acceptedFiles) => {
    console.log("files", acceptedFiles);
    // Do something with the files
  }, []);
  const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop });
  const { ref, ...rootProps } = getRootProps();

  return (
    <div>
      <div ref={ref}>
        <Paper
          {...rootProps}
          sx={{ p: 6, border: `1px ${isDragActive ? "dashed" : "solid"} #000` }}
        >
          <input {...getInputProps()} />
          <p>Drag 'n' drop some files here, or click to select files</p>
        </Paper>
      </div>
    </div>
  );
}
