import { MetricGrid } from "@/features/dashboard/components/MetricGrid";
import { RecentActivityTable } from "@/features/dashboard/components/RecentActivityTable";
import { AnalyticsChart } from "@/features/dashboard/components/AnalyticsChart";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

export default function DashboardView() {
    return (
        <div className="flex flex-col gap-6 p-6">
            {/* View Header Wrapper */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
                    <p className="text-muted-foreground">Overview of system health and metrics.</p>
                </div>
                <Button className="gap-2">
                    <Plus className="h-4 w-4" /> New Report
                </Button>
            </div>

            {/* Orchestrating layout using encapsulated features */}
            <MetricGrid />

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
                <div className="md:col-span-1 lg:col-span-4">
                    <AnalyticsChart />
                </div>
                <div className="md:col-span-1 lg:col-span-3">
                    <RecentActivityTable />
                </div>
            </div>
        </div>
    );
}