import { type ActionFunction, redirect } from "react-router-dom";
import ILearnApi from "@/api/ILearnApi";

const action: ActionFunction = async ({ request }) => {
  try {
    const data = await request.json();

    const url = new URL(request.url);
    const token = url.searchParams.get("token");
    const email = url.searchParams.get("email");

    if (!token || !email) {
      return redirect("/login");
    }

    const payload = {
      email,
      token,
      new_password: data.password,
      confirm_password: data.confirm_password,
    };

    await ILearnApi.post("auth/reset-password", payload);

    return {
      error: false,
      message: "form.responses.password_reset_success",
    };
  } catch {
    return {
      error: true,
      message: "form.errors.invalid_token",
    };
  }
};

export default action;
