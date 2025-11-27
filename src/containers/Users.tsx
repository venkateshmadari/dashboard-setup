import React, { useState, useMemo, ReactNode } from "react";
import UsersPage from "@/pages/UsersPage";
import { TotalUsersTypes } from "@/types/TotalUsersTypes";
import { FaChartPie, FaCircleUser } from "react-icons/fa6";
import { SiGoogleanalytics } from "react-icons/si";
import { RiBubbleChartFill } from "react-icons/ri";
import UserStatsCarousel from "@/components/dashboard/UserStatsCarousel";

const dummyUsers: TotalUsersTypes[] = [
  {
    id: "1",
    user: {
      name: "john doe",
      email: "john@example.com",
      phoneNumber: "+1 555-0101",
      image: "https://i.pravatar.cc/150?img=1",
      role: "admin",
    },
    lastLogin: "10:00 AM",
    dateJoined: "2025-10-20",
    status: "active",
    createdAt: "2025-10-15T08:12:00Z",
  },
  {
    id: "2",
    user: {
      name: "mary jones",
      email: "mary@example.com",
      phoneNumber: "+1 555-0202",
      image: "https://i.pravatar.cc/150?img=3",
      role: "user",
    },
    lastLogin: "02:30 PM",
    dateJoined: "2025-10-21",
    status: "active",
    createdAt: "2025-10-16T14:45:00Z",
  },
  {
    id: "3",
    user: {
      name: "sam wilson",
      email: "sam@example.com",
      image: "https://i.pravatar.cc/150?img=5",
      role: "moderator",
    },
    lastLogin: "09:15 AM",
    dateJoined: "2025-10-22",
    status: "suspended",
    createdAt: "2025-10-17T09:00:00Z",
  },
  {
    id: "4",
    user: {
      name: "alice brown",
      email: "alice@example.com",
      phoneNumber: "+1 555-0404",
      image: "https://i.pravatar.cc/150?img=7",
      role: "user",
    },
    lastLogin: "11:45 AM",
    dateJoined: "2025-10-23",
    status: "pending",
    createdAt: "2025-10-18T11:30:00Z",
  },
  {
    id: "5",
    user: {
      name: "bob garcia",
      email: "bob@example.com",
      image: "https://i.pravatar.cc/150?img=8",
      role: "guest",
    },
    lastLogin: "03:20 PM",
    dateJoined: "2025-10-24",
    status: "inactive",
    createdAt: "2025-10-19T15:10:00Z",
  },
];

const PAGE_SIZE = 10;

const Users = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedUsers, setSelectedUsers] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const totalPages = Math.ceil(dummyUsers.length / PAGE_SIZE);

  const handleDeleteSingle = (id: string) => {
    console.log(id);
  };

  const handleDeleteSelected = () => {
    if (selectedUsers.length === 0) return;
    console.log(selectedUsers);
  };

  const usersStatsData = [
    {
      id: 1,
      icon: <FaCircleUser size={26} className="text-primary" />,
      count: "1,45,000",
      title: "Total account balance",
    },
    {
      id: 2,
      icon: <SiGoogleanalytics size={26} className="text-secondary" />,
      count: "33,999",
      title: "Recent added users",
    },
    {
      id: 3,
      icon: <RiBubbleChartFill size={26} className="text-purpleShade" />,
      count: "51,230",
      title: "Recent expenses",
    },
    {
      id: 4,
      icon: <FaChartPie size={26} className="text-third " />,
      count: "55",
      title: "Digital visualization",
    },
  ];

  return (
    <>
      <UserStatsCarousel usersStatsData={usersStatsData} />
      <UsersPage
        doctorUsers={dummyUsers}
        loading={loading}
        error={error}
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
        selectedUsers={selectedUsers}
        setSelectedUsers={setSelectedUsers}
        handleDeleteSingle={handleDeleteSingle}
        handleDeleteSelected={handleDeleteSelected}
      />
    </>
  );
};

export default Users;
