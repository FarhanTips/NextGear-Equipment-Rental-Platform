

import Link from "next/link";
import {ClipboardList,Clock3, Package, Search,ShieldCheck,Users,Wallet,} from "lucide-react";

import { getAllBookings } from "@/lib/api/bookings";
import { getAllEquipments } from "@/lib/api/equipments";
import { getAllUsers } from "@/lib/api/users";
import { getSession } from "@/lib/core/server";
import type { BookingType } from "@/lib/types/bookingType";
import type { EquipmentType } from "@/lib/types/equipmentType";
import type { UserType } from "@/lib/types/userType";
import {formatCurrency,HeroAction,OverviewHero,Panel,PanelAction,PanelEmptyState,QuickActions,StatCard,StatusPill,} from "../_components/dashboard-overview";

const PAID_STATUSES = new Set(["paid", "confirmed", "completed", "active"]);

const AdminPage = async () => {
    const [session, usersResponse, equipmentsResponse, bookingsResponse] =
        await Promise.all([
            getSession(),
            getAllUsers(),
            getAllEquipments(),
            getAllBookings(),
        ]);

    const users = (usersResponse ?? []) as UserType[];
    const equipments = (equipmentsResponse ?? []) as EquipmentType[];
    const bookings = (bookingsResponse ?? []) as BookingType[];
    const firstName = session?.user.name?.trim().split(/\s+/)[0] || "there";

    const owners = users.filter(
        (user) => (user.userRole || "").toLowerCase() === "owner"
    ).length;

    const customers = users.filter(
        (user) => (user.userRole || "").toLowerCase() === "customer"
    ).length;

    const pendingEquipments = equipments.filter(
        (equipment) => (equipment.status || "").toLowerCase() === "pending"
    );

    const paidBookings = bookings.filter((booking) =>
        PAID_STATUSES.has((booking.payment_status || "").toLowerCase())
    );

    const revenue = paidBookings.reduce(
        (sum, booking) => sum + (Number(booking.paid_amount) || 0),
        0
    );

    const reviewQueue = pendingEquipments.slice(0, 3);

    return (
        <div className="mx-auto w-full max-w-7xl px-3 py-5 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
            <OverviewHero
                badge="Admin dashboard"
                title={`Welcome back, ${firstName}`}
                description="A simple snapshot of the people, gear, and rental activity across the platform."
            >
                <HeroAction href="/admin/allEquipments">
                    <ShieldCheck className="size-4" aria-hidden="true" />
                    Review equipment
                </HeroAction>
                <HeroAction href="/admin/allUsers" variant="secondary">
                    <Users className="size-4" aria-hidden="true" />
                    All users
                </HeroAction>
            </OverviewHero>

            <div className="mt-4 grid grid-cols-2 gap-3 sm:mt-6 sm:gap-4 lg:grid-cols-4">
                <StatCard
                    icon={Users}
                    label="Total users"
                    value={users.length}
                    hint={`${owners} owners · ${customers} customers`}
                    tone="orange"
                />
                <StatCard
                    icon={Package}
                    label="Equipment"
                    value={equipments.length}
                    hint={`${pendingEquipments.length} awaiting review`}
                    tone="emerald"
                />
                <StatCard
                    icon={ClipboardList}
                    label="Total rentals"
                    value={bookings.length}
                    hint={`${paidBookings.length} paid`}
                    tone="sky"
                />
                <StatCard
                    icon={Wallet}
                    label="Platform revenue"
                    value={formatCurrency(revenue)}
                    hint="Paid bookings"
                    tone="amber"
                />
            </div>

            <div className="mt-4 grid gap-4 sm:mt-6 lg:grid-cols-[1.15fr_0.85fr]">
                <QuickActions
                    actions={[
                        {
                            href: "/admin/allUsers",
                            title: "All users",
                            description: "Review accounts and change roles",
                            icon: Users,
                        },
                        {
                            href: "/admin/allEquipments",
                            title: "All equipment",
                            description: "Approve, edit or remove listings",
                            icon: Package,
                        },
                        {
                            href: "/admin/allRentals",
                            title: "All rentals",
                            description: "Monitor bookings and payments",
                            icon: ClipboardList,
                        },
                        {
                            href: "/browse-equipments",
                            title: "Marketplace",
                            description: "See the site as a customer",
                            icon: Search,
                        },
                    ]}
                />

                <Panel
                    title="Review queue"
                    description="Equipment waiting for approval."
                    action={<PanelAction href="/admin/allEquipments">View all</PanelAction>}
                >
                    {reviewQueue.length === 0 ? (
                        <PanelEmptyState
                            icon={ShieldCheck}
                            title="All caught up"
                            description="No equipment is waiting for review right now."
                        >
                            <Link
                                href="/admin/allEquipments"
                                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-stone-200 bg-white px-3 text-[11px] font-bold text-stone-600 shadow-sm transition-colors hover:border-orange-200 hover:bg-orange-50 hover:text-orange-700"
                            >
                                <Package className="size-3.5" aria-hidden="true" />
                                View equipment
                            </Link>
                        </PanelEmptyState>
                    ) : (
                        <ul className="space-y-1">
                            {reviewQueue.map((equipment) => {
                                const price = Number(equipment.rentalPrice) || 0;

                                return (
                                    <li key={equipment._id}>
                                        <Link
                                            href="/admin/allEquipments"
                                            className="group -mx-2 flex items-center gap-3 rounded-xl px-2 py-2 transition-colors hover:bg-stone-50"
                                        >
                                            <span
                                                className="grid size-10 shrink-0 place-items-center overflow-hidden rounded-xl bg-stone-100 bg-cover bg-center text-stone-400 ring-1 ring-stone-200"
                                                style={
                                                    equipment.image
                                                        ? { backgroundImage: `url(${equipment.image})` }
                                                        : undefined
                                                }
                                            >
                                                {!equipment.image && (
                                                    <Package className="size-4" aria-hidden="true" />
                                                )}
                                            </span>

                                            <span className="min-w-0 flex-1">
                                                <span className="block truncate text-xs font-bold text-slate-900 group-hover:text-orange-700">
                                                    {equipment.name}
                                                </span>
                                                <span className="mt-0.5 block truncate text-[10px] text-stone-500">
                                                    {equipment.category} · ${price.toLocaleString()}
                                                </span>
                                            </span>

                                            <span className="flex shrink-0 items-center gap-1.5">
                                                <Clock3
                                                    className="size-3 text-amber-500"
                                                    aria-hidden="true"
                                                />
                                                <StatusPill status={equipment.status || "Pending"} />
                                            </span>
                                        </Link>
                                    </li>
                                );
                            })}
                        </ul>
                    )}
                </Panel>
            </div>
        </div>
    );
};

export default AdminPage;
