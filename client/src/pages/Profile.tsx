import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card } from "@/components/ui/card";
import { toast } from "sonner";
import { useLocation } from "wouter";
import {
  FileText,
  Wallet,
  User as UserIcon,
  Shield,
  Settings,
  HelpCircle,
  Info,
  ChevronRight,
  LogOut,
} from "lucide-react";
import BottomNav from "@/components/BottomNav";

interface MenuItem {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  path?: string;
  onClick?: () => void;
  badge?: string;
}

export default function Profile() {
  const { user, loading, isAuthenticated, logout } = useAuth();
  const [, setLocation] = useLocation();

  const handleLogout = async () => {
    try {
      await logout();
      toast.success("已退出登录");
      setLocation("/login");
    } catch (error) {
      toast.error("退出登录失败");
      console.error("Logout error:", error);
    }
  };

  const handleBecomeGuide = () => {
    if (!isAuthenticated) {
      toast.error("请先登录");
      setLocation("/login");
      return;
    }
    // TODO: 跳转到地陪认证页面
    toast.info("功能开发中");
  };

  const menuSections: MenuItem[][] = [
    [
      {
        icon: FileText,
        label: "我的订单",
        onClick: () => toast.info("功能开发中"),
      },
      {
        icon: Wallet,
        label: "余额和提现",
        onClick: () => toast.info("功能开发中"),
      },
    ],
    [
      {
        icon: UserIcon,
        label: "个人资料",
        onClick: () => toast.info("功能开发中"),
      },
      {
        icon: Shield,
        label: "地陪资料编辑",
        onClick: () => toast.info("功能开发中"),
      },
      {
        icon: Settings,
        label: "设置",
        onClick: () => toast.info("功能开发中"),
      },
    ],
    [
      {
        icon: HelpCircle,
        label: "帮助中心",
        onClick: () => toast.info("功能开发中"),
      },
      {
        icon: Info,
        label: "关于我们",
        onClick: () => toast.info("功能开发中"),
      },
    ],
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-background pb-20">
        <div className="bg-primary h-48 flex items-center justify-center">
          <div className="text-primary-foreground">加载中...</div>
        </div>
        <BottomNav />
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-background pb-20">
        <div className="bg-primary h-48 flex flex-col items-center justify-center gap-4 px-4">
          <p className="text-primary-foreground text-lg">请先登录</p>
          <Button
            variant="secondary"
            onClick={() => setLocation("/login")}
            className="w-32"
          >
            去登录
          </Button>
        </div>
        <BottomNav />
      </div>
    );
  }

  // 格式化手机号（隐藏中间4位）
  const formatPhone = (phone: string) => {
    if (!phone) return "";
    return phone.replace(/(\d{3})\d{4}(\d{4})/, "$1****$2");
  };

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* 顶部用户信息区域 */}
      <div className="bg-primary pt-8 pb-16 px-4">
        <div className="flex items-center gap-4">
          <Avatar className="w-20 h-20 border-2 border-primary-foreground/20">
            <AvatarImage src={user?.email || ""} />
            <AvatarFallback className="bg-primary-foreground/10 text-primary-foreground text-xl">
              {user?.name?.[0] || "U"}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <h2 className="text-primary-foreground text-xl font-semibold mb-1">
              {user?.name || "用户"}
            </h2>
            <p className="text-primary-foreground/80 text-sm">
              {formatPhone(user?.email || "")}
            </p>
          </div>
        </div>

        {/* 认证为地陪按钮 */}
        <Button
          variant="secondary"
          className="w-full mt-6 h-10"
          onClick={handleBecomeGuide}
        >
          认证为地陪
        </Button>
      </div>

      {/* 菜单列表 */}
      <div className="container max-w-2xl mx-auto px-4 -mt-8">
        {menuSections.map((section, sectionIndex) => (
          <Card key={sectionIndex} className="mb-4 overflow-hidden">
            {section.map((item, itemIndex) => {
              const Icon = item.icon;
              const handleClick = () => {
                if (item.onClick) {
                  item.onClick();
                } else if (item.path) {
                  setLocation(item.path);
                }
              };

              return (
                <button
                  key={itemIndex}
                  onClick={handleClick}
                  className="w-full flex items-center justify-between px-4 py-4 hover:bg-accent transition-colors border-b last:border-b-0"
                >
                  <div className="flex items-center gap-3">
                    <Icon className="w-5 h-5 text-muted-foreground" />
                    <span className="text-foreground">{item.label}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {item.badge && (
                      <span className="text-xs bg-destructive text-destructive-foreground px-2 py-0.5 rounded-full">
                        {item.badge}
                      </span>
                    )}
                    <ChevronRight className="w-5 h-5 text-muted-foreground" />
                  </div>
                </button>
              );
            })}
          </Card>
        ))}

        {/* 退出登录 */}
        <Card className="mb-4">
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 px-4 py-4 hover:bg-accent transition-colors text-destructive"
          >
            <LogOut className="w-5 h-5" />
            <span>退出登录</span>
          </button>
        </Card>
      </div>

      <BottomNav />
    </div>
  );
}
