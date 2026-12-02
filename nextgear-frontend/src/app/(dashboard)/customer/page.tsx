

import {Bookmark,BriefcaseBusiness,CheckCircle2,Search,User,Wallet,} from "lucide-react";
import { getSession } from "@/lib/core/server";
import {HeroAction,OverviewHero,QuickActions,StatCard,} from "../_components/dashboard-overview";
import { getCustomerDashboardInfo } from "@/lib/api/dashboard";


const CustomerPage = async () => {
    const session = await getSession();
    const customerInfo = await getCustomerDashboardInfo();

    return (
        <div className="mx-auto w-full max-w-7xl px-3 py-5 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
            <OverviewHero
                badge="Customer dashboard"
                title={`Welcome back, ${session?.user.name}`}
                description="A quick look at your rentals, saved gear, and what you can do next."
            >
                <HeroAction href="/browse-equipments">
                    <Search className="size-4" aria-hidden="true" />
                    Browse equipment
                </HeroAction>
                <HeroAction href="/customer/myRentals" variant="secondary">
                    <BriefcaseBusiness className="size-4" aria-hidden="true" />
                    My rentals
                </HeroAction>
            </OverviewHero>

            <div className="mt-4 grid grid-cols-2 gap-3 sm:mt-6 sm:gap-4 lg:grid-cols-4">
                <StatCard
                    icon={CheckCircle2}
                    label="Available Equipments"
                    value={customerInfo.totalEquipments}
                    hint="Approved"
                    tone="emerald"
                />
                <StatCard
                    icon={Bookmark}
                    label="Saved favorites"
                    value={customerInfo.totalFavorites}
                    hint="Ready to book"
                    tone="violet"
                />

                <StatCard
                    icon={BriefcaseBusiness}
                    label="Total rentals"
                    value={customerInfo.totalBookings}
                    hint="All-time bookings"
                    tone="orange"
                />
                <StatCard
                    icon={Wallet}
                    label="Total spent"
                    value={`$${customerInfo.totalSpent}`}
                    hint="Paid rentals"
                    tone="amber"
                />
            </div>

            <div className="mt-4 grid gap-4 sm:mt-6 lg:grid-cols-[1.15fr_0.85fr]">
                <QuickActions
                    actions={[
                        {
                            href: "/browse-equipments",
                            title: "Browse equipment",
                            description: "Find gear for your next project",
                            icon: Search,
                        },
                        {
                            href: "/customer/myRentals",
                            title: "My rentals",
                            description: "Track dates, payments and status",
                            icon: BriefcaseBusiness,
                        },
                        {
                            href: "/customer/favorites",
                            title: "Favorites",
                            description: "Your saved equipment, ready to book",
                            icon: Bookmark,
                        },
                        {
                            href: "/profile",
                            title: "Profile",
                            description: "Keep your contact details up to date",
                            icon: User,
                        },
                    ]}
                />


            </div>
        </div>
    );
};

export default CustomerPage;
