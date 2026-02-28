"use client";
import { Input } from "@/components/ui/input";
import { useDebounce } from "@/hooks/useDebounce";
import { Search, Trash2 } from "lucide-react";
import React, { useState } from "react";
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { useRouter } from "next/navigation";
import { useDeleteJobMutation, useGetAllJobsQuery } from "@/redux/api/JobApi";
import { Pagination } from "./Pagination";
import { useToast } from "@/hooks/use-toast";

export default function AdminDashboardClient() {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchValue, setSearchValue] = useState("");
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedJobId, setSelectedJobId] = useState<string | null>(null);
  const [selectedJobTitle, setSelectedJobTitle] = useState<string>("");
  const router = useRouter();
  const { toast } = useToast();

  // Use the delete mutation
  const [deleteJob, { isLoading: isDeleting }] = useDeleteJobMutation();

  const debounceValue = useDebounce(searchValue, 1000);

  const { data, isLoading, isFetching, refetch } = useGetAllJobsQuery({
    searchTerm: debounceValue,
    page: currentPage,
    limit: 10,
  });

  const jobs = data?.data;
  console.log("Fetched jobs:", jobs);

  const openDeleteDialog = (id: string, title: string) => {
    setSelectedJobId(id);
    setSelectedJobTitle(title);
    setDeleteDialogOpen(true);
  };

  const handleDelete = async () => {
    if (!selectedJobId) return;

    try {
      await deleteJob(selectedJobId).unwrap();
      toast({
        title: "Success",
        description: `Job "${selectedJobTitle}" has been deleted successfully.`,
      });
      refetch();
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to delete job. Please try again.",
        variant: "destructive",
      });
    } finally {
      setDeleteDialogOpen(false);
      setSelectedJobId(null);
      setSelectedJobTitle("");
    }
  };

  return (
    <div className="min-h-screen">
      <div className="mx-auto">
        {/* Search*/}
        <div className="mb-5 bg-white rounded-xl  flex flex-col md:flex-row gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search by title, company, location, or category..."
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        <div className="w-full overflow-x-auto bg-white rounded-lg">
          <Table className="min-w-[800px]">
            <TableHeader className="bg-[#EDF0F3]">
              <TableRow>
                <TableHead>Job Title</TableHead>
                <TableHead>Company</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Posted</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {isLoading || isFetching ? (
                <TableRow>
                  <TableCell colSpan={6} className="py-8">
                    <div className="flex items-center justify-center w-full">
                      <Spinner />
                    </div>
                  </TableCell>
                </TableRow>
              ) : (data?.data || data || []).length > 0 ? (
                (data?.data || data || []).map((job: any) => (
                  <TableRow key={job.id} className="hover:bg-muted/50">
                    <TableCell className="font-medium">{job.title}</TableCell>
                    <TableCell>{job.company}</TableCell>
                    <TableCell>{job.category}</TableCell>
                    <TableCell>{job.location}</TableCell>
                    <TableCell>
                      {new Date(job.createdAt).toLocaleDateString()}
                    </TableCell>

                    <TableCell>
                      <div className="flex justify-center gap-1">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-red-600 hover:text-red-700 hover:bg-red-50"
                          onClick={() => openDeleteDialog(job.id, job.title)}
                          title="Delete Job"
                          disabled={isFetching || isDeleting}
                        >
                          <Trash2 className="size-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={6}
                    className="text-center py-8 text-muted-foreground"
                  >
                    No jobs found
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>

        <div className="mt-6">
          <Pagination
            currentPage={currentPage}
            totalPages={data?.meta?.totalPages || 1}
            onPageChange={(page) => setCurrentPage(page)}
          />
        </div>
      </div>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogTitle>Delete Job</AlertDialogTitle>
          <AlertDialogDescription>
            Are you sure you want to delete the job "
            <span className="font-semibold text-foreground">
              {selectedJobTitle}
            </span>
            "? This action cannot be undone.
          </AlertDialogDescription>
          <div className="flex justify-end gap-2 mt-4">
            <AlertDialogCancel disabled={isDeleting}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              disabled={isDeleting}
              className="bg-red-600 hover:bg-red-700"
            >
              {isDeleting ? "Deleting..." : "Delete"}
            </AlertDialogAction>
          </div>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
