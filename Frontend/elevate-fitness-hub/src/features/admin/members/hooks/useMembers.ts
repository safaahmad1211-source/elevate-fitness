import { useCallback, useEffect, useMemo, useState, type FormEvent } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "@/components/ui/sonner";
import { getErrorMessage } from "@/lib/api/apiClient";
import { queryKeys } from "@/lib/queryKeys";
import {
  createMember,
  deleteMember,
  getMembers,
  updateMember,
} from "../api/membersApi";
import { getMembersStats } from "../utils/member.utils";
import type {
  Member,
  MemberFormData,
  MemberFormErrors,
  MemberStatusFilter,
} from "../types/member.types";
import { initialMemberFormData } from "../types/member.types";
import { memberFormSchema } from "../types/member.schemas";

export function useMembers() {
  const pageSize = 10;
  const queryClient = useQueryClient();

  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<MemberFormErrors>({});

  const [search, setSearch] = useState<string>("");
  const [debouncedSearch, setDebouncedSearch] = useState<string>("");
  const [filterStatus, setFilterStatus] = useState<MemberStatusFilter>("All");
  const [currentPage, setCurrentPage] = useState<number>(1);

  const [showModal, setShowModal] = useState<boolean>(false);
  const [editingMember, setEditingMember] = useState<Member | null>(null);
  const [formData, setFormData] = useState<MemberFormData>(initialMemberFormData);
  const [memberPendingDelete, setMemberPendingDelete] = useState<Member | null>(null);
  const [deletingMemberId, setDeletingMemberId] = useState<number | null>(null);

  const membersQuery = useQuery({
    queryKey: queryKeys.admin.members.list({
      search: debouncedSearch,
      status: filterStatus,
      page: currentPage,
      perPage: pageSize,
    }),
    queryFn: () =>
      getMembers({
        search: debouncedSearch,
        status: filterStatus,
        page: currentPage,
        per_page: pageSize,
      }),
    placeholderData: (previousData) => previousData,
  });

  const createMemberMutation = useMutation({
    mutationFn: createMember,
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: queryKeys.admin.members.all,
      });
      toast.success("Member created successfully");
    },
  });

  const updateMemberMutation = useMutation({
    mutationFn: ({ memberId, data }: { memberId: number; data: MemberFormData }) =>
      updateMember(memberId, data),
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: queryKeys.admin.members.all,
      });
      toast.success("Member updated successfully");
    },
  });

  const deleteMemberMutation = useMutation({
    mutationFn: deleteMember,
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: queryKeys.admin.members.all,
      });
      toast.success("Member deleted successfully");
    },
  });

  const members = useMemo(() => membersQuery.data?.data ?? [], [membersQuery.data?.data]);

  const resetFormState = useCallback(() => {
    setFormData(initialMemberFormData);
    setEditingMember(null);
    setFieldErrors({});
  }, []);

  const closeModal = useCallback(() => {
    setShowModal(false);
    resetFormState();
  }, [resetFormState]);

  const openAddModal = useCallback(() => {
    setError(null);
    resetFormState();
    setShowModal(true);
  }, [resetFormState]);

  const openEditModal = useCallback((member: Member) => {
    setError(null);
    setFieldErrors({});
    setEditingMember(member);
    setFormData({
      full_name: member.full_name,
      email: member.email,
      phone: member.phone ?? "",
      birth_date: member.birth_date ?? "",
      gender: member.gender ?? "",
      status: member.status ?? "active",
    });
    setShowModal(true);
  }, []);

  const handleInputChange = useCallback((field: keyof MemberFormData, value: string) => {
    setFieldErrors((previous) => {
      if (!previous[field]) {
        return previous;
      }

      return {
        ...previous,
        [field]: undefined,
      };
    });

    setError(null);

    setFormData((previous) => ({
      ...previous,
      [field]: value,
    }));
  }, []);

  const handleSaveMember = useCallback(
    async (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();

      setError(null);
      setFieldErrors({});

      const validation = memberFormSchema.safeParse(formData);

      if (!validation.success) {
        const nextFieldErrors: MemberFormErrors = {};

        for (const issue of validation.error.issues) {
          const field = issue.path[0] as keyof MemberFormData;
          if (field && !nextFieldErrors[field]) {
            nextFieldErrors[field] = issue.message;
          }
        }

        setFieldErrors(nextFieldErrors);
        setError("Please fix the highlighted fields and try again.");
        return;
      }

      try {
        const validatedFormData: MemberFormData = {
          full_name: validation.data.full_name ?? "",
          email: validation.data.email ?? "",
          phone: validation.data.phone ?? "",
          birth_date: validation.data.birth_date ?? "",
          gender: validation.data.gender ?? "",
          status: validation.data.status ?? "active",
        };

        if (editingMember) {
          await updateMemberMutation.mutateAsync({
            memberId: editingMember.id,
            data: validatedFormData,
          });
        } else {
          await createMemberMutation.mutateAsync(validatedFormData);
        }

        closeModal();
      } catch (saveError) {
        const message = getErrorMessage(saveError);
        setError(message);
        toast.error(message);
      }
    },
    [
      closeModal,
      createMemberMutation,
      editingMember,
      formData,
      updateMemberMutation,
    ]
  );

  const openDeleteDialog = useCallback((member: Member) => {
    setError(null);
    setMemberPendingDelete(member);
  }, []);

  const closeDeleteDialog = useCallback(() => {
    if (deleteMemberMutation.isPending) {
      return;
    }

    setMemberPendingDelete(null);
  }, [deleteMemberMutation.isPending]);

  const handleDeleteMember = useCallback(async () => {
    if (!memberPendingDelete) {
      return;
    }

    try {
      setError(null);
      setDeletingMemberId(memberPendingDelete.id);
      await deleteMemberMutation.mutateAsync(memberPendingDelete.id);
      setMemberPendingDelete(null);
    } catch (deleteError) {
      const message = getErrorMessage(deleteError);
      setError(message);
      toast.error(message);
    } finally {
      setDeletingMemberId(null);
    }
  }, [deleteMemberMutation, memberPendingDelete]);

  const totalFilteredMembers = membersQuery.data?.total ?? 0;
  const totalPages = Math.max(1, membersQuery.data?.last_page ?? 1);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setDebouncedSearch(search);
    }, 350);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [search]);

  useEffect(() => {
    setCurrentPage(1);
  }, [debouncedSearch, filterStatus]);

  const paginatedMembers = members;

  const goToPage = useCallback(
    (page: number) => {
      const safePage = Math.min(Math.max(page, 1), totalPages);
      setCurrentPage(safePage);
    },
    [totalPages]
  );

  const goToNextPage = useCallback(() => {
    goToPage(currentPage + 1);
  }, [currentPage, goToPage]);

  const goToPreviousPage = useCallback(() => {
    goToPage(currentPage - 1);
  }, [currentPage, goToPage]);

  const stats = useMemo(
    () => ({
      ...getMembersStats(members),
      totalMembers: totalFilteredMembers,
    }),
    [members, totalFilteredMembers]
  );

  const isInitialTableLoad =
    membersQuery.isPending && membersQuery.data === undefined;
  const isTableRefetching =
    membersQuery.isFetching && membersQuery.data !== undefined;
  const submitting = createMemberMutation.isPending || updateMemberMutation.isPending;
  const queryErrorMessage = membersQuery.error ? getErrorMessage(membersQuery.error) : null;
  const effectiveError = error ?? queryErrorMessage;
  const { refetch } = membersQuery;

  const loadMembers = useCallback(async () => {
    await refetch();
  }, [refetch]);

  return {
    members,
    paginatedMembers,
    isInitialTableLoad,
    isTableRefetching,
    error: effectiveError,
    fieldErrors,
    search,
    setSearch,
    filterStatus,
    setFilterStatus,
    showModal,
    editingMember,
    formData,
    memberPendingDelete,
    submitting,
    deletingMemberId,
    openAddModal,
    openEditModal,
    closeModal,
    handleInputChange,
    handleSaveMember,
    openDeleteDialog,
    closeDeleteDialog,
    handleDeleteMember,
    stats,
    loadMembers,
    currentPage,
    pageSize,
    totalPages,
    totalFilteredMembers,
    hasNextPage: currentPage < totalPages,
    hasPreviousPage: currentPage > 1,
    goToPage,
    goToNextPage,
    goToPreviousPage,
  };
}
