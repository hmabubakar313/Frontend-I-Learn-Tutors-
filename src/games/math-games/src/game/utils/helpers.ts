import toast from "react-hot-toast";

export function handleApiError(error: any, defaultMessage?: string) {
	let message = defaultMessage || "Something went wrong, Please try again later!.";
	if (error.error || error.message) {
		message = error.error || error.message;
	}
	toast.error(message);
	return message;
}
