

"use client";
import { signIn } from "next-auth/react"; 
import { FormEvent, useState } from 'react';
// FIX 1: Import from next/navigation, not next/router
import { useRouter } from 'next/navigation'; 
import { BarChart3 } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import Link from "next/link";

export default function LoginPage() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
 
  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();
  setError(null);
  setLoading(true);

  const formData = new FormData(event.currentTarget);
  const email = formData.get('email');
  const password = formData.get('password');

  // 2. Use NextAuth's signIn instead of fetch
  const result = await signIn("credentials", {
    email: email,
    password: password,
    redirect: false, // Prevents page reload so we can handle errors manually
  });
console.log("NextAuth Result:", result);
  if (result?.error) {
    // 3. Handle errors (NextAuth returns error if authorize() returns null)
    setError("Invalid email or password");
    setLoading(false);
  } else {
    // 4. Success! Redirect to dashboard
    router.push('/dashboard');
    router.refresh(); 
  }
}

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
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input 
                id="email"
                name="email" // FIX 3: Added name attribute so FormData can find it
                type="email"
                required
                className="bg-gray-800 border-gray-700 text-white focus:ring-green-400" 
                placeholder="name@example.com" 
              />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <Label htmlFor="password">Password</Label>
                <Link href="#" className="text-xs text-green-400 hover:underline">Forgot?</Link>
              </div>
              <Input 
                id="password" 
                name="password" // FIX 3: Added name attribute
                type="password" 
                required
                className="bg-gray-800 border-gray-700 text-white focus:ring-green-400" 
              />
            </div>

            {error && (
              <div className="text-sm p-3 bg-red-500/10 text-red-500 rounded border border-red-500/20 text-center">
                {error}
              </div>
            )}

            <Button 
              type="submit" 
              disabled={loading}
              className="w-full bg-green-500 hover:bg-green-600 text-black font-bold"
            >
              {loading ? "Authenticating..." : "Sign In"}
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

