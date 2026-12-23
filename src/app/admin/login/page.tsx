"use client";

import React, { useEffect, useState } from "react";
import {
  Bell,
  Check,
  Eye,
  EyeOff,
  Filter,
  FolderKanban,
  Lock,
  LogOut,
  Mail,
  Megaphone,
  Package,
  Plus,
  RotateCcw,
  Search,
  Settings2,
  ShieldAlert,
  ShieldCheck,
  Store,
  Trash2,
  User,
  UserCheck,
  Users,
  X,
  XCircle,
} from "lucide-react";
import {
  ApprovalStatus,
  loadPlatformData,
  MemberRecord,
  PlatformData,
  savePlatformData,
} from "@/lib/platform-store";
import { useElvora } from "@/context/ElvoraContext";

const ADMIN_EMAIL = "info@elvoralk.com";
const ADMIN_PASS = "Nuwanga@9763";
const SESSION_KEY = "elvora_admin_session";

type AdminTab =
  | "members"
  | "sellers"
  | "collections"
  | "products"
  | "ads"
  | "rejected"
  | "team";
type RejectedSubTab = "products" | "sellers" | "ads";

export default function AdminLoginPage() {
  const { formatUsd } = useElvora();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [authenticated, setAuthenticated] = useState(false);
  const [activeTab, setActiveTab] = useState<AdminTab>("members");
  const [rejectedSubTab, setRejectedSubTab] = useState<RejectedSubTab>("products");
  const [data, setData] = useState<PlatformData | null>(null);

  // Members search, filter, manage modal & add modal
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "active" | "suspended">("all");
  const [managingMember, setManagingMember] = useState<MemberRecord | null>(null);
  const [addMemberOpen, setAddMemberOpen] = useState(false);
  const [newMemberName, setNewMemberName] = useState("");
  const [newMemberEmail, setNewMemberEmail] = useState("");
  const [newMemberTier, setNewMemberTier] = useState<MemberRecord["tier"]>("Starter");
  const [actionNotice, setActionNotice] = useState("");

  // Add Team Member form
  const [teamName, setTeamName] = useState("");
  const [teamRole, setTeamRole] = useState("");
  const [teamEmail, setTeamEmail] = useState("");
  const [teamDept, setTeamDept] = useState("Operations");

  useEffect(() => {
    try {
      if (localStorage.getItem(SESSION_KEY) === ADMIN_EMAIL) {
        setAuthenticated(true);
      }
    } catch {
      // ignore
    }
    setData(loadPlatformData());
  }, []);

  const updateData = (next: PlatformData) => {
    setData(next);
    savePlatformData(next);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (
      email.trim().toLowerCase() === ADMIN_EMAIL.toLowerCase() &&
      password === ADMIN_PASS
    ) {
      try {
        localStorage.setItem(SESSION_KEY, ADMIN_EMAIL);
      } catch {
        // ignore
      }
      setAuthenticated(true);
      setData(loadPlatformData());
      return;
    }
    setError("Invalid admin email or password. Please try again.");
  };

  const handleLogout = () => {
    try {
      localStorage.removeItem(SESSION_KEY);
    } catch {
      // ignore
    }
    setAuthenticated(false);
    setPassword("");
  };

  const setSellerStatus = (id: string, status: ApprovalStatus) => {
    if (!data) return;
    updateData({
      ...data,
      sellers: data.sellers.map((s) => (s.id === id ? { ...s, status } : s)),
    });
  };

  const setProductStatus = (id: string, status: ApprovalStatus) => {
    if (!data) return;
    updateData({
      ...data,
      products: data.products.map((p) => (p.id === id ? { ...p, status } : p)),
    });
  };

  const setAdStatus = (id: string, status: ApprovalStatus) => {
    if (!data) return;
    updateData({
      ...data,
      ads: data.ads.map((a) => (a.id === id ? { ...a, status } : a)),
    });
  };

  const setCollectionStatus = (id: string, status: ApprovalStatus) => {
    if (!data) return;
    updateData({
      ...data,
      collections: data.collections.map((c) =>
        c.id === id ? { ...c, status, pendingDelete: false } : c
      ),
    });
  };

  const approveDeleteCollection = (id: string) => {
    if (!data) return;
    updateData({
      ...data,
      collections: data.collections.filter((c) => c.id !== id),
    });
    setActionNotice("Collection deletion approved.");
  };

  const rejectDeleteCollection = (id: string) => {
    if (!data) return;
    updateData({
      ...data,
      collections: data.collections.map((c) =>
        c.id === id ? { ...c, pendingDelete: false } : c
      ),
    });
  };

  const handleUpdateMember = (
    id: string,
    patch: Partial<Pick<MemberRecord, "tier" | "status">>
  ) => {
    if (!data) return;
    const nextMembers = data.members.map((m) =>
      m.id === id ? { ...m, ...patch } : m
    );
    updateData({ ...data, members: nextMembers });
    if (managingMember && managingMember.id === id) {
      setManagingMember({ ...managingMember, ...patch });
    }
    setActionNotice("Member updated successfully.");
  };

  const handleDeleteMember = (id: string) => {
    if (!data) return;
    updateData({
      ...data,
      members: data.members.filter((m) => m.id !== id),
    });
    setManagingMember(null);
    setActionNotice("Member deleted.");
  };

  const handleAddMember = (e: React.FormEvent) => {
    e.preventDefault();
    if (!data || !newMemberName.trim() || !newMemberEmail.trim()) return;
    const created: MemberRecord = {
      id: `mem-${Date.now()}`,
      name: newMemberName.trim(),
      email: newMemberEmail.trim(),
      tier: newMemberTier,
      joinedAt: new Date().toISOString().slice(0, 10),
      status: "active",
    };
    updateData({ ...data, members: [created, ...data.members] });
    setNewMemberName("");
    setNewMemberEmail("");
    setNewMemberTier("Starter");
    setAddMemberOpen(false);
    setActionNotice(`Added ${created.name} to members.`);
  };

  const handleAddTeamMember = (e: React.FormEvent) => {
    e.preventDefault();
    if (!data || !teamName.trim() || !teamEmail.trim()) return;
    updateData({
      ...data,
      team: [
        ...data.team,
        {
          id: `team-${Date.now()}`,
          name: teamName.trim(),
          role: teamRole.trim() || "Team Specialist",
          email: teamEmail.trim(),
          department: teamDept,
        },
      ],
    });
    setTeamName("");
    setTeamRole("");
    setTeamEmail("");
  };

  const removeTeamMember = (id: string) => {
    if (!data) return;
    updateData({
      ...data,
      team: data.team.filter((t) => t.id !== id),
    });
  };

  if (authenticated && data) {
    const pendingSellers = data.sellers.filter((s) => s.status === "pending").length;
    const pendingCollections = data.collections.filter(
      (c) => c.status === "pending" || c.pendingDelete
    ).length;
    const pendingProducts = data.products.filter((p) => p.status === "pending").length;
    const pendingAds = data.ads.filter((a) => a.status === "pending").length;
    const rejectedProducts = data.products.filter((p) => p.status === "rejected");
    const rejectedSellers = data.sellers.filter((s) => s.status === "rejected");
    const rejectedAds = data.ads.filter((a) => a.status === "rejected");
    const totalRejected =
      rejectedProducts.length + rejectedSellers.length + rejectedAds.length;
    const totalPending =
      pendingSellers + pendingCollections + pendingProducts + pendingAds;
    const activeMembersCount = data.members.filter((m) => m.status === "active").length;
    const activePct =
      data.members.length > 0
        ? Math.round((activeMembersCount / data.members.length) * 100)
        : 100;

    const filteredMembers = data.members.filter((m) => {
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        m.name.toLowerCase().includes(q) ||
        m.email.toLowerCase().includes(q) ||
        m.tier.toLowerCase().includes(q);
      const matchesStatus =
        statusFilter === "all" || m.status === statusFilter;
      return matchesSearch && matchesStatus;
    });

    const navItems: {
      id: AdminTab;
      label: string;
      count: number;
      icon: React.ReactNode;
    }[] = [
      { id: "members", label: "View Members", count: data.members.length, icon: <Users className="w-4 h-4" /> },
      { id: "sellers", label: "Approve Sellers", count: pendingSellers, icon: <Store className="w-4 h-4" /> },
      { id: "collections", label: "Approve Collections", count: pendingCollections, icon: <FolderKanban className="w-4 h-4" /> },
      { id: "products", label: "Approve Products", count: pendingProducts, icon: <Package className="w-4 h-4" /> },
      { id: "ads", label: "Approve Ads", count: pendingAds, icon: <Megaphone className="w-4 h-4" /> },
      { id: "rejected", label: "Rejected Things", count: totalRejected, icon: <XCircle className="w-4 h-4" /> },
      { id: "team", label: "Elvora Team", count: data.team.length, icon: <UserCheck className="w-4 h-4" /> },
    ];

    return (
      <div className="min-h-screen bg-[#f8f9fc] font-sans text-[#111827] flex flex-col lg:flex-row">
        {/* Left Dark Sidebar */}
        <aside className="w-full lg:w-64 bg-[#110628] text-white flex flex-col justify-between shrink-0">
          <div className="p-5">
            <div className="flex items-center gap-2.5">
              <span className="text-lg font-bold tracking-wider">ELVORA</span>
              <span className="px-2 py-0.5 rounded-full bg-[#6d28d9] text-[10px] font-bold uppercase tracking-wider text-white">
                ADMIN CONSOLE
              </span>
            </div>
            <p className="text-xs text-purple-200/70 mt-1">Control Center</p>

            <nav className="mt-7 space-y-1.5">
              {navItems.map((item) => {
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                      isActive
                        ? "bg-gradient-to-r from-[#5b21b6] to-[#7c3aed] text-white shadow-md shadow-[#5b21b6]/30"
                        : "text-purple-100/80 hover:bg-white/8 hover:text-white"
                    }`}
                  >
                    <span className="inline-flex items-center gap-3">
                      {item.icon}
                      <span>{item.label}</span>
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                        isActive
                          ? "bg-white/20 text-white"
                          : "bg-white/10 text-purple-200"
                      }`}
                    >
                      {item.count}
                    </span>
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="p-5 border-t border-white/10 space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                <User className="w-4 h-4 text-purple-200" />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] text-purple-200/70">Signed in as</p>
                <p className="text-xs font-semibold text-white truncate">
                  {ADMIN_EMAIL}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={handleLogout}
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border border-white/15 hover:bg-white/10 text-xs font-semibold text-white transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Top White Header Strip */}
          <div className="bg-white border-b border-gray-200/80 px-6 py-3.5 flex items-center justify-end gap-4">
            <button
              type="button"
              onClick={() => setActiveTab("sellers")}
              className="relative p-2 rounded-lg text-gray-500 hover:bg-gray-100"
              aria-label="Pending notifications"
            >
              <Bell className="w-4 h-4" />
              {totalPending > 0 && (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#6d28d9]" />
              )}
            </button>
            <div className="w-8 h-8 rounded-full bg-[#ebe4f8] text-[#3b1d7a] flex items-center justify-center font-bold text-xs">
              N
            </div>
          </div>

          <div className="p-6 sm:p-8 max-w-6xl w-full mx-auto space-y-6">
            {actionNotice && (
              <div className="px-4 py-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-medium flex items-center justify-between">
                <span>{actionNotice}</span>
                <button
                  type="button"
                  onClick={() => setActionNotice("")}
                  className="underline font-semibold"
                >
                  Dismiss
                </button>
              </div>
            )}

            {/* 1. VIEW MEMBERS */}
            {activeTab === "members" && (
              <>
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <h1 className="text-2xl font-bold tracking-tight text-[#111827]">
                    Registered Members ({data.members.length})
                  </h1>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <div className="relative">
                      <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search members..."
                        className="pl-9 pr-3.5 py-2 rounded-lg border border-gray-200 bg-white text-sm text-gray-800 focus:outline-none focus:border-[#3b1d7a] w-52 sm:w-60"
                      />
                    </div>
                    <div className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-gray-200 bg-white text-sm text-gray-700">
                      <Filter className="w-3.5 h-3.5 text-gray-500" />
                      <select
                        aria-label="Filter members"
                        value={statusFilter}
                        onChange={(e) =>
                          setStatusFilter(e.target.value as "all" | "active" | "suspended")
                        }
                        className="bg-transparent text-sm font-medium focus:outline-none cursor-pointer"
                      >
                        <option value="all">Filter: All</option>
                        <option value="active">Active</option>
                        <option value="suspended">Suspended</option>
                      </select>
                    </div>
                    <button
                      type="button"
                      onClick={() => setAddMemberOpen(true)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#110628] hover:bg-[#281058] text-white text-sm font-semibold transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Add Member</span>
                    </button>
                  </div>
                </div>

                {/* 4 Stat Cards */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="rounded-2xl bg-white border border-gray-200/80 p-5 shadow-xs">
                    <p className="text-xs font-medium text-gray-500">Total Members</p>
                    <p className="text-2xl font-bold text-[#111827] mt-1.5">
                      {data.members.length}
                    </p>
                  </div>
                  <div className="rounded-2xl bg-white border border-gray-200/80 p-5 shadow-xs">
                    <p className="text-xs font-medium text-gray-500">VIP Members</p>
                    <p className="text-2xl font-bold text-[#111827] mt-1.5">
                      {data.members.filter((m) => m.tier !== "Starter").length}
                    </p>
                  </div>
                  <div className="rounded-2xl bg-white border border-gray-200/80 p-5 shadow-xs">
                    <p className="text-xs font-medium text-gray-500">Pending Approvals</p>
                    <p className="text-2xl font-bold text-[#111827] mt-1.5">
                      {totalPending}
                    </p>
                  </div>
                  <div className="rounded-2xl bg-white border border-gray-200/80 p-5 shadow-xs">
                    <p className="text-xs font-medium text-gray-500">Status</p>
                    <p className="text-2xl font-bold text-[#111827] mt-1.5">
                      {activePct}% Active
                    </p>
                  </div>
                </div>

                {/* Members Table */}
                <div className="rounded-2xl bg-white border border-gray-200/80 shadow-xs overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm min-w-[680px]">
                      <thead>
                        <tr className="border-b border-gray-100 bg-gray-50/70 text-[11px] font-semibold uppercase tracking-wider text-gray-500">
                          <th className="py-3.5 px-5">Name</th>
                          <th className="py-3.5 px-4">Email</th>
                          <th className="py-3.5 px-4">VIP Tier</th>
                          <th className="py-3.5 px-4">Joined</th>
                          <th className="py-3.5 px-4">Status</th>
                          <th className="py-3.5 px-5 text-right">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                        {filteredMembers.map((m) => (
                          <tr key={m.id} className="hover:bg-gray-50/60 transition-colors">
                            <td className="py-4 px-5">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-full bg-[#ebe4f8] text-[#3b1d7a] flex items-center justify-center font-bold text-xs shrink-0">
                                  {m.name
                                    .split(" ")
                                    .map((p) => p[0])
                                    .join("")
                                    .slice(0, 2)
                                    .toUpperCase()}
                                </div>
                                <span className="font-semibold text-[#111827]">
                                  {m.name}
                                </span>
                              </div>
                            </td>
                            <td className="py-4 px-4 text-gray-600">{m.email}</td>
                            <td className="py-4 px-4">
                              <span className="px-2.5 py-1 rounded-full bg-[#ebe4f8] text-[#3b1d7a] text-xs font-semibold">
                                {m.tier}
                              </span>
                            </td>
                            <td className="py-4 px-4 text-gray-600">{m.joinedAt}</td>
                            <td className="py-4 px-4">
                              <span
                                className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                                  m.status === "active"
                                    ? "bg-emerald-100 text-emerald-700"
                                    : "bg-red-100 text-red-700"
                                }`}
                              >
                                {m.status}
                              </span>
                            </td>
                            <td className="py-4 px-5 text-right">
                              <button
                                type="button"
                                onClick={() => setManagingMember(m)}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-[#3b1d7a] hover:bg-[#ebe4f8] transition-colors"
                              >
                                <Settings2 className="w-3.5 h-3.5" />
                                <span>Manage</span>
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <div className="px-5 py-3.5 border-t border-gray-100 text-xs text-gray-500">
                    Showing {filteredMembers.length} of {data.members.length} members
                  </div>
                </div>
              </>
            )}

            {/* 2. APPROVE SELLERS */}
            {activeTab === "sellers" && (
              <div className="rounded-2xl bg-white border border-gray-200/80 p-6 shadow-xs space-y-4">
                <h2 className="text-xl font-bold text-[#111827]">
                  Approve Seller Registrations
                </h2>
                <div className="space-y-3">
                  {data.sellers.filter((s) => s.status !== "rejected").map((s) => (
                    <div
                      key={s.id}
                      className="p-4 rounded-xl border border-gray-200/80 bg-gray-50/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <p className="font-semibold text-[#111827]">{s.brandName}</p>
                          <StatusPill status={s.status} />
                        </div>
                        <p className="text-xs text-gray-600 mt-1">
                          Owner: {s.ownerName} • {s.email} • Collection: {s.collectionName}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => setSellerStatus(s.id, "approved")}
                          className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold"
                        >
                          <Check className="w-3.5 h-3.5" /> Approve
                        </button>
                        <button
                          type="button"
                          onClick={() => setSellerStatus(s.id, "rejected")}
                          className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-semibold"
                        >
                          <X className="w-3.5 h-3.5" /> Reject
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 2.5 APPROVE COLLECTIONS */}
            {activeTab === "collections" && (
              <div className="rounded-2xl bg-white border border-gray-200/80 p-6 shadow-xs space-y-4">
                <div>
                  <h2 className="text-xl font-bold text-[#111827]">
                    Approve Collections &amp; Deletion Requests
                  </h2>
                  <p className="text-xs text-gray-500 mt-1">
                    Approved collections and their banners appear in the Home Screen collections slider.
                  </p>
                </div>
                <div className="space-y-3">
                  {data.collections.map((c) => (
                    <div
                      key={c.id}
                      className="p-4 rounded-xl border border-gray-200/80 bg-gray-50/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="flex items-center gap-3.5">
                        {c.bannerUrl ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={c.bannerUrl}
                            alt={c.name}
                            className="w-16 h-12 rounded-lg object-cover border border-gray-200 shrink-0"
                          />
                        ) : (
                          <div className="w-16 h-12 rounded-lg bg-[#3b1d7a] text-white text-[10px] font-bold flex items-center justify-center shrink-0">
                            BANNER
                          </div>
                        )}
                        <div>
                          <div className="flex items-center gap-2 flex-wrap">
                            <p className="font-semibold text-[#111827]">{c.name}</p>
                            <StatusPill status={c.status} />
                            {c.pendingDelete && (
                              <span className="px-2.5 py-0.5 rounded-full bg-red-100 text-red-700 text-[11px] font-semibold">
                                Delete Requested
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-gray-600 mt-1">
                            {c.description} • {c.sellerBrand} ({c.sellerEmail})
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        {c.pendingDelete ? (
                          <>
                            <button
                              type="button"
                              onClick={() => approveDeleteCollection(c.id)}
                              className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-semibold"
                            >
                              <Trash2 className="w-3.5 h-3.5" /> Approve Delete
                            </button>
                            <button
                              type="button"
                              onClick={() => rejectDeleteCollection(c.id)}
                              className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-lg bg-gray-200 hover:bg-gray-300 text-gray-800 text-xs font-semibold"
                            >
                              Keep
                            </button>
                          </>
                        ) : (
                          <>
                            <button
                              type="button"
                              onClick={() => setCollectionStatus(c.id, "approved")}
                              className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold"
                            >
                              <Check className="w-3.5 h-3.5" /> Approve
                            </button>
                            <button
                              type="button"
                              onClick={() => setCollectionStatus(c.id, "rejected")}
                              className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-semibold"
                            >
                              <X className="w-3.5 h-3.5" /> Reject
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 3. APPROVE PRODUCTS */}
            {activeTab === "products" && (
              <div className="rounded-2xl bg-white border border-gray-200/80 p-6 shadow-xs space-y-4">
                <h2 className="text-xl font-bold text-[#111827]">
                  Approve Products
                </h2>
                <div className="space-y-3">
                  {data.products.filter((p) => p.status !== "rejected").map((p) => (
                    <div
                      key={p.id}
                      className="p-4 rounded-xl border border-gray-200/80 bg-gray-50/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <p className="font-semibold text-[#111827]">{p.name}</p>
                          <span className="text-xs font-bold text-[#3b1d7a]">
                            {formatUsd(p.priceUsd)}
                          </span>
                          <StatusPill status={p.status} />
                        </div>
                        <p className="text-xs text-gray-600 mt-1">
                          {p.sellerBrand} ({p.sellerEmail}) • {p.description}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => setProductStatus(p.id, "approved")}
                          className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold"
                        >
                          <Check className="w-3.5 h-3.5" /> Approve
                        </button>
                        <button
                          type="button"
                          onClick={() => setProductStatus(p.id, "rejected")}
                          className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-semibold"
                        >
                          <X className="w-3.5 h-3.5" /> Reject
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 4. APPROVE ADS */}
            {activeTab === "ads" && (
              <div className="rounded-2xl bg-white border border-gray-200/80 p-6 shadow-xs space-y-4">
                <div>
                  <h2 className="text-xl font-bold text-[#111827]">
                    Approve Home Screen Ads
                  </h2>
                  <p className="text-xs text-gray-500 mt-1">
                    Approved ads rotate every 2 seconds on the Home Screen.
                  </p>
                </div>
                <div className="space-y-3">
                  {data.ads.filter((a) => a.status !== "rejected").map((a) => (
                    <div
                      key={a.id}
                      className="p-4 rounded-xl border border-gray-200/80 bg-gray-50/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="px-2 py-0.5 rounded bg-[#ebe4f8] text-[#3b1d7a] text-[10px] font-bold uppercase">
                            {a.badge}
                          </span>
                          <p className="font-semibold text-[#111827]">{a.title}</p>
                          <StatusPill status={a.status} />
                        </div>
                        <p className="text-xs text-gray-600 mt-1">
                          {a.subtitle} • {a.sellerEmail}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => setAdStatus(a.id, "approved")}
                          className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold"
                        >
                          <Check className="w-3.5 h-3.5" /> Approve
                        </button>
                        <button
                          type="button"
                          onClick={() => setAdStatus(a.id, "rejected")}
                          className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-semibold"
                        >
                          <X className="w-3.5 h-3.5" /> Reject
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 4.5 REJECTED THINGS */}
            {activeTab === "rejected" && (
              <div className="rounded-2xl bg-white border border-gray-200/80 p-6 shadow-xs space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h2 className="text-xl font-bold text-[#111827]">
                      Rejected Things ({totalRejected})
                    </h2>
                    <p className="text-xs text-gray-500 mt-1">
                      Review rejected products, sellers, and ads. You can restore any item back to pending.
                    </p>
                  </div>
                  <div className="inline-flex p-1 rounded-xl bg-gray-100 border border-gray-200">
                    {(
                      [
                        { id: "products", label: `Rejected Prod (${rejectedProducts.length})` },
                        { id: "sellers", label: `Rejected Sellers (${rejectedSellers.length})` },
                        { id: "ads", label: `Rejected Ads (${rejectedAds.length})` },
                      ] as { id: RejectedSubTab; label: string }[]
                    ).map((st) => (
                      <button
                        key={st.id}
                        type="button"
                        onClick={() => setRejectedSubTab(st.id)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                          rejectedSubTab === st.id
                            ? "bg-[#110628] text-white"
                            : "text-gray-600 hover:text-black"
                        }`}
                      >
                        {st.label}
                      </button>
                    ))}
                  </div>
                </div>

                {rejectedSubTab === "products" && (
                  <div className="space-y-3">
                    {rejectedProducts.length === 0 ? (
                      <p className="text-sm text-gray-500 py-6 text-center">No rejected products.</p>
                    ) : (
                      rejectedProducts.map((p) => (
                        <div key={p.id} className="p-4 rounded-xl border border-red-100 bg-red-50/40 flex items-center justify-between gap-4">
                          <div>
                            <p className="font-semibold text-[#111827]">{p.name}</p>
                            <p className="text-xs text-gray-600">{p.sellerBrand} • {formatUsd(p.priceUsd)}</p>
                          </div>
                          <button
                            type="button"
                            onClick={() => setProductStatus(p.id, "pending")}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-gray-200 hover:bg-gray-50 text-xs font-semibold text-[#111827]"
                          >
                            <RotateCcw className="w-3.5 h-3.5" /> Restore
                          </button>
                        </div>
                      ))
                    )}
                  </div>
                )}

                {rejectedSubTab === "sellers" && (
                  <div className="space-y-3">
                    {rejectedSellers.length === 0 ? (
                      <p className="text-sm text-gray-500 py-6 text-center">No rejected sellers.</p>
                    ) : (
                      rejectedSellers.map((s) => (
                        <div key={s.id} className="p-4 rounded-xl border border-red-100 bg-red-50/40 flex items-center justify-between gap-4">
                          <div>
                            <p className="font-semibold text-[#111827]">{s.brandName}</p>
                            <p className="text-xs text-gray-600">{s.ownerName} • {s.email}</p>
                          </div>
                          <button
                            type="button"
                            onClick={() => setSellerStatus(s.id, "pending")}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-gray-200 hover:bg-gray-50 text-xs font-semibold text-[#111827]"
                          >
                            <RotateCcw className="w-3.5 h-3.5" /> Restore
                          </button>
                        </div>
                      ))
                    )}
                  </div>
                )}

                {rejectedSubTab === "ads" && (
                  <div className="space-y-3">
                    {rejectedAds.length === 0 ? (
                      <p className="text-sm text-gray-500 py-6 text-center">No rejected ads.</p>
                    ) : (
                      rejectedAds.map((a) => (
                        <div key={a.id} className="p-4 rounded-xl border border-red-100 bg-red-50/40 flex items-center justify-between gap-4">
                          <div>
                            <p className="font-semibold text-[#111827]">{a.title}</p>
                            <p className="text-xs text-gray-600">{a.subtitle} • {a.sellerEmail}</p>
                          </div>
                          <button
                            type="button"
                            onClick={() => setAdStatus(a.id, "pending")}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-gray-200 hover:bg-gray-50 text-xs font-semibold text-[#111827]"
                          >
                            <RotateCcw className="w-3.5 h-3.5" /> Restore
                          </button>
                        </div>
                      ))
                    )}
                  </div>
                )}
              </div>
            )}

            {/* 5. ELVORA TEAM */}
            {activeTab === "team" && (
              <div className="rounded-2xl bg-white border border-gray-200/80 p-6 shadow-xs space-y-6">
                <h2 className="text-xl font-bold text-[#111827]">
                  Elvora Team ({data.team.length})
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {data.team.map((t) => (
                    <div
                      key={t.id}
                      className="p-4 rounded-xl border border-gray-200/80 bg-gray-50/50 flex items-center justify-between gap-3"
                    >
                      <div>
                        <p className="font-semibold text-[#111827]">{t.name}</p>
                        <p className="text-xs text-[#3b1d7a] font-semibold">
                          {t.role} • {t.department}
                        </p>
                        <p className="text-xs text-gray-500 mt-0.5">{t.email}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeTeamMember(t.id)}
                        className="p-2 rounded-lg text-red-600 hover:bg-red-50"
                        aria-label={`Remove ${t.name}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>

                <form
                  onSubmit={handleAddTeamMember}
                  className="pt-5 border-t border-gray-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3"
                >
                  <input
                    type="text"
                    required
                    value={teamName}
                    onChange={(e) => setTeamName(e.target.value)}
                    placeholder="Full Name"
                    className="px-3.5 py-2 rounded-lg border border-gray-200 bg-white text-sm"
                  />
                  <input
                    type="text"
                    required
                    value={teamRole}
                    onChange={(e) => setTeamRole(e.target.value)}
                    placeholder="Role"
                    className="px-3.5 py-2 rounded-lg border border-gray-200 bg-white text-sm"
                  />
                  <input
                    type="email"
                    required
                    value={teamEmail}
                    onChange={(e) => setTeamEmail(e.target.value)}
                    placeholder="member@elvoralk.com"
                    className="px-3.5 py-2 rounded-lg border border-gray-200 bg-white text-sm"
                  />
                  <select
                    value={teamDept}
                    onChange={(e) => setTeamDept(e.target.value)}
                    className="px-3.5 py-2 rounded-lg border border-gray-200 bg-white text-sm"
                  >
                    <option value="Executive">Executive</option>
                    <option value="Operations">Operations</option>
                    <option value="Merchandising">Merchandising</option>
                    <option value="Marketing">Marketing</option>
                    <option value="Engineering">Engineering</option>
                  </select>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-[#110628] hover:bg-[#281058] text-white text-xs font-semibold"
                  >
                    <Plus className="w-4 h-4" /> Add Member
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>

        {/* MANAGE MEMBER MODAL */}
        {managingMember && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
            <div className="w-full max-w-md rounded-2xl bg-white shadow-2xl border border-gray-200 overflow-hidden">
              <div className="px-6 py-4 bg-[#110628] text-white flex items-center justify-between">
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-purple-200">
                    Manage Member
                  </p>
                  <h3 className="text-lg font-bold">{managingMember.name}</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setManagingMember(null)}
                  className="p-1.5 rounded-lg hover:bg-white/15"
                  aria-label="Close"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-6 space-y-5 text-sm">
                <div className="text-xs text-gray-500">
                  {managingMember.email} • Joined {managingMember.joinedAt}
                </div>

                {/* Change VIP Tier */}
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                    VIP Tier
                  </label>
                  <select
                    value={managingMember.tier}
                    onChange={(e) =>
                      handleUpdateMember(managingMember.id, {
                        tier: e.target.value as MemberRecord["tier"],
                      })
                    }
                    className="w-full px-3.5 py-2 rounded-lg border border-gray-200 bg-gray-50 text-sm font-medium focus:outline-none focus:border-[#3b1d7a]"
                  >
                    <option value="Starter">Starter</option>
                    <option value="Bronze">Bronze</option>
                    <option value="Silver">Silver</option>
                    <option value="Gold">Gold</option>
                    <option value="Platinum">Platinum</option>
                  </select>
                </div>

                {/* Quick Actions */}
                <div className="space-y-2.5 pt-2 border-t border-gray-100">
                  <button
                    type="button"
                    onClick={() =>
                      handleUpdateMember(managingMember.id, {
                        status:
                          managingMember.status === "active"
                            ? "suspended"
                            : "active",
                      })
                    }
                    className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg border border-amber-300 bg-amber-50 hover:bg-amber-100 text-amber-900 text-xs font-semibold transition-colors"
                  >
                    <ShieldAlert className="w-4 h-4" />
                    <span>
                      {managingMember.status === "active"
                        ? "Suspend Account"
                        : "Reactivate Account"}
                    </span>
                  </button>

                  <a
                    href={`mailto:${managingMember.email}?subject=ELVORA%20Account%20Notice`}
                    className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg border border-gray-200 hover:bg-gray-50 text-gray-800 text-xs font-semibold transition-colors"
                  >
                    <Mail className="w-4 h-4 text-[#3b1d7a]" />
                    <span>Send Email to Member</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => handleDeleteMember(managingMember.id)}
                    className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-semibold transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                    <span>Delete Member Permanently</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ADD MEMBER MODAL */}
        {addMemberOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
            <div className="w-full max-w-md rounded-2xl bg-white shadow-2xl border border-gray-200 overflow-hidden">
              <div className="px-6 py-4 bg-[#110628] text-white flex items-center justify-between">
                <h3 className="text-lg font-bold">Add New Member</h3>
                <button
                  type="button"
                  onClick={() => setAddMemberOpen(false)}
                  className="p-1.5 rounded-lg hover:bg-white/15"
                  aria-label="Close"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <form onSubmit={handleAddMember} className="p-6 space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={newMemberName}
                    onChange={(e) => setNewMemberName(e.target.value)}
                    placeholder="Jane Doe"
                    className="w-full px-3.5 py-2 rounded-lg border border-gray-200 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={newMemberEmail}
                    onChange={(e) => setNewMemberEmail(e.target.value)}
                    placeholder="jane@example.com"
                    className="w-full px-3.5 py-2 rounded-lg border border-gray-200 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    VIP Tier
                  </label>
                  <select
                    value={newMemberTier}
                    onChange={(e) =>
                      setNewMemberTier(e.target.value as MemberRecord["tier"])
                    }
                    className="w-full px-3.5 py-2 rounded-lg border border-gray-200 text-sm"
                  >
                    <option value="Starter">Starter</option>
                    <option value="Bronze">Bronze</option>
                    <option value="Silver">Silver</option>
                    <option value="Gold">Gold</option>
                    <option value="Platinum">Platinum</option>
                  </select>
                </div>
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-lg bg-[#110628] hover:bg-[#281058] text-white text-sm font-semibold"
                >
                  Create Member
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="bg-[#f8f9fc] min-h-[75vh] py-16 px-4 sm:px-8 flex items-center font-sans">
      <div className="max-w-md w-full mx-auto rounded-2xl bg-white border border-gray-200 p-8 sm:p-10 shadow-sm">
        <div className="text-center">
          <div className="w-12 h-12 mx-auto rounded-full bg-[#110628] text-white flex items-center justify-center mb-4">
            <ShieldCheck className="w-5 h-5 text-purple-300" />
          </div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#3b1d7a] font-semibold">
            Restricted Access
          </p>
          <h1 className="text-3xl font-bold text-[#111827] mt-1">
            Admin Login
          </h1>
          <p className="text-sm text-gray-500 mt-2">
            Sign in with your ELVORA administrator credentials.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-8 space-y-4">
          <div>
            <label
              htmlFor="admin-email"
              className="block text-xs font-semibold text-gray-700 mb-1.5"
            >
              Admin Email
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-[#3b1d7a] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="admin-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="info@elvoralk.com"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm text-black focus:outline-none focus:border-[#3b1d7a] focus:bg-white transition-colors"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="block text-xs font-semibold text-gray-700 mb-1.5"
            >
              Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-[#3b1d7a] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="admin-password"
                type={showPassword ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full pl-10 pr-11 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm text-black focus:outline-none focus:border-[#3b1d7a] focus:bg-white transition-colors"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-[#3b1d7a]"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          {error && (
            <p className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 font-medium">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full py-3 px-6 rounded-xl bg-[#110628] hover:bg-[#3b1d7a] text-white text-xs font-bold uppercase tracking-[0.16em] transition-colors"
          >
            Sign In to Admin Console
          </button>
        </form>
      </div>
    </div>
  );
}

function StatusPill({ status }: { status: ApprovalStatus }) {
  const styles =
    status === "approved"
      ? "bg-emerald-100 text-emerald-700"
      : status === "rejected"
        ? "bg-red-100 text-red-700"
        : "bg-amber-100 text-amber-800";
  return (
    <span
      className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold capitalize ${styles}`}
    >
      {status}
    </span>
  );
}
