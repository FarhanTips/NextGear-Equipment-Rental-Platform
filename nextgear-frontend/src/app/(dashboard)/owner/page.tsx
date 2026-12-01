import Link from "next/link";
import {
    CheckCircle2,
    ClipboardList,
    Clock3,
    Package,
    PlusCircle,
    User,
    Wallet,
} from "lucide-react";

import { getBookingsByUserId } from "@/lib/api/bookings";
import { getOwnerEquipments } from "@/lib/api/equipments";
import { getSession } from "@/lib/core/server";
import type { BookingType } from "@/lib/types/bookingType";
import type { EquipmentType } from "@/lib/types/equipmentType";
import {
    formatCurrency,
    HeroAction,
    OverviewHero,
    Panel,
    PanelAction,
    PanelEmptyState,
    QuickActions,
    StatCard,
    StatusPill,
} from "../_components/dashboard-overview";

const PAID_STATUSES = new Set(["paid", "confirmed", "completed", "active"]);

const rentalPeriod = (type: string) => {
    if (type === "Weekly") return "week";
    if (type === "Monthly") return "month";
    return "day";
};

const OwnerPage = async () => {
    const [session, equipmentsResponse, rentalsResponse] = await Promise.all([
        getSession(),
        getOwnerEquipments(),
        getBookingsByUserId(),
    ]);

    const equipments = (equipmentsResponse ?? []) as EquipmentType[];
    const rentals = (rentalsResponse ?? []) as BookingType[];
    const firstName = session?.user.name?.trim().split(/\s+/)[0] || "there";

    const approved = equipments.filter(
        (equipment) => (equipment.status || "").toLowerCase() === "approved"
    ).length;

    const pending = equipments.filter(
        (equipment) => (equipment.status || "").toLowerCase() === "pending"
    ).length;

    const revenue = rentals
        .filter((rental) =>
            PAID_STATUSES.has((rental.payment_status || "").toLowerCase())
        )
        .reduce((sum, rental) => sum + (Number(rental.paid_amount) || 0), 0);

    const latestEquipments = equipments.slice(0, 3);

    return (
        <div className="mx-auto w-full max-w-7xl px-3 py-5 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
            <OverviewHero
                badge="Owner dashboard"
                title={`Welcome back, ${firstName}`}
                description="Manage your listings, keep track of approvals, and see how your gear is performing."
            >
                <HeroAction href="/owner/addEquipment">
                    <PlusCircle className="size-4" aria-hidden="true" />
                    Add equipment
                </HeroAction>
                <HeroAction href="/owner/myEquipment" variant="secondary">
                    <Package className="size-4" aria-hidden="true" />
                    My equipment
                </HeroAction>
            </OverviewHero>

            <div className="mt-4 grid grid-cols-2 gap-3 sm:mt-6 sm:gap-4 lg:grid-cols-4">
                <StatCard
                    icon={Package}
                    label="Total listings"
                    value={equipments.length}
                    hint={`${approved} approved`}
                    tone="orange"
                />
                <StatCard
                    icon={CheckCircle2}
                    label="Approved"
                    value={approved}
                    hint="Live on marketplace"
                    tone="emerald"
                />
                <StatCard
                    icon={Clock3}
                    label="Pending review"
                    value={pending}
                    hint="Awaiting approval"
                    tone="amber"
                />
                <StatCard
                    icon={Wallet}
                    label="Rental revenue"
                    value={formatCurrency(revenue)}
                    hint={`${rentals.length} bookings`}
                    tone="sky"
                />
            </div>

            <div className="mt-4 grid gap-4 sm:mt-6 lg:grid-cols-[1.15fr_0.85fr]">
                <QuickActions
                    actions={[
                        {
                            href: "/owner/addEquipment",
                            title: "Add equipment",
                            description: "List a new item for rent",
                            icon: PlusCircle,
                        },
                        {
                            href: "/owner/myEquipment",
                            title: "My equipment",
                            description: "Manage listings and availability",
                            icon: Package,
                        },
                        {
                            href: "/owner/myEquipmentRental",
                            title: "Equipment rentals",
                            description: "See who booked your gear",
                            icon: ClipboardList,
                        },
                        {
                            href: "/profile",
                            title: "Profile",
                            description: "Update your owner details",
                            icon: User,
                        },
                    ]}
                />

                <Panel
                    title="Latest listings"
                    description="Your most recently added equipment."
                    action={<PanelAction href="/owner/myEquipment">Manage all</PanelAction>}
                >
                    {latestEquipments.length === 0 ? (
                        <PanelEmptyState
                            icon={Package}
                            title="No listings yet"
                            description="Add your first item and start earning from your gear."
                        >
                            <Link
                                href="/owner/addEquipment"
                                className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-linear-to-r from-orange-600 to-amber-500 px-3 text-[11px] font-bold text-white shadow-sm transition-colors hover:from-orange-500 hover:to-amber-400"
                            >
                                <PlusCircle className="size-3.5" aria-hidden="true" />
                                Add equipment
                            </Link>
                        </PanelEmptyState>
                    ) : (
                        <ul className="space-y-1">
                            {latestEquipments.map((equipment) => {
                                const price = Number(equipment.rentalPrice) || 0;

                                return (
                                    <li key={equipment._id}>
                                        <Link
                                            href={
                                                (equipment.status || "").toLowerCase() === "approved"
                                                    ? `/browse-equipments/${equipment._id}`
                                                    : "/owner/myEquipment"
                                            }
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
                                                    {equipment.category} · ${price.toLocaleString()}/
                                                    {rentalPeriod(equipment.rentalType)}
                                                </span>
                                            </span>

                                            <StatusPill status={equipment.status} />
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

export default OwnerPage;
