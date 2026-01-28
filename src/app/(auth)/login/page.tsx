"use client";

import {FormEvent } from 'react';
import { useRouter } from 'next/router';

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { BarChart3, Loader2 } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
// IMPORTANT: Import startTransition directly from react
import { useActionState, startTransition } from "react"; 
import { loginAction } from "@/app/actions/auth";
import Link from "next/link";

const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

type LoginFormData = z.infer<typeof loginSchema>;

export default function LoginPage() {

  const router = useRouter()
 
  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
 
    const formData = new FormData(event.currentTarget)
    const email = formData.get('email')
    const password = formData.get('password')
 
    const response = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    })
 
    if (response.ok) {
      router.push('/dashboard')
    } else {
      // Handle errors
    }
  }

  // const [state, formAction, isPending] = useActionState(loginAction, null);

  // const {
  //   register,
  //   handleSubmit,
  //   formState: { errors },
  // } = useForm<LoginFormData>({
  //   resolver: zodResolver(loginSchema),
  // });

  // const onSubmit = (data: LoginFormData) => {
  //   // 1. Manually create FormData because we are using react-hook-form
  //   const formData = new FormData();
  //   formData.append("email", data.email);
  //   formData.append("password", data.password);

  //   // 2. Wrap the formAction in startTransition to prevent the 
  //   // "called outside of transition" error and fix the network issue
  //   startTransition(() => {
  //     formAction(formData);
  //   });
  // };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-black p-4">
      <Card className="w-full max-w-md border-gray-800 bg-gray-900 text-white">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-2">
            <BarChart3 className="text-green-400 w-10 h-10" />
          </div>
          <CardTitle className="text-2xl font-bold">Login to FinBoard</CardTitle>
          <CardDescription className="text-gray-400">
            Welcome back! Please enter your details.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          
          {/* Note: No 'action' prop on the form, we handle it in onSubmit */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input 
              id="email"
                type ="email"
                className="bg-gray-800 border-gray-700 text-white focus:ring-green-400" 
                placeholder="name@example.com" 
              />
              {/* {errors.email && (
                <p className="text-xs text-red-500">{errors.email.message}</p>
              )} */}
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <Label htmlFor="password">Password</Label>
                <Link href="#" className="text-xs text-green-400 hover:underline">Forgot?</Link>
              </div>
              <Input 
                id="password" 
                type="password" 
                // {...register("password")} 
                className="bg-gray-800 border-gray-700 text-white focus:ring-green-400" 
              />
              {/* {errors.password && (
                <p className="text-xs text-red-500">{errors.password.message}</p>
              )} */}
            </div>

            {/* {state?.error && (
              <div className="text-sm p-3 bg-red-500/10 text-red-500 rounded border border-red-500/20 text-center">
                {state.error}
              </div>
            )} */}

            <Button 
              type="submit" 
              // disabled={isPending} 
              className="w-full bg-green-500 hover:bg-green-600 text-black font-bold"
            >
              {/* {isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Authenticating...
                </>
              ) : (
                "Sign In"
              )} */}
            </Button>
          </form>

          <div className="text-center text-sm text-gray-400">
            Don&apos;t have an account?{" "}
            <Link href="/signup" className="text-green-400 hover:underline font-medium">
              Sign up
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
