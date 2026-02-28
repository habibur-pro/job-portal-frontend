"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "./ui/form";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { useLoginMutation } from "@/redux/api/authApi";
import { toast } from "sonner";
import { useAppDispatch } from "@/redux/hooks";
import { setUser } from "@/redux/features/authSlice";
import { AuthFormValues, loginSchema } from "@/validation/auth.validation";

export default function AdminLoginForm() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const [error, setError] = useState("");
  const [loginUser, { isLoading }] = useLoginMutation();

  const form = useForm<AuthFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "admin@gmail.com", password: "12345678" },
  });

  const onSubmit = form.handleSubmit(async (values) => {
    setError("");
    try {
      const res = await loginUser(values).unwrap();
      console.log("Login response:", res);
      const token = res?.data?.accessToken;
      if (token) {
        dispatch(setUser({ token }));
        console.log("Token set, waiting before redirect...");
        toast.success("Welcome back! You've successfully logged in.");
        
        // Give cookie time to be set and sent with next request
        setTimeout(() => {
          console.log("Redirecting to /admin/dashboard");
          router.push("/admin/dashboard");
        }, 500);
      } else {
        setError("Login failed: no token returned");
        console.error("No token in response:", res);
      }
    } catch (err: any) {
      const message = err?.data?.message || err?.message || "Login failed";
      console.error("Login error:", err);
      setError(String(message));
      toast.error(String(message));
    }
  });

  return (
    <Form {...form}>
      <form onSubmit={onSubmit} className="space-y-4">
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded text-sm">
            {error}
          </div>
        )}

        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input placeholder="admin@gmail.com" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Password</FormLabel>
              <FormControl>
                <Input type="password" placeholder="••••••••" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button
          type="submit"
          disabled={isLoading}
          className="w-full bg-primary hover:bg-primary/90 text-white"
        >
          {isLoading ? "Logging in..." : "Login"}
        </Button>
      </form>
    </Form>
  );
}
