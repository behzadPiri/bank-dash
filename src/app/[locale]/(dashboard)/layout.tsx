// src/app/[locale]/(dashboard)/layout.tsx
import type { ReactNode } from "react";
// import Sidebar from "@/components/layout/sidebar/Sidebar";

export default function DashboardLayout({ children }: { children: ReactNode }) {
    return (
        <div className="flex min-h-screen bg-bg-page text-text-main">
            {/*<Sidebar />*/}
            <div className="flex-1 min-w-0 flex flex-col">
                {children}
            </div>
        </div>
    );
}
