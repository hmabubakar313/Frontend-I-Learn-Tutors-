import type { ActionFunctionArgs } from "react-router-dom";
import ILearnApi from "@/api/ILearnApi";
import type { ActionDataOptions } from "@/hooks/useActionSnackbar";
import type { UserDTO } from "@/types/user";

export interface ActionReturn extends ActionDataOptions {
  user: UserDTO;
}

interface LoginErrorReturn {
  detail: {
    error: string;
    message: string;
    success: boolean;
  };
}

const action = async ({ request }: ActionFunctionArgs) => {
  try {
    const data = await request.json();

    const response: ActionReturn = await ILearnApi.post("auth/login", data);

    return {
      error: false,
      message: "Login successful",
      user: response.user,
    };
  } catch (error: unknown) {
    const err = error as LoginErrorReturn;
    return {
      error: true,
      message: err?.detail || "An error occurred during login",
    };
  }
};

export default action;
