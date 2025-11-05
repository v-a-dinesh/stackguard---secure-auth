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
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useAuth } from "@/contexts/AuthContext";
import { Key, LogOut, AlertCircle, CheckCircle2 } from "lucide-react";
import { Logo } from "@/components/Logo";

const configSchema = z.object({
  configKey: z
    .string()
    .min(100, "Configuration key must be at least 100 characters")
    .max(1000, "Configuration key must not exceed 1000 characters"),
});

type ConfigFormData = z.infer<typeof configSchema>;

export default function ConfigurationPage() {
  const [success, setSuccess] = useState(false);
  const router = useRouter();
  const { user, isAuthenticated, setConfigurationKey, signOut } = useAuth();

  const form = useForm<ConfigFormData>({
    resolver: zodResolver(configSchema),
    defaultValues: {
      configKey: "",
    },
  });

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/");
    }
  }, [isAuthenticated, router]);

  const onSubmit = (data: ConfigFormData) => {
    setConfigurationKey(data.configKey);
    setSuccess(true);
    setTimeout(() => {
      router.push("/dashboard");
    }, 1000);
  };

  const handleSignOut = () => {
    signOut();
    router.push("/");
  };

  if (!isAuthenticated) {
    return null;
  }

  const keyLength = form.watch("configKey")?.length || 0;
  const isValidLength = keyLength >= 100 && keyLength <= 1000;

  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <div className="flex items-center gap-4">
            <Logo className="w-10 h-10" />
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Configuration</h1>
              <p className="text-gray-600 mt-1">Welcome, {user?.name}!</p>
            </div>
          </div>
          <Button variant="outline" onClick={handleSignOut}>
            <LogOut className="w-4 h-4 mr-2" />
            Sign Out
          </Button>
        </div>

        <div className="max-w-2xl mx-auto">
          <Card className="shadow-xl">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 bg-primary rounded-lg">
                  <Key className="w-6 h-6 text-white" />
                </div>
                <div>
                  <CardTitle className="text-2xl">Configuration Key</CardTitle>
                  <CardDescription>
                    Enter your configuration key to access the dashboard
                  </CardDescription>
                </div>
              </div>
            </CardHeader>

            <CardContent>
              {success && (
                <div className="mb-4 p-4 bg-green-50 border border-green-200 rounded-md flex items-center gap-2 text-green-800">
                  <CheckCircle2 className="w-5 h-5" />
                  <span className="font-medium">
                    Configuration saved! Redirecting to dashboard...
                  </span>
                </div>
              )}

              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="configKey">Configuration Key</Label>
                  <div className="relative">
                    <Input
                      id="configKey"
                      type="text"
                      placeholder="Enter your configuration key (100-1000 characters)"
                      className="pr-20"
                      {...form.register("configKey")}
                    />
                    <div
                      className={`absolute right-3 top-1/2 -translate-y-1/2 text-xs font-medium px-2 py-1 rounded ${
                        keyLength === 0
                          ? "bg-gray-100 text-gray-600"
                          : isValidLength
                          ? "bg-green-100 text-green-700"
                          : keyLength < 100
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {keyLength}/1000
                    </div>
                  </div>

                  {form.formState.errors.configKey && (
                    <div className="flex items-center gap-2 text-sm text-red-600">
                      <AlertCircle className="w-4 h-4" />
                      <span>{form.formState.errors.configKey.message}</span>
                    </div>
                  )}

                  <div className="text-sm text-muted-foreground space-y-1">
                    <p className="flex items-center gap-2">
                      <span
                        className={`w-2 h-2 rounded-full ${
                          keyLength >= 100 ? "bg-green-500" : "bg-gray-300"
                        }`}
                      />
                      Minimum 100 characters
                    </p>
                    <p className="flex items-center gap-2">
                      <span
                        className={`w-2 h-2 rounded-full ${
                          keyLength <= 1000 && keyLength > 0
                            ? "bg-green-500"
                            : keyLength > 1000
                            ? "bg-red-500"
                            : "bg-gray-300"
                        }`}
                      />
                      Maximum 1000 characters
                    </p>
                  </div>
                </div>

                <Button
                  type="submit"
                  className="w-full"
                  size="lg"
                  disabled={!isValidLength || success}
                >
                  {success ? "Redirecting..." : "Save Configuration"}
                </Button>
              </form>

              <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-md">
                <p className="text-sm text-blue-800">
                  <strong>Note:</strong> Your configuration key is securely stored
                  locally and is required to access the dashboard. Make sure to save
                  a valid key between 100 and 1000 characters.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
