import type { UserResource } from "@clerk/types";

const ROLE_LABELS: Record<string, string> = {
  admin: "role.admin",
  student: "role.student",
  tutor: "role.tutor",
  parent: "role.parent",
  default: "role.member",
};

export function getDisplayName(user?: UserResource | null | undefined): string {
  if (!user) return "Member";

  return user.fullName?.trim() || user.firstName?.trim() || "Member";
}
// UserResource | null | undefined
export function getInitials(user?: UserResource | null | undefined) {
  const displayName = getDisplayName(user);
  if (!displayName || displayName === "User") return "U";

  const parts = displayName.split(" ").filter(Boolean);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();

  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export const getRoleLabel = (user?: UserResource | null | undefined) => {
  const metadata = user?.publicMetadata;

  if (!metadata) return ROLE_LABELS.default;

  let role: string | undefined;

  if (typeof metadata === "string") {
    role = metadata;
  } else if (
    typeof metadata === "object" &&
    metadata !== null &&
    "role" in metadata
  ) {
    const roleValue = (metadata as Record<string, unknown>).role;
    if (typeof roleValue === "string") {
      role = roleValue;
    }
  }

  const key = role?.toLowerCase() ?? "default";
  return ROLE_LABELS[key] ?? ROLE_LABELS.default;
};
