import type { ActionFunctionArgs } from "react-router-dom";
import ILearnApi from "@/api/ILearnApi";

const action = async ({ request }: ActionFunctionArgs) => {
  try {
    const data = await request.json();

    await ILearnApi.post("auth/login", data);

    return {
      error: false,
      message: "Login successful",
    };
  } catch (error) {
    return {
      error: true,
      message: (error as Error).message || "Login failed",
    };
  }
};

export default action;
