import { Sidebar } from "@/components/sidebar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-[calc(100vh-4rem)] w-full overflow-hidden bg-muted/20">
      <Sidebar />
      <main className="flex-1 overflow-y-auto md:ml-64 p-4 md:p-8">
        {children}
      </main>
    </div>
  );
}
