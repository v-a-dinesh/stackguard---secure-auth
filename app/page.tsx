"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useAuth } from "@/contexts/AuthContext";
import { AlertCircle } from "lucide-react";
import { Logo } from "@/components/Logo";

const signInSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

const signUpSchema = z.object({
  firstName: z.string().min(2, "First name must be at least 2 characters"),
  lastName: z.string().min(2, "Last name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

type SignInFormData = z.infer<typeof signInSchema>;
type SignUpFormData = z.infer<typeof signUpSchema>;

export default function AuthPage() {
  const [isSignIn, setIsSignIn] = useState(true);
  const [error, setError] = useState("");
  const router = useRouter();
  const { signIn, signUp, isAuthenticated } = useAuth();

  const signInForm = useForm<SignInFormData>({
    resolver: zodResolver(signInSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const signUpForm = useForm<SignUpFormData>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  useEffect(() => {
    if (isAuthenticated) {
      router.push("/configuration");
    }
  }, [isAuthenticated, router]);

  const onSignIn = async (data: SignInFormData) => {
    setError("");
    const success = await signIn(data.email, data.password);
    if (success) {
      router.push("/configuration");
    } else {
      setError("Invalid email or password");
    }
  };

  const onSignUp = async (data: SignUpFormData) => {
    setError("");
    const fullName = `${data.firstName} ${data.lastName}`;
    const success = await signUp(fullName, data.email, data.password);
    if (success) {
      router.push("/configuration");
    } else {
      setError("Email already exists");
    }
  };

  const toggleMode = () => {
    setIsSignIn(!isSignIn);
    setError("");
    signInForm.reset();
    signUpForm.reset();
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 via-white to-blue-50 p-4 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>
      
      <Card className="w-full max-w-[440px] border border-purple-100/50 shadow-luxury-lg glass-effect relative z-10 backdrop-blur-sm">
        <CardHeader className="space-y-6 text-center pb-6">
          <div className="flex items-center justify-center gap-2.5 animate-fade-in">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg blur-sm opacity-50"></div>
              <Logo className="w-8 h-8 relative z-10" />
            </div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">Stackguard</h1>
          </div>
          <div className="animate-fade-in-up">
            <CardTitle className="text-2xl font-bold mb-3 leading-tight bg-gradient-to-r from-gray-900 via-purple-900 to-gray-900 bg-clip-text text-transparent">
              {isSignIn ? "Welcome back to Stackguard" : "Welcome to Stackguard"}
            </CardTitle>
            <CardDescription className="text-sm text-gray-600 leading-relaxed">
              {isSignIn
                ? "We are happy to see you again. Let's start by logging into your account"
                : "Secure your codebase with advanced secret scanning security best practices"}
            </CardDescription>
          </div>
        </CardHeader>

        <CardContent>
          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-md flex items-center gap-2 text-red-800">
              <AlertCircle className="w-4 h-4" />
              <span className="text-sm">{error}</span>
            </div>
          )}

          {isSignIn ? (
            <form onSubmit={signInForm.handleSubmit(onSignIn)} className="space-y-4">
              <div className="space-y-2">
                <Input
                  id="signin-email"
                  type="email"
                  placeholder="Enter email ID"
                  className="bg-gray-50/50 h-11 rounded-lg border-gray-200 focus:border-purple-400 focus:ring-2 focus:ring-purple-100 transition-all duration-200 hover:bg-white"
                  {...signInForm.register("email")}
                />
                {signInForm.formState.errors.email && (
                  <p className="text-sm text-red-600">
                    {signInForm.formState.errors.email.message}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Input
                  id="signin-password"
                  type="password"
                  placeholder="Enter password"
                  className="bg-gray-50/50 h-11 rounded-lg border-gray-200 focus:border-purple-400 focus:ring-2 focus:ring-purple-100 transition-all duration-200 hover:bg-white"
                  {...signInForm.register("password")}
                />
                {signInForm.formState.errors.password && (
                  <p className="text-sm text-red-600">
                    {signInForm.formState.errors.password.message}
                  </p>
                )}
              </div>

              <Button type="submit" className="w-full h-11 text-sm font-semibold bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white rounded-lg shadow-lg hover:shadow-xl transform hover:scale-[1.02] transition-all duration-200" size="lg">
                Sign in
              </Button>
            </form>
          ) : (
            <form onSubmit={signUpForm.handleSubmit(onSignUp)} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Input
                    id="signup-firstname"
                    type="text"
                    placeholder="Enter first name"
                    className="bg-gray-50/50 h-11 rounded-lg border-gray-200 focus:border-purple-400 focus:ring-2 focus:ring-purple-100 transition-all duration-200 hover:bg-white"
                    {...signUpForm.register("firstName")}
                  />
                  {signUpForm.formState.errors.firstName && (
                    <p className="text-sm text-red-600">
                      {signUpForm.formState.errors.firstName.message}
                    </p>
                  )}
                </div>
                <div className="space-y-2">
                  <Input
                    id="signup-lastname"
                    type="text"
                    placeholder="Enter last name"
                    className="bg-gray-50/50 h-11 rounded-lg border-gray-200 focus:border-purple-400 focus:ring-2 focus:ring-purple-100 transition-all duration-200 hover:bg-white"
                    {...signUpForm.register("lastName")}
                  />
                  {signUpForm.formState.errors.lastName && (
                    <p className="text-sm text-red-600">
                      {signUpForm.formState.errors.lastName.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <Input
                  id="signup-email"
                  type="email"
                  placeholder="Enter email ID"
                  className="bg-gray-50/50 h-11 rounded-lg border-gray-200 focus:border-purple-400 focus:ring-2 focus:ring-purple-100 transition-all duration-200 hover:bg-white"
                  {...signUpForm.register("email")}
                />
                {signUpForm.formState.errors.email && (
                  <p className="text-sm text-red-600">
                    {signUpForm.formState.errors.email.message}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Input
                  id="signup-password"
                  type="password"
                  placeholder="Enter password"
                  className="bg-gray-50/50 h-11 rounded-lg border-gray-200 focus:border-purple-400 focus:ring-2 focus:ring-purple-100 transition-all duration-200 hover:bg-white"
                  {...signUpForm.register("password")}
                />
                {signUpForm.formState.errors.password && (
                  <p className="text-sm text-red-600">
                    {signUpForm.formState.errors.password.message}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Input
                  id="signup-confirm"
                  type="password"
                  placeholder="Confirm password"
                  className="bg-gray-50/50 h-11 rounded-lg border-gray-200 focus:border-purple-400 focus:ring-2 focus:ring-purple-100 transition-all duration-200 hover:bg-white"
                  {...signUpForm.register("confirmPassword")}
                />
                {signUpForm.formState.errors.confirmPassword && (
                  <p className="text-sm text-red-600">
                    {signUpForm.formState.errors.confirmPassword.message}
                  </p>
                )}
              </div>

              <Button type="submit" className="w-full h-11 text-sm font-semibold bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white rounded-lg shadow-lg hover:shadow-xl transform hover:scale-[1.02] transition-all duration-200" size="lg">
                Create account
              </Button>
            </form>
          )}
        </CardContent>

        <CardFooter className="flex flex-col space-y-3 pt-4">
          <div className="text-xs text-center text-gray-600 leading-relaxed">
            {isSignIn ? (
              <>
                Don&apos;t have an account?{" "}
                <button
                  type="button"
                  onClick={toggleMode}
                  className="text-[#7C3AED] font-semibold hover:underline"
                >
                  Sign up
                </button>
              </>
            ) : (
              <>
                By continuing, you agree to our{" "}
                <span className="underline cursor-pointer font-medium">Terms of Service</span> and{" "}
                <span className="underline cursor-pointer font-medium">Privacy Policy</span>
              </>
            )}
          </div>
          {!isSignIn && (
            <div className="text-xs text-center text-gray-600">
              Already have an account?{" "}
              <button
                type="button"
                onClick={toggleMode}
                className="text-[#7C3AED] font-semibold hover:underline"
              >
                Sign in
              </button>
            </div>
          )}
        </CardFooter>
      </Card>
    </div>
  );
}
