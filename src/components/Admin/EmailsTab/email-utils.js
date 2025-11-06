// ---------------------- Helpers / Small components ----------------------
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";

export function RichTextEditor({ value, onChange }) {
  const modules = {
    toolbar: [
      [{ header: [1, 2, 3, false] }],
      ["bold", "italic", "underline", "strike"],
      [{ color: [] }, { background: [] }],
      [{ list: "ordered" }, { list: "bullet" }],
      ["link", "image"],
      ["clean"],
    ],
  };

  const formats = [
    "header",
    "bold",
    "italic",
    "underline",
    "strike",
    "color",
    "background",
    "list",
    "bullet",
    "link",
    "image",
  ];

  return (
    <ReactQuill
      theme="snow"
      value={value}
      onChange={onChange}
      modules={modules}
      formats={formats}
    />
  );
}

export function buildFullEmailHtml(bannerText, bodyHtml, senderName, subject) {
  // Basic header and footer with inline styles suited for email clients.
  const header = `
    <tr>
      <td align="center" style="background:#f9fafb; padding:20px;">
        <table role="presentation" cellspacing="0" cellpadding="0" border="0" align="center">
          <tr>
            <td style="padding-right:10px;">
              <img src="https://www.ilearn-tutor.com/ilearn-tutors-logo.png" alt="I Learn Tutors Logo" style="height:60px; display:block;" />
            </td>
            <td style="vertical-align:middle;">
              <h1 style="font-size:24px; font-weight:bold; margin:0; color:#0f5132; font-family: Arial, sans-serif;">I Learn Tutors</h1>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  `;

  const banner = bannerText
    ? `
    <tr>
      <td align="center" style="background:linear-gradient(90deg,#16a34a,#0d9488); padding:25px;">
        <h1 style="margin:0; font-size:24px; color:#ffffff; font-weight:bold;">${escapeHtml(
          bannerText,
        )}</h1>
      </td>
    </tr>
  `
    : "";

  const footer = `
    <tr>
      <td align="center" style="background:#f9fafb; padding:20px; font-size:13px; color:#666;">
        <p style="margin:0 0 10px 0;">© ${new Date().getFullYear()} I Learn Tutors. All rights reserved.</p>
        <p style="margin:0 0 8px 0; font-size:14px;">Follow us for updates:</p>
        <table role="presentation" cellspacing="0" cellpadding="8" border="0" align="center">
          <tr>
            <td><a href="#" target="_blank"><img src="https://cdn-icons-png.flaticon.com/512/2111/2111463.png" alt="Instagram" width="28" height="28" style="display:block;" /></a></td>
            <td><a href="#" target="_blank"><img src="https://cdn-icons-png.flaticon.com/512/1384/1384060.png" alt="YouTube" width="28" height="28" style="display:block;" /></a></td>
            <td><a href="#" target="_blank"><img src="https://cdn-icons-png.flaticon.com/512/733/733547.png" alt="Facebook" width="28" height="28" style="display:block;" /></a></td>
            <td><a href="#" target="_blank"><img src="https://cdn-icons-png.flaticon.com/512/3046/3046121.png" alt="TikTok" width="28" height="28" style="display:block;" /></a></td>
            <td><a href="#" target="_blank"><img src="https://cdn-icons-png.flaticon.com/512/733/733579.png" alt="Twitter" width="28" height="28" style="display:block;" /></a></td>
          </tr>
        </table>
      </td>
    </tr>
  `;

  // Compose the full HTML document (suitable for sending as email body)
  const full = `<!DOCTYPE html>
  <html>
    <head>
      <meta charset="UTF-8" />
      <title>${escapeHtml(subject || "")}</title>
    </head>
    <body style="margin:0; padding:0; font-family:Arial, sans-serif; background-color:#f4f6f8; color:#333;">
      <table role="presentation" cellspacing="0" cellpadding="0" border="0" align="center" width="100%">
        <tr>
          <td align="center" style="padding:30px 15px;">
            <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="600" style="background:#ffffff; border-radius:12px; overflow:hidden; box-shadow:0 4px 12px rgba(0,0,0,0.08);">
              ${header}
              ${banner}
              <tr>
                <td style="padding:30px;">
                  ${bodyHtml}
                </td>
              </tr>
              ${footer}
            </table>
          </td>
        </tr>
      </table>
    </body>
  </html>`;

  return full;
}

function escapeHtml(unsafe) {
  return unsafe
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}