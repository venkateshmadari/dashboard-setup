import { BiSolidMessageSquareDetail } from "react-icons/bi";
import { BiSolidDashboard } from "react-icons/bi";
import { FaCircleUser } from "react-icons/fa6";
import { BsLightningChargeFill } from "react-icons/bs";
import { MdPieChart } from "react-icons/md";

export const navItems = [
  {
    title: "Dashboard",
    href: "/",
    icon: BiSolidDashboard,
  },
  {
    title: "Users",
    href: "/users",
    icon: FaCircleUser,
  },
  {
    title: "Charger",
    href: "/charger",
    icon: BsLightningChargeFill,
  },
  {
    title: "Analytics",
    href: "/analytics",
    icon: MdPieChart,
  },
  {
    title: "Reports",
    href: "/reports",
    icon: BiSolidMessageSquareDetail,
    dropdownItems: [
      { title: "Analytics", href: "/reports/analytics" },
      { title: "Financial", href: "/reports/financial" },
      { title: "Patient Reports", href: "/reports/patients" },
    ],
  },
];
