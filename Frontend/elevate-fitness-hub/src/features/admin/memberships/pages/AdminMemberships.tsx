import { useEffect, useState } from "react";
import { Pencil, Plus, RefreshCw, Trash2, X } from "lucide-react";
import {
  createAdminMembership,
  deleteAdminMembership,
  getAdminMemberships,
  updateAdminMembership,
} from "../services/adminMembershipsApi";
import {
  getMembershipMemberOptions,
  getMembershipPlanOptions,
  MembershipMemberOption,
} from "../services/adminMembershipOptionsApi";
import { Membership, MembershipStatus } from "../types";
import { MembershipPlan } from "@/features/admin/plans/types";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export default function AdminMemberships() {
  const [items, setItems] = useState<Membership[]>([]);
  const [members, setMembers] = useState<MembershipMemberOption[]>([]);
  const [plans, setPlans] = useState<MembershipPlan[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [updating, setUpdating] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [open, setOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [editingMembershipId, setEditingMembershipId] = useState<number | null>(null);
  const [deleteTargetId, setDeleteTargetId] = useState<number | null>(null);

  const [form, setForm] = useState({
    user_id: "",
    membership_plan_id: "",
    status: "active",
    start_date: "",
    end_date: "",
    auto_renew: false,
  });
  const [editForm, setEditForm] = useState({
    user_id: "",
    membership_plan_id: "",
    status: "active" as MembershipStatus,
    start_date: "",
    end_date: "",
    auto_renew: false,
  });

  async function loadAll() {
    try {
      setLoading(true);
      setError("");
      setSuccessMessage("");

      const [memberships, memberOptions, planOptions] = await Promise.all([
        getAdminMemberships(),
        getMembershipMemberOptions(),
        getMembershipPlanOptions(),
      ]);

      setItems(memberships);
      setMembers(memberOptions);
      setPlans(planOptions);
    } catch (err) {
      setError("Failed to load memberships.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadAll();
  }, []);

  function getMemberName(item: Membership) {
    if (!item.user) return `User #${item.user_id}`;
    const full =
      `${item.user.first_name ?? ""} ${item.user.last_name ?? ""}`.trim();
    return full || item.user.email || `User #${item.user_id}`;
  }

  function formatDate(value: string) {
    return value.split("T")[0];
  }

  async function handleCreate() {
    try {
      setSaving(true);

      await createAdminMembership({
        user_id: Number(form.user_id),
        membership_plan_id: Number(form.membership_plan_id),
        status: form.status as MembershipStatus,
        start_date: form.start_date,
        end_date: form.end_date,
        auto_renew: form.auto_renew,
      });

      setOpen(false);

      setForm({
        user_id: "",
        membership_plan_id: "",
        status: "active",
        start_date: "",
        end_date: "",
        auto_renew: false,
      });

      await loadAll();
      setSuccessMessage("Membership created successfully.");
    } catch (err) {
      console.error(err);
      alert("Failed to create membership.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    if (deleteTargetId === null) return;
    try {
      setDeleting(true);
      await deleteAdminMembership(deleteTargetId);
      setDeleteTargetId(null);
      await loadAll();
      setSuccessMessage("Membership deleted successfully.");
    } catch (err) {
      console.error(err);
      alert("Failed to delete membership.");
    } finally {
      setDeleting(false);
    }
  }

  function openEditModal(item: Membership) {
    setEditingMembershipId(item.id);
    setEditForm({
      user_id: String(item.user_id),
      membership_plan_id: String(item.membership_plan_id),
      status: item.status,
      start_date: formatDate(item.start_date),
      end_date: formatDate(item.end_date),
      auto_renew: item.auto_renew,
    });
    setEditOpen(true);
  }

  async function handleUpdate() {
    if (editingMembershipId === null) return;

    try {
      setUpdating(true);
      await updateAdminMembership(editingMembershipId, {
        user_id: Number(editForm.user_id),
        membership_plan_id: Number(editForm.membership_plan_id),
        status: editForm.status,
        start_date: editForm.start_date,
        end_date: editForm.end_date,
        auto_renew: editForm.auto_renew,
      });
      setEditOpen(false);
      setEditingMembershipId(null);
      await loadAll();
      setSuccessMessage("Membership updated successfully.");
    } catch (err) {
      console.error(err);
      alert("Failed to update membership.");
    } finally {
      setUpdating(false);
    }
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold font-display">Memberships</h2>
          <p className="text-sm text-muted-foreground mt-1">
            Manage assigned plans and active subscriptions.
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => setOpen(true)}
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm text-white"
          >
            <Plus className="h-4 w-4" />
            New Membership
          </button>

          <button
            onClick={loadAll}
            className="inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-sm"
          >
            <RefreshCw className="h-4 w-4" />
            Refresh
          </button>
        </div>
      </div>

      {loading && <div className="rounded-xl border p-6">Loading...</div>}

      {error && (
        <div className="rounded-xl border border-red-500/40 p-6 text-red-400">
          {error}
        </div>
      )}

      {successMessage && (
        <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4 text-sm text-emerald-300">
          {successMessage}
        </div>
      )}

      {!loading && !error && (
        <div className="rounded-xl border overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-muted/40">
              <tr className="text-left">
                <th className="px-4 py-3">ID</th>
                <th className="px-4 py-3">Member</th>
                <th className="px-4 py-3">Plan</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Start</th>
                <th className="px-4 py-3">End</th>
                <th className="px-4 py-3">Renew</th>
                <th className="px-4 py-3">Actions</th>
              </tr>
            </thead>

            <tbody>
              {items.map((item) => (
                <tr key={item.id} className="border-t">
                  <td className="px-4 py-3">{item.id}</td>
                  <td className="px-4 py-3">{getMemberName(item)}</td>
                  <td className="px-4 py-3">{item.plan?.name}</td>
                  <td className="px-4 py-3 capitalize">{item.status}</td>
                  <td className="px-4 py-3">{formatDate(item.start_date)}</td>
                  <td className="px-4 py-3">{formatDate(item.end_date)}</td>
                  <td className="px-4 py-3">
                    {item.auto_renew ? "Yes" : "No"}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => openEditModal(item)}
                        className="cursor-pointer rounded-md p-1.5 text-sky-400 transition-colors hover:bg-sky-500/10 hover:text-sky-300"
                        aria-label="Edit membership"
                      >
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => setDeleteTargetId(item.id)}
                        className="cursor-pointer rounded-md p-1.5 text-red-400 transition-colors hover:bg-red-500/10 hover:text-red-300"
                        aria-label="Delete membership"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {open && (
        <div className="fixed inset-0 bg-black/60 grid place-items-center z-50">
          <div className="w-full max-w-lg rounded-2xl border bg-background p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">New Membership</h3>
              <button onClick={() => setOpen(false)}>
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-medium text-foreground">Member</label>
              <Select
                value={form.user_id}
                onValueChange={(value) => setForm({ ...form, user_id: value })}
              >
                <SelectTrigger className="h-11 rounded-lg border-border bg-secondary/30 text-foreground focus:ring-primary/60">
                  <SelectValue placeholder="Select member" />
                </SelectTrigger>
                <SelectContent className="border-border bg-popover text-popover-foreground">
                  <SelectItem value="__placeholder_member__" disabled>
                    Select member
                  </SelectItem>
                  {members.map((m) => (
                    <SelectItem key={m.id} value={String(m.id)}>
                      {m.first_name} {m.last_name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-medium text-foreground">Plan</label>
              <Select
                value={form.membership_plan_id}
                onValueChange={(value) =>
                  setForm({
                    ...form,
                    membership_plan_id: value,
                  })
                }
              >
                <SelectTrigger className="h-11 rounded-lg border-border bg-secondary/30 text-foreground focus:ring-primary/60">
                  <SelectValue placeholder="Select plan" />
                </SelectTrigger>
                <SelectContent className="border-border bg-popover text-popover-foreground">
                  <SelectItem value="__placeholder_plan__" disabled>
                    Select plan
                  </SelectItem>
                  {plans.map((p) => (
                    <SelectItem key={p.id} value={String(p.id)}>
                      {p.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-medium text-foreground">Start date</label>
              <input
                type="date"
                className="h-11 w-full rounded-lg border border-border bg-secondary/30 px-3 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/60 [color-scheme:dark]"
                value={form.start_date}
                onChange={(e) =>
                  setForm({ ...form, start_date: e.target.value })
                }
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-medium text-foreground">End date</label>
              <input
                type="date"
                className="h-11 w-full rounded-lg border border-border bg-secondary/30 px-3 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/60 [color-scheme:dark]"
                value={form.end_date}
                onChange={(e) =>
                  setForm({ ...form, end_date: e.target.value })
                }
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-medium text-foreground">Auto renew</label>
              <label className="flex items-center gap-2 rounded-lg border border-border bg-secondary/30 px-3 py-2.5 text-sm text-foreground">
                <input
                  type="checkbox"
                  className="h-4 w-4 rounded border-border bg-background text-primary focus:ring-2 focus:ring-primary/60"
                  checked={form.auto_renew}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      auto_renew: e.target.checked,
                    })
                  }
                />
                Enabled
              </label>
            </div>

            <button
              onClick={handleCreate}
              disabled={saving}
              className="w-full rounded-lg bg-primary px-4 py-2 text-white"
            >
              {saving ? "Creating..." : "Create Membership"}
            </button>
          </div>
        </div>
      )}

      <Dialog open={editOpen} onOpenChange={setEditOpen}>
        <DialogContent className="max-w-lg rounded-2xl border-border bg-background/95 p-6 backdrop-blur">
          <DialogHeader className="space-y-2 text-left">
            <DialogTitle>Edit Membership</DialogTitle>
            <DialogDescription>
              Update membership details and subscription state.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-foreground">Plan</label>
              <Select
                value={editForm.membership_plan_id}
                onValueChange={(value) =>
                  setEditForm({
                    ...editForm,
                    membership_plan_id: value,
                  })
                }
              >
                <SelectTrigger className="h-11 rounded-lg border-border bg-secondary/30 text-foreground focus:ring-primary/60">
                  <SelectValue placeholder="Select plan" />
                </SelectTrigger>
                <SelectContent className="border-border bg-popover text-popover-foreground">
                  {plans.map((p) => (
                    <SelectItem key={p.id} value={String(p.id)}>
                      {p.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-medium text-foreground">Status</label>
              <Select
                value={editForm.status}
                onValueChange={(value) =>
                  setEditForm({
                    ...editForm,
                    status: value as MembershipStatus,
                  })
                }
              >
                <SelectTrigger className="h-11 rounded-lg border-border bg-secondary/30 text-foreground focus:ring-primary/60">
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent className="border-border bg-popover text-popover-foreground">
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="paused">Paused</SelectItem>
                  <SelectItem value="expired">Expired</SelectItem>
                  <SelectItem value="cancelled">Cancelled</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-medium text-foreground">Start date</label>
              <input
                type="date"
                className="h-11 w-full rounded-lg border border-border bg-secondary/30 px-3 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/60 [color-scheme:dark]"
                value={editForm.start_date}
                onChange={(e) =>
                  setEditForm({ ...editForm, start_date: e.target.value })
                }
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-medium text-foreground">End date</label>
              <input
                type="date"
                className="h-11 w-full rounded-lg border border-border bg-secondary/30 px-3 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/60 [color-scheme:dark]"
                value={editForm.end_date}
                onChange={(e) =>
                  setEditForm({ ...editForm, end_date: e.target.value })
                }
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-medium text-foreground">Auto renew</label>
              <label className="flex items-center gap-2 rounded-lg border border-border bg-secondary/30 px-3 py-2.5 text-sm text-foreground">
                <input
                  type="checkbox"
                  className="h-4 w-4 rounded border-border bg-background text-primary focus:ring-2 focus:ring-primary/60"
                  checked={editForm.auto_renew}
                  onChange={(e) =>
                    setEditForm({
                      ...editForm,
                      auto_renew: e.target.checked,
                    })
                  }
                />
                Enabled
              </label>
            </div>
          </div>

          <DialogFooter className="gap-2 sm:justify-end">
            <button
              type="button"
              disabled={updating}
              onClick={() => {
                setEditOpen(false);
                setEditingMembershipId(null);
              }}
              className="inline-flex h-10 items-center justify-center rounded-lg border border-border bg-secondary/30 px-4 text-sm font-medium text-foreground transition-colors hover:bg-secondary/50 disabled:cursor-not-allowed disabled:opacity-60"
            >
              Cancel
            </button>
            <button
              type="button"
              disabled={updating}
              onClick={handleUpdate}
              className="inline-flex h-10 items-center justify-center rounded-lg bg-primary px-4 text-sm font-medium text-white transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {updating ? "Saving..." : "Save Changes"}
            </button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog
        open={deleteTargetId !== null}
        onOpenChange={(nextOpen) => {
          if (!nextOpen && !deleting) {
            setDeleteTargetId(null);
          }
        }}
      >
        <DialogContent className="max-w-md rounded-2xl border-border bg-background/95 p-6 backdrop-blur">
          <DialogHeader className="space-y-2 text-left">
            <DialogTitle>Delete Membership</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete this membership?
              <br />
              This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="gap-2 sm:justify-end">
            <button
              type="button"
              disabled={deleting}
              onClick={() => setDeleteTargetId(null)}
              className="inline-flex h-10 items-center justify-center rounded-lg border border-border bg-secondary/30 px-4 text-sm font-medium text-foreground transition-colors hover:bg-secondary/50 disabled:cursor-not-allowed disabled:opacity-60"
            >
              Cancel
            </button>
            <button
              type="button"
              disabled={deleting}
              onClick={handleDelete}
              className="inline-flex h-10 items-center justify-center rounded-lg bg-red-600 px-4 text-sm font-medium text-white transition-colors hover:bg-red-500 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {deleting ? "Deleting..." : "Delete"}
            </button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}