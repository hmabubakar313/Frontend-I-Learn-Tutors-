import type { ActionFunctionArgs } from "react-router-dom";
import ILearnApi from "@/api/ILearnApi";

const action = async ({ request }: ActionFunctionArgs) => {
  try {
    const data = await request.json();

    await ILearnApi.post("auth/forgot-password", data);

    return {
      error: false,
      message: "Password reset email sent successfully",
    };
  } catch (error) {
    return {
      error: true,
      message: (error as Error).message || "Something went wrong",
    };
  }
};

export default action;
