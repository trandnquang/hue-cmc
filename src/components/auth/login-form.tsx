"use client";

import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useRouter, useSearchParams } from "next/navigation";
import { signIn } from "next-auth/react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { AlertCircle } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

const loginSchema = z.object({
  username: z.string().min(1, { message: "Tên đăng nhập không được để trống" }),
  password: z.string().min(1, { message: "Mật khẩu không được để trống" }),
});

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") || "/dashboard";

  const [error, setError] = useState<string | undefined>("");
  const [isPending, startTransition] = useTransition();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<z.infer<typeof loginSchema>>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      username: "",
      password: "",
    },
  });

  const onSubmit = (values: z.infer<typeof loginSchema>) => {
    setError("");
    startTransition(async () => {
      const response = await signIn("credentials", {
        username: values.username,
        password: values.password,
        redirect: false,
      });

      if (response?.error) {
        setError("Tên đăng nhập hoặc mật khẩu không chính xác.");
      } else {
        router.push(callbackUrl);
        router.refresh();
      }
    });
  };

  return (
    <Card className="w-full max-w-md shadow-xl border-border/50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <CardHeader className="space-y-1 pb-6">
        <div className="flex justify-center mb-4">
          <div className="h-16 w-16 bg-primary/10 rounded-full flex items-center justify-center">
            {/* Placeholder cho Logo */}
            <span className="text-2xl font-bold text-primary">H</span>
          </div>
        </div>
        <CardTitle className="text-2xl font-bold tracking-tight text-center">
          Cổ Phục Huế
        </CardTitle>
        <CardDescription className="text-center text-muted-foreground">
          Đăng nhập vào hệ thống quản lý cửa hàng
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="username">Tên đăng nhập</Label>
            <Input
              id="username"
              type="text"
              placeholder="VD: admin, letan01..."
              disabled={isPending}
              {...register("username")}
            />
            {errors.username && (
              <p className="text-sm font-medium text-destructive">{errors.username.message}</p>
            )}
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="password">Mật khẩu</Label>
              <Button variant="link" className="p-0 h-auto text-xs font-normal" type="button" disabled>
                Quên mật khẩu?
              </Button>
            </div>
            <Input
              id="password"
              type="password"
              placeholder="••••••••"
              disabled={isPending}
              {...register("password")}
            />
            {errors.password && (
              <p className="text-sm font-medium text-destructive">{errors.password.message}</p>
            )}
          </div>

          {error && (
            <Alert variant="destructive" className="mt-4">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Lỗi đăng nhập</AlertTitle>
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <Button type="submit" className="w-full mt-6" disabled={isPending}>
            {isPending ? "Đang xử lý..." : "Đăng nhập"}
          </Button>
        </form>
      </CardContent>
      <CardFooter className="flex flex-col border-t px-6 py-4">
        <div className="text-sm text-center text-muted-foreground w-full">
          Demo: <b>admin</b> / <b>letan01</b> / <b>thukho01</b><br/>
          (Mật khẩu chung: <i>password123</i>)
        </div>
      </CardFooter>
    </Card>
  );
}
