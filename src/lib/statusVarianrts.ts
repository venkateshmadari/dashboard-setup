export const getStatusVariant = (status: string) => {
  switch (status.toLowerCase()) {
    case "active":
      return "default";
    case "pending":
      return "secondary";
    case "suspended":
    case "inactive":
      return "destructive";
    default:
      return "outline";
  }
};

export const getRoleBadgeVariant = (role: string) => {
  switch (role.toLowerCase()) {
    case "admin":
      return "destructive";
    case "moderator":
      return "secondary";
    case "guest":
      return "outline";
    default:
      return "default";
  }
};
