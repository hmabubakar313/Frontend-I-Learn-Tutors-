import type { ActionFunctionArgs } from "react-router-dom";
import ILearnApi from "@/api/ILearnApi";
import type { ActionDataOptions } from "@/hooks/useActionSnackbar";
import type { UserDTO } from "@/types/user";

export interface ActionReturn extends ActionDataOptions {
  user: UserDTO;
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
  } catch (error) {
    return {
      error: true,
      message: (error as Error).message || "Login failed",
    };
  }
};

export default action;
