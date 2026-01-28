"use client"; // Required for interactivity

import Link from "next/link";
import { UserPlus, User, Mail, Lock } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { signupAction } from "@/app/actions/auth"; 
import { useTransition } from "react";

// 1. Define Validation Schema
const signupSchema = z.object({
  fullName: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

type SignupData = z.infer<typeof signupSchema>;

export default function SignupPage() {
  const [isPending, startTransition] = useTransition();
  
  const form = useForm<SignupData>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      fullName: "",
      email: "",
      password: "",
    }
  });

  // 2. Logic to handle submission
  const onSubmit = (data: SignupData) => {
    startTransition(async () => {
      const formData = new FormData();
      formData.append("fullName", data.fullName);
      formData.append("email", data.email);
      formData.append("password", data.password);
      
      const result = await signupAction(formData);
      if (result?.error) {
        alert(result.error);
      }
    });
  };

  return (
    <div className="flex items-center justify-center min-h-screen">
      <Card className="mx-auto max-w-sm">
        <CardHeader>
          <CardTitle className="text-2xl flex items-center gap-2">
            <UserPlus className="w-5 h-5 text-green-400" />
            Create Account
          </CardTitle>
          <CardDescription>
            Enter your details below to build your finance dashboard.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {/* Wrap everything in a form tag and connect onSubmit */}
          <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-4">
            
            {/* Full Name Field */}
            <div className="grid gap-2">
              <Label htmlFor="full-name">Full Name</Label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input 
                  {...form.register("fullName")} // CONNECTED
                  placeholder="John Doe" 
                  className="pl-10" 
                />
              </div>
              {form.formState.errors.fullName && (
                <p className="text-xs text-red-500">{form.formState.errors.fullName.message}</p>
              )}
            </div>

            {/* Email Field */}
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input 
                  {...form.register("email")} // CONNECTED
                  type="email" 
                  placeholder="m@example.com" 
                  className="pl-10" 
                />
              </div>
              {form.formState.errors.email && (
                <p className="text-xs text-red-500">{form.formState.errors.email.message}</p>
              )}
            </div>

            {/* Password Field */}
            <div className="grid gap-2">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input 
                  {...form.register("password")} // CONNECTED
                  type="password" 
                  className="pl-10" 
                />
              </div>
              {form.formState.errors.password && (
                <p className="text-xs text-red-500">{form.formState.errors.password.message}</p>
              )}
            </div>

            {/* Submit Button */}
            <Button 
              type="submit" 
              disabled={isPending}
              className="w-full mt-4 bg-green-500 hover:bg-green-600"
            >
              {isPending ? "Creating Account..." : "Create Account"}
            </Button>
          </form>
          
          <div className="mt-4 text-center text-sm">
            Already have an account?{" "}
            <Link href="/login" className="underline text-green-400 hover:text-green-500">
              Sign in
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
