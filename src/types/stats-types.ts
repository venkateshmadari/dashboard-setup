import { ReactNode } from "react";

export interface UserStat {
  id: number;
  icon: ReactNode;
  count: string;
  title: string;
}

export type UserCardProps = UserStat[];
