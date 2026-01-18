import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Smartphone, Lock } from "lucide-react";
import TopNav from "@/components/TopNav";

export default function Login() {
  const [, setLocation] = useLocation();
  const [formData, setFormData] = useState({
    phone: "",
    password: "",
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // 表单验证
    if (!formData.phone || !formData.password) {
      toast.error("请填写手机号和密码");
      return;
    }

    if (!/^1[3-9]\d{9}$/.test(formData.phone)) {
      toast.error("请输入正确的手机号");
      return;
    }

    setIsLoading(true);

    try {
      // TODO: 调用登录API
      // const result = await trpc.auth.login.mutate({
      //   phone: formData.phone,
      //   password: formData.password,
      // });

      // 模拟API调用
      await new Promise((resolve) => setTimeout(resolve, 1000));

      toast.success("登录成功");
      setLocation("/");
    } catch (error) {
      toast.error("登录失败，请检查手机号和密码");
      console.error("Login error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <TopNav title="登录" showBack />

      <div className="container max-w-md mx-auto pt-12 pb-20 px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-2">欢迎回来</h2>
          <p className="text-muted-foreground">登录您的账号</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* 手机号 */}
          <div className="space-y-2">
            <Label htmlFor="phone">手机号</Label>
            <div className="relative">
              <Smartphone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                id="phone"
                type="tel"
                placeholder="请输入手机号"
                value={formData.phone}
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
                className="pl-10"
                maxLength={11}
                disabled={isLoading}
              />
            </div>
          </div>

          {/* 密码 */}
          <div className="space-y-2">
            <Label htmlFor="password">密码</Label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                id="password"
                type="password"
                placeholder="请输入密码"
                value={formData.password}
                onChange={(e) =>
                  setFormData({ ...formData, password: e.target.value })
                }
                className="pl-10"
                maxLength={20}
                disabled={isLoading}
              />
            </div>
          </div>

          {/* 忘记密码 */}
          <div className="flex justify-end">
            <button
              type="button"
              className="text-sm text-primary hover:underline"
              onClick={() => toast.info("功能开发中")}
            >
              忘记密码？
            </button>
          </div>

          {/* 登录按钮 */}
          <Button
            type="submit"
            className="w-full h-12 text-base"
            disabled={isLoading}
          >
            {isLoading ? "登录中..." : "登录"}
          </Button>

          {/* 没有账号 */}
          <div className="text-center text-sm text-muted-foreground">
            还没有账号？{" "}
            <Link href="/register">
              <span className="text-primary font-medium">立即注册</span>
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
