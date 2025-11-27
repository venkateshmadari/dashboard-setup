// src/pages/UsersPage.tsx
import React, { useMemo } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Checkbox } from "@/components/ui/checkbox";
import { MoreHorizontal, Trash2 } from "lucide-react";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import TableSkeleton from "@/components/loaders/TableSkeleton";
import ErrorBlock from "@/components/ErrorBlock";
import PaginationComponent from "@/components/PaginationComponent";
import { capitalizeFirstLetter } from "@/lib/capitalizeFirstLetter";
import formatDate from "@/lib/formatDate";
import { getRoleBadgeVariant, getStatusVariant } from "@/lib/statusVarianrts";
import { TotalUsersTypes, UsersPageProps } from "@/types/TotalUsersTypes";

const UsersPage: React.FC<UsersPageProps> = ({
  doctorUsers,
  loading,
  error,
  currentPage,
  totalPages,
  onPageChange,
  selectedUsers = [],
  setSelectedUsers,
  handleDeleteSingle,
  handleDeleteSelected,
}) => {
  const allSelected = useMemo(
    () =>
      doctorUsers?.length > 0 && selectedUsers?.length === doctorUsers?.length,
    [doctorUsers?.length, selectedUsers?.length]
  );

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedUsers(doctorUsers.map((user) => user.id));
    } else {
      setSelectedUsers([]);
    }
  };

  const handleSelectUser = (id: string, checked: boolean) => {
    if (checked) {
      setSelectedUsers((prev) => [...prev, id]);
    } else {
      setSelectedUsers((prev) => prev.filter((userId) => userId !== id));
    }
  };

  return (
    <Card className="w-full space-y-4 bg-background">
      <CardContent>
        {loading ? (
          <TableSkeleton />
        ) : error ? (
          <ErrorBlock error={error} />
        ) : doctorUsers.length > 0 ? (
          <div className="overflow-x-auto -webkit-overflow-scrolling-touch">
            <Table className="min-w-[900px]">
              <TableHeader>
                <TableRow>
                  <TableHead className="w-8 sticky left-0 bg-background z-10">
                    <Checkbox
                      checked={allSelected}
                      onCheckedChange={(checked) =>
                        handleSelectAll(checked as boolean)
                      }
                      className="cursor-pointer"
                    />
                  </TableHead>

                  <TableHead className="min-w-[200px] uppercase">
                    User
                  </TableHead>
                  <TableHead className="min-w-[120px] uppercase">
                    Phone
                  </TableHead>
                  <TableHead className="min-w-[100px] uppercase">
                    Role
                  </TableHead>
                  <TableHead className="min-w-[150px] uppercase">
                    Last Login
                  </TableHead>
                  <TableHead className="min-w-[100px] uppercase">
                    Status
                  </TableHead>
                  <TableHead className="min-w-[120px] uppercase">
                    Joined
                  </TableHead>

                  <TableHead className="w-12">
                    {selectedUsers.length > 0 && (
                      <div
                        onClick={handleDeleteSelected}
                        className="inline-flex items-center gap-1 rounded-full text-rose-500 cursor-pointer p-1 hover:bg-rose-50"
                        title="Delete selected users"
                      >
                        {selectedUsers.length}
                        <Trash2 size={15} />
                      </div>
                    )}
                  </TableHead>
                </TableRow>
              </TableHeader>

              <TableBody>
                {doctorUsers.map((user: TotalUsersTypes) => (
                  <TableRow key={user.id}>
                    <TableCell className="sticky left-0 bg-background z-10">
                      <Checkbox
                        checked={selectedUsers.includes(user.id)}
                        onCheckedChange={(checked) =>
                          handleSelectUser(user.id, checked as boolean)
                        }
                        className="cursor-pointer"
                      />
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar className="h-8 w-8">
                          <AvatarImage
                            src={user.user.image || undefined}
                            alt={user.user.name}
                            className="object-cover"
                          />
                          <AvatarFallback className="text-xs uppercase bg-primary text-primary-foreground">
                            {user.user.name.slice(0, 2).toUpperCase()}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex flex-col">
                          <span className="font-medium text-sm">
                            {capitalizeFirstLetter(user.user.name)}
                          </span>
                          <span className="text-xs text-muted-foreground">
                            {user.user.email}
                          </span>
                        </div>
                      </div>
                    </TableCell>

                    <TableCell className="text-sm">
                      {user.user.phoneNumber || (
                        <span className="text-muted-foreground">No phone</span>
                      )}
                    </TableCell>

                    <TableCell>
                      <Badge
                        variant={getRoleBadgeVariant(user.user.role)}
                        className="capitalize"
                      >
                        {user.user.role}
                      </Badge>
                    </TableCell>

                    <TableCell>
                      {user.lastLogin} <br />
                      <span className="text-xs text-muted-foreground">
                        {formatDate(user.dateJoined)}
                      </span>
                    </TableCell>

                    <TableCell>
                      <Badge
                        variant={getStatusVariant(user.status)}
                        className="capitalize"
                      >
                        {user.status}
                      </Badge>
                    </TableCell>

                    {/* ---------- JOINED DATE ---------- */}
                    <TableCell className="text-sm text-muted-foreground">
                      {formatDate(user.createdAt)}
                    </TableCell>

                    {/* ---------- ACTIONS (sticky) ---------- */}
                    <TableCell className="sticky right-0 bg-background z-10">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button
                            variant="ghost"
                            className="h-8 w-8 p-0 cursor-pointer"
                          >
                            <span className="sr-only">Open menu</span>
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem
                            onClick={() => handleDeleteSingle(user.id)}
                            className="text-red-600 cursor-pointer font-medium"
                          >
                            <Trash2 className="mr-2 h-4 w-4 text-red-600" />
                            Delete User
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        ) : (
          <div className="flex min-h-52 flex-col items-center justify-center">
            <p className="text-2xl font-semibold text-title">Oops!</p>
            <p className="text-center text-muted-foreground">No users found</p>
          </div>
        )}
      </CardContent>

      <CardFooter className="-mt-3 flex items-center justify-end">
        {totalPages > 1 && (
          <PaginationComponent
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={onPageChange}
          />
        )}
      </CardFooter>
    </Card>
  );
};

export default UsersPage;
