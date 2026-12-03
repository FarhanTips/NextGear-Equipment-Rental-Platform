
// import dns from 'node:dns';
// dns.setServers(['8.8.8.8', '8.8.4.4']);
import { requireRole } from "@/lib/core/server";

const OwnerLayout = async ({ children }: { children: React.ReactNode }) => {
    await requireRole("owner");
    return children;
};

export default OwnerLayout;
