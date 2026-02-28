"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { Menu, X, FileText, Users } from "lucide-react";
import LogoutButton from "./LogoutButton";
import { Button } from "./ui/button";

const sidebarItems = [
  {
    name: "Jobs",
    href: "/admin/jobs",
    icon: FileText,
  },
  {
    name: "Applications",
    href: "/admin/applications",
    icon: Users,
  },
];

export default function AdminSidebar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);

  // Prevent scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.documentElement.style.overflow = "hidden";
      document.body.style.overflow = "hidden";
    } else {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
    }
    return () => {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <>
      {/* Mobile Menu Button */}
      <div className="fixed top-4 left-4 z-50 md:hidden">
        <Button
          variant="outline"
          size="icon"
          onClick={() => setIsOpen(!isOpen)}
          className="bg-slate-900 hover:bg-slate-800 text-white border-slate-700"
        >
          {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </Button>
      </div>

      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30 md:hidden"
          onClick={() => setIsOpen(false)}
          role="presentation"
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "bg-slate-900 text-white flex flex-col border-r border-slate-700 transition-all duration-300 ease-in-out",
          "fixed md:static top-0 left-0 h-screen z-40",
          isOpen ? "w-64" : "-translate-x-full md:translate-x-0 md:w-64",
          isCollapsed && "md:w-20",
        )}
      >
        {/* Logo */}
        <div className="p-6 border-b border-slate-700 flex items-center justify-between min-h-24 md:min-h-auto">
          {!isCollapsed && (
            <div>
              <h1 className="text-xl md:text-2xl font-bold">Quickhire</h1>
              <p className="text-xs md:text-sm text-slate-400 mt-1">
                Admin Panel
              </p>
            </div>
          )}
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="hidden md:block hover:bg-slate-800 p-1 rounded ml-auto"
            title={isCollapsed ? "Expand" : "Collapse"}
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-6 space-y-2 overflow-hidden">
          {sidebarItems.map((item) => {
            const Icon = item.icon;
            const isActive =
              pathname === item.href || pathname.startsWith(item.href + "/");

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-lg transition-colors whitespace-nowrap",
                  isActive
                    ? "bg-primary text-white"
                    : "text-slate-300 hover:bg-slate-800",
                  isCollapsed && "md:justify-center md:p-3",
                )}
                title={isCollapsed ? item.name : ""}
              >
                <Icon className="w-5 h-5 flex-shrink-0" />
                {!isCollapsed && (
                  <span className="font-medium">{item.name}</span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Logout */}
        <div
          className={cn(
            "p-4 border-t border-slate-700",
            isCollapsed && "md:p-2",
          )}
        >
          <LogoutButton />
        </div>
      </aside>
    </>
  );
}
