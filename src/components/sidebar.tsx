"use client";

import { cn } from "@/lib/utils";
import { useAuthStore } from "@/store/useAuthStore";
import { 
  LayoutDashboard, 
  Search, 
  CalendarPlus, 
  BrainCircuit, 
  FileText, 
  ActivitySquare, 
  Settings,
  Users,
  History,
  Lightbulb,
  LogOut,
  Menu,
  X
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "./ui/button";

const patientLinks = [
  { href: "/dashboard/patient", label: "Dashboard", icon: <LayoutDashboard className="h-5 w-5" /> },
  { href: "/dashboard/patient/doctors", label: "Find Doctors", icon: <Search className="h-5 w-5" /> },
  { href: "/dashboard/patient/appointments", label: "Book Appointment", icon: <CalendarPlus className="h-5 w-5" /> },
  { href: "/dashboard/patient/ai-diagnose", label: "AI Diagnose", icon: <BrainCircuit className="h-5 w-5" /> },
  { href: "/dashboard/patient/reports", label: "Reports", icon: <FileText className="h-5 w-5" /> },
  { href: "/dashboard/patient/analytics", label: "Health Analytics", icon: <ActivitySquare className="h-5 w-5" /> },
  { href: "/dashboard/patient/settings", label: "Settings", icon: <Settings className="h-5 w-5" /> },
];

const doctorLinks = [
  { href: "/dashboard/doctor", label: "Dashboard", icon: <LayoutDashboard className="h-5 w-5" /> },
  { href: "/dashboard/doctor/patients", label: "Patient Index", icon: <Users className="h-5 w-5" /> },
  { href: "/dashboard/doctor/reports", label: "Patient Reports", icon: <FileText className="h-5 w-5" /> },
  { href: "/dashboard/doctor/history", label: "Patient History", icon: <History className="h-5 w-5" /> },
  { href: "/dashboard/doctor/ai-insights", label: "AI Insights", icon: <Lightbulb className="h-5 w-5" /> },
  { href: "/dashboard/doctor/appointments", label: "Appointments", icon: <CalendarPlus className="h-5 w-5" /> },
  { href: "/dashboard/doctor/settings", label: "Settings", icon: <Settings className="h-5 w-5" /> },
];

export function Sidebar() {
  const { role, logout } = useAuthStore();
  const pathname = usePathname();
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);

  // If no role is set but we are in a dashboard, default to path
  const currentRole = role || (pathname.includes("/dashboard/doctor") ? "doctor" : "patient");
  const links = currentRole === "doctor" ? doctorLinks : patientLinks;

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  return (
    <>
      {/* Mobile Menu Button */}
      <Button 
        variant="outline" 
        size="icon" 
        className="fixed top-20 left-4 z-40 md:hidden glass"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </Button>

      {/* Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-background/80 backdrop-blur-sm z-30 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={cn(
        "fixed top-16 left-0 z-30 h-[calc(100vh-4rem)] w-64 border-r border-border/40 bg-card/50 backdrop-blur-xl transition-transform duration-300 ease-in-out md:translate-x-0",
        isOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="flex h-full flex-col px-4 py-6">
          <div className="mb-8 px-4">
            <h2 className="text-lg font-semibold tracking-tight text-primary">
              {currentRole === "doctor" ? "Doctor Portal" : "Patient Portal"}
            </h2>
            <p className="text-sm text-muted-foreground">Main Navigation</p>
          </div>
          
          <nav className="flex-1 space-y-1 overflow-y-auto">
            {links.map((link) => {
              const isActive = pathname === link.href || (pathname.startsWith(link.href) && link.href !== `/dashboard/${currentRole}`);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "flex items-center space-x-3 rounded-lg px-4 py-3 text-sm font-medium transition-all hover:bg-primary/10 hover:text-primary",
                    isActive ? "bg-primary/15 text-primary shadow-sm" : "text-muted-foreground"
                  )}
                >
                  {link.icon}
                  <span>{link.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="mt-auto pt-6 border-t border-border/40">
            <button
              onClick={handleLogout}
              className="flex w-full items-center space-x-3 rounded-lg px-4 py-3 text-sm font-medium text-destructive transition-all hover:bg-destructive/10"
            >
              <LogOut className="h-5 w-5" />
              <span>Log out</span>
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
