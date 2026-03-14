import type { ActionFunctionArgs } from "react-router-dom";
import ILearnApi from "@/api/ILearnApi";

const action = async ({ request }: ActionFunctionArgs) => {
  try {
    const data = await request.json();

    await ILearnApi.post("auth/forgot-password", data);

    return {
      error: false,
      message: "form.responses.forgot_password_success",
    };
  } catch {
    return {
      error: true,
      message: "form.errors.invalid_credentials",
    };
  }
};

export default action;
