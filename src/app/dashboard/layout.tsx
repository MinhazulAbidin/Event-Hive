
import DashboardSidebar from "@/components/shared/dashboard-sidebar";
import DashboardTopbar from "@/components/shared/dashboard-topbar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#080b16] text-white md:flex">
      <DashboardSidebar />

      <div className="min-w-0 flex-1">
        <DashboardTopbar />

        <main className="min-h-[calc(100vh-82px)] px-5 py-7 md:px-8 md:py-9">
          {children}
        </main>
      </div>
    </div>
  );
}
