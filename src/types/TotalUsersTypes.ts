export type User = {
  name: string;
  email: string;
  phoneNumber?: string;
  image?: string;
  role: "admin" | "user" | "moderator" | "guest";
};

export type TotalUsersTypes = {
  id: string;
  user: User;
  lastLogin: string;
  dateJoined: string;
  status: "active" | "inactive" | "suspended" | "pending" | string;
  createdAt: string;
};

export type UsersPageProps = {
  doctorUsers: TotalUsersTypes[];
  loading: boolean;
  error: string | null;
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  selectedUsers: string[];
  setSelectedUsers: React.Dispatch<React.SetStateAction<string[]>>;
  handleDeleteSingle: (id: string) => void;
  handleDeleteSelected: () => void;
};
