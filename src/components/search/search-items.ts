import { BiSolidDashboard } from "react-icons/bi";
import { FaCircleUser, FaUserInjured } from "react-icons/fa6";
import { BsLightningChargeFill } from "react-icons/bs";
import { MdPieChart } from "react-icons/md";
import { SiGoogleanalytics } from "react-icons/si";

export type SearchItemsTypes = {
  name: string;
  href: string;
  icon?: any;
};

export const searchItems: SearchItemsTypes[] = [
  {
    name: "Dashboard",
    href: "/",
    icon: BiSolidDashboard,
  },
  {
    name: "Users",
    href: "/users",
    icon: FaCircleUser,
  },
  {
    name: "Charger",
    href: "/charger",
    icon: BsLightningChargeFill,
  },
  {
    name: "Analytics - Report",
    href: "/analytics",
    icon: MdPieChart,
  },
  {
    name: "Financial",
    href: "/reports/financial",
    icon: SiGoogleanalytics,
  },
  {
    name: "Patient reports",
    href: "/reports/patients",
    icon: FaUserInjured,
  },
];
