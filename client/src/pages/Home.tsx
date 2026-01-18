import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { MapPin, Star, Users, Sparkles } from "lucide-react";
import { useLocation } from "wouter";
import BottomNav from "@/components/BottomNav";

export default function Home() {
  const { isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();

  const features = [
    {
      icon: MapPin,
      title: "地陪服务",
      description: "专业地陪带你深度体验当地文化",
      color: "text-primary",
    },
    {
      icon: Star,
      title: "优质体验",
      description: "精选地陪，为你提供最优质的服务",
      color: "text-yellow-500",
    },
    {
      icon: Users,
      title: "定制服务",
      description: "根据你的需求定制专属行程",
      color: "text-blue-500",
    },
    {
      icon: Sparkles,
      title: "高端定制",
      description: "专业团队为你打造独特旅程",
      color: "text-purple-500",
    },
  ];

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* 顶部导航栏 */}
      <header className="bg-primary text-primary-foreground py-4 px-4">
        <div className="container max-w-2xl mx-auto flex items-center justify-between">
          <h1 className="text-xl font-bold">陪你</h1>
          {!isAuthenticated && (
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setLocation("/login")}
            >
              登录
            </Button>
          )}
        </div>
      </header>

      {/* 主要内容区域 */}
      <main className="container max-w-2xl mx-auto px-4 py-8">
        {/* 欢迎区域 */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            欢迎来到陪你
          </h2>
          <p className="text-muted-foreground text-lg">
            找到你的专属地陪，开启难忘之旅
          </p>
        </div>

        {/* 功能特点 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-4">
                  <div className={`${feature.color} mt-1`}>
                    <Icon className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        {/* 行动召唤 */}
        <div className="text-center">
          <Button
            size="lg"
            className="h-12 px-8 text-base"
            onClick={() => setLocation("/guides")}
          >
            开始探索
          </Button>
        </div>
      </main>

      <BottomNav />
    </div>
  );
}
