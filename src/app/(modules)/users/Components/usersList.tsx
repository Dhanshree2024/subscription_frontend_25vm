"use client";

import { useState } from "react";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/app/(common)/(components)/(models)/table";
import { Badge } from "@/app/(common)/(components)/(models)/badge";
import { Button } from "@/app/(common)/(components)/(models)/button";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/app/(common)/(components)/(models)/dropdown-menu";
import { Input } from "@/app/(common)/(components)/(models)/input";
import { Checkbox } from "@/app/(common)/(components)/(models)/checkbox";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/app/(common)/(components)/(models)/card";
import { Search, MoreVertical, Edit, Eye, Trash2 } from "lucide-react";
import CommonPagination from "@/app/(common)/(components)/(models)/common-pagination";
import UserModal from "../Modals/AddUser";
import { SortableTableHeader, RegularTableHeader } from "@/app/(common)/(components)/(models)/sortable-table-header";

interface UsersListTableProps {
  data: any[];
  loading: boolean;
  totalPages: number;
  currentPage: number;
  itemsPerPage: number;
  totalItems: number;
  onPageChange: (page: number) => void;
  onItemsPerPageChange: (limit: number) => void;
  onDelete: (userId: number) => void;
}

export default function UsersListTable({
  data,
  loading,
  totalPages,
  currentPage,
  itemsPerPage,
  totalItems,
  onPageChange,
  onItemsPerPageChange,
  onDelete,
}: UsersListTableProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedUsers, setSelectedUsers] = useState<Set<number>>(new Set());
  const [modalMode, setModalMode] = useState<"add" | "edit" | "view">("add");
  const [selectedUser, setSelectedUser] = useState<any>(null);
  const [modalOpen, setModalOpen] = useState(false);

  // Normalize user data
  console.log("data,:",data,);
  const normalizedData = data.map((u) => ({
    ...u,
    userId: u.userId || u.user_id,
    firstName: u.firstName || u.first_name,
    lastName: u.lastName || u.last_name,
    email: u.email || u.users_business_email,
    phoneNumber: u.phoneNumber || u.phone_number,
    branches: u.branches || u.branch || [],
    role_id: u.role_id || u.roleId,
    designation_id: u.designation_id || u.designationId,
    department_id: u.department_id || u.departmentId,
    is_active: u.is_active ?? true,
    is_department_head: u.is_department_head ?? false,
  }));
console.log("normalizedData,:",normalizedData,);
  // Select single user
  const handleSelectUser = (id: number, checked: boolean) => {
    setSelectedUsers((prev) => {
      const updated = new Set(prev);
      checked ? updated.add(id) : updated.delete(id);
      return updated;
    });
  };

  // Select all users
  const handleSelectAll = (checked: boolean) => {
    if (checked) setSelectedUsers(new Set(normalizedData.map((u) => u.userId)));
    else setSelectedUsers(new Set());
  };

  const getSelectionState = (): "all" | "some" | "none" => {
    if (selectedUsers.size === 0) return "none";
    if (selectedUsers.size === normalizedData.length) return "all";
    return "some";
  };

  // Filter data
  const filteredData = normalizedData.filter(
    (u) =>
      u.firstName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.lastName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.email?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Card>
      {/* <CardHeader>
        <CardTitle>User Management</CardTitle>
        <CardDescription>View, edit, and manage user details.</CardDescription>
      </CardHeader> */}

      <CardContent>
        <div className="flex justify-between items-center mb-4 mt-4">
          <div className="relative w-80">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              placeholder="Search users..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 h-10 border-2 border-gray-300 focus:border-blue-500"
            />
          </div>
          <Button
            onClick={() => {
              setSelectedUser(null);
              setModalMode("add");
              setModalOpen(true);
            }}
          >
            + Add User
          </Button>
        </div>

        <div className="border rounded-lg overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-12">
                  <Checkbox
                    checked={getSelectionState() === "all"}
                    indeterminate={getSelectionState() === "some"}
                    onCheckedChange={handleSelectAll}
                  />
                </TableHead>
                <SortableTableHeader sortKey="firstName">First Name</SortableTableHeader>
                <SortableTableHeader sortKey="lastName">Last Name</SortableTableHeader>
                <SortableTableHeader sortKey="email">Email</SortableTableHeader>
                <SortableTableHeader sortKey="role">Role</SortableTableHeader>
                <SortableTableHeader sortKey="status">Status</SortableTableHeader>
                <RegularTableHeader align="right">Actions</RegularTableHeader>
              </TableRow>
            </TableHeader>

            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={7} className="text-center py-4">
                    Loading users...
                  </TableCell>
                </TableRow>
              ) : filteredData.length > 0 ? (
                filteredData.map((user) => (
                    console.log("userId for me:",user),
                  <TableRow key={user.userId}>
                    <TableCell>
                      <Checkbox
                        checked={selectedUsers.has(user.userId)}
                        onCheckedChange={(checked) => handleSelectUser(user.userId, checked as boolean)}
                      />
                    </TableCell>
                    <TableCell>{user.firstName}</TableCell>
                    <TableCell>{user.lastName || "—"}</TableCell>
                    <TableCell>{user.email}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{user.role_id || "User"}</Badge>
                    </TableCell>
                    <TableCell>{user.is_active ? "Active" : "Inactive"}</TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm">
                            <MoreVertical className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>Actions</DropdownMenuLabel>
                          <DropdownMenuItem
                            onClick={() => {
                              setSelectedUser(user.userId);
                              setModalMode("edit");
                              setModalOpen(true);
                            }}
                          >
                            <Edit className="h-4 w-4 mr-2" /> Edit
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() => {
                              setSelectedUser(user.userId);
                              setModalMode("view");
                              setModalOpen(true);
                            }}
                          >
                            <Eye className="h-4 w-4 mr-2" /> View
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() => onDelete(user.userId)}
                            className="text-red-600"
                          >
                            <Trash2 className="h-4 w-4 mr-2" /> Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={7} className="text-center py-4">
                    No users found.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>

        <UserModal
          open={modalOpen}
          userId={selectedUser || null}
          view={modalMode === "view"}
          refreshList={() => {}}
          onOpenChange={(open) => setModalOpen(open)}
        />
      </CardContent>

      <CardFooter>
        <CommonPagination
          currentPage={currentPage}
          totalPages={totalPages}
          itemsPerPage={itemsPerPage}
          totalItems={totalItems}
          onPageChange={onPageChange}
          onItemsPerPageChange={onItemsPerPageChange}
        />
      </CardFooter>
    </Card>
  );
}
