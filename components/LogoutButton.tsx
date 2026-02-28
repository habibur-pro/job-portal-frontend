"use client";

import { Button } from "./ui/button";
import { useRouter } from "next/navigation";
import { useAppDispatch } from "@/redux/hooks";
import { logout } from "@/redux/features/authSlice";
import { LogOut } from "lucide-react";

export default function LogoutButton() {
  const router = useRouter();
  const dispatch = useAppDispatch();

  const handleLogout = () => {
    dispatch(logout());
    router.push("/login");
  };

  return (
    <Button
      variant="outline"
      onClick={handleLogout}
      className="w-full flex items-center justify-center gap-2"
      title="Logout"
    >
      <LogOut className="w-4 h-4" />
      <span className="hidden md:inline">Logout</span>
    </Button>
  );
}
