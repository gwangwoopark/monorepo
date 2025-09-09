import type { Meta, StoryObj } from "@storybook/react-vite";
import { Badge } from "@workspace/ui/components/badge";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@workspace/ui/components/card";
import { Avatar, AvatarFallback } from "@workspace/ui/components/avatar";
import { 
  CheckCircle, 
  Clock, 
  AlertTriangle, 
  XCircle, 
  Star,
  Zap,
  Shield,
  Crown,
  Truck,
  Heart,
  MessageSquare,
  Bookmark,
  Eye,
  TrendingUp,
  Gift
} from "lucide-react";

const meta = {
  title: "UI/Badge",
  component: Badge,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: "Displays a badge or a component that looks like a badge. Built with class-variance-authority and supports multiple variants."
      }
    }
  },
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["default", "secondary", "destructive", "outline"],
      description: "The visual style variant of the badge",
      defaultValue: "default"
    },
    asChild: {
      control: "boolean",
      description: "Change the component to the passed child component",
      defaultValue: false
    }
  },
  args: {
    variant: "default",
    children: "Badge"
  },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

// Basic Stories
export const Default: Story = {
  render: () => <Badge>Badge</Badge>,
};

export const Variants: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <Badge variant="default">Default</Badge>
      <Badge variant="secondary">Secondary</Badge>
      <Badge variant="outline">Outline</Badge>
      <Badge variant="destructive">Destructive</Badge>
    </div>
  ),
};

export const WithIcons: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <Badge variant="default">
        <CheckCircle className="mr-1 size-3" />
        Completed
      </Badge>
      <Badge variant="secondary">
        <Clock className="mr-1 size-3" />
        Pending
      </Badge>
      <Badge variant="outline">
        <AlertTriangle className="mr-1 size-3" />
        Warning
      </Badge>
      <Badge variant="destructive">
        <XCircle className="mr-1 size-3" />
        Failed
      </Badge>
    </div>
  ),
};

export const AsLink: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <Badge asChild variant="default">
        <a href="#" className="cursor-pointer">
          Clickable Badge
        </a>
      </Badge>
      <Badge asChild variant="outline">
        <a href="#" className="cursor-pointer">
          <Star className="mr-1 size-3" />
          Link Badge
        </a>
      </Badge>
    </div>
  ),
};

// Korean Examples
export const KoreanVariants: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <Badge variant="default">기본</Badge>
      <Badge variant="secondary">보조</Badge>
      <Badge variant="outline">외곽선</Badge>
      <Badge variant="destructive">위험</Badge>
    </div>
  ),
};

export const KoreanStatus: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Badge variant="default">
        <CheckCircle className="mr-1 size-3" />
        완료
      </Badge>
      <Badge variant="secondary">
        <Clock className="mr-1 size-3" />
        진행중
      </Badge>
      <Badge variant="outline">
        <AlertTriangle className="mr-1 size-3" />
        검토중
      </Badge>
      <Badge variant="destructive">
        <XCircle className="mr-1 size-3" />
        실패
      </Badge>
      <Badge className="bg-green-100 text-green-700 border-green-200">
        <Zap className="mr-1 size-3" />
        활성
      </Badge>
      <Badge className="bg-purple-100 text-purple-700 border-purple-200">
        <Crown className="mr-1 size-3" />
        프리미엄
      </Badge>
    </div>
  ),
};

export const KoreanTaskBoard: Story = {
  render: () => (
    <div className="space-y-4 w-96">
      <h3 className="text-lg font-semibold">작업 보드</h3>
      <div className="space-y-3">
        {[
          { 
            title: "사용자 인증 시스템 개발", 
            status: "완료", 
            priority: "높음", 
            assignee: "김개발",
            variant: "default" as const,
            priorityColor: "bg-red-100 text-red-700 border-red-200"
          },
          { 
            title: "데이터베이스 스키마 설계", 
            status: "진행중", 
            priority: "중간", 
            assignee: "박백엔드",
            variant: "secondary" as const,
            priorityColor: "bg-yellow-100 text-yellow-700 border-yellow-200"
          },
          { 
            title: "UI 컴포넌트 라이브러리 구축", 
            status: "검토중", 
            priority: "낮음", 
            assignee: "이프론트",
            variant: "outline" as const,
            priorityColor: "bg-blue-100 text-blue-700 border-blue-200"
          },
        ].map((task, i) => (
          <Card key={i}>
            <CardHeader>
              <CardTitle className="text-base">{task.title}</CardTitle>
              <CardDescription>담당자: {task.assignee}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <Badge variant={task.variant}>{task.status}</Badge>
                <Badge className={task.priorityColor}>{task.priority}</Badge>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  ),
};

export const KoreanEcommerce: Story = {
  render: () => (
    <div className="space-y-4 w-80">
      <h3 className="text-lg font-semibold">상품 목록</h3>
      <div className="space-y-3">
        {[
          { 
            name: "무선 블루투스 헤드폰", 
            price: "₩159,000", 
            badges: [
              { text: "무료배송", variant: "default" as const, icon: Truck },
              { text: "베스트", variant: "secondary" as const, icon: Star },
              { text: "할인중", className: "bg-red-100 text-red-700 border-red-200", icon: Gift }
            ]
          },
          { 
            name: "스마트 워치", 
            price: "₩299,000", 
            badges: [
              { text: "신상품", className: "bg-green-100 text-green-700 border-green-200", icon: Zap },
              { text: "품질보증", variant: "outline" as const, icon: Shield }
            ]
          },
          { 
            name: "노트북 거치대", 
            price: "₩49,000", 
            badges: [
              { text: "마감임박", variant: "destructive" as const, icon: Clock }
            ]
          },
        ].map((product, i) => (
          <Card key={i}>
            <CardHeader>
              <CardTitle className="text-base">{product.name}</CardTitle>
              <CardDescription className="text-lg font-semibold text-blue-600">
                {product.price}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {product.badges.map((badge, j) => (
                  <Badge 
                    key={j} 
                    variant={badge.variant} 
                    className={badge.className}
                  >
                    {badge.icon && <badge.icon className="mr-1 size-3" />}
                    {badge.text}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  ),
};

export const KoreanUserProfile: Story = {
  render: () => (
    <div className="space-y-4 w-80">
      <h3 className="text-lg font-semibold">사용자 프로필</h3>
      <div className="space-y-4">
        {[
          { 
            name: "김전문가", 
            role: "시니어 개발자", 
            skills: ["React", "TypeScript", "Node.js", "Python"],
            level: "전문가",
            verified: true,
            initials: "김전"
          },
          { 
            name: "박디자이너", 
            role: "UI/UX 디자이너", 
            skills: ["Figma", "Sketch", "Adobe XD", "Prototyping"],
            level: "중급자",
            verified: true,
            initials: "박디"
          },
          { 
            name: "이신입", 
            role: "주니어 개발자", 
            skills: ["HTML", "CSS", "JavaScript"],
            level: "초급자",
            verified: false,
            initials: "이신"
          },
        ].map((user, i) => (
          <Card key={i}>
            <CardContent>
              <div className="flex items-start gap-3">
                <Avatar className="size-12">
                  <AvatarFallback className={
                    i === 0 ? "bg-blue-100 text-blue-700" :
                    i === 1 ? "bg-purple-100 text-purple-700" :
                    "bg-green-100 text-green-700"
                  }>
                    {user.initials}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="font-medium">{user.name}</h4>
                    {user.verified && (
                      <Badge variant="secondary">
                        <Shield className="mr-1 size-3" />
                        인증됨
                      </Badge>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">{user.role}</p>
                  <div className="flex items-center gap-2 mb-2">
                    <Badge className={
                      user.level === "전문가" ? "bg-purple-100 text-purple-700 border-purple-200" :
                      user.level === "중급자" ? "bg-blue-100 text-blue-700 border-blue-200" :
                      "bg-green-100 text-green-700 border-green-200"
                    }>
                      {user.level}
                    </Badge>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {user.skills.map((skill, j) => (
                      <Badge key={j} variant="outline" className="text-xs">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  ),
};

export const KoreanBlogPosts: Story = {
  render: () => (
    <div className="space-y-4 w-96">
      <h3 className="text-lg font-semibold">최신 블로그 포스트</h3>
      <div className="space-y-3">
        {[
          { 
            title: "React 19의 새로운 기능들", 
            category: "개발", 
            tags: ["React", "JavaScript", "Frontend"],
            readTime: "5분",
            views: 1234,
            likes: 45,
            bookmarked: true,
            trending: true
          },
          { 
            title: "TypeScript 5.3 마이그레이션 가이드", 
            category: "튜토리얼", 
            tags: ["TypeScript", "Migration"],
            readTime: "8분",
            views: 856,
            likes: 32,
            bookmarked: false,
            trending: false
          },
          { 
            title: "웹 성능 최적화 방법들", 
            category: "성능", 
            tags: ["Performance", "Optimization", "Web"],
            readTime: "12분",
            views: 2103,
            likes: 78,
            bookmarked: true,
            trending: true
          },
        ].map((post, i) => (
          <Card key={i}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <CardTitle className="text-base">{post.title}</CardTitle>
                <div className="flex items-center gap-1">
                  {post.trending && (
                    <Badge className="bg-orange-100 text-orange-700 border-orange-200">
                      <TrendingUp className="mr-1 size-3" />
                      인기
                    </Badge>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="secondary">{post.category}</Badge>
                <Badge variant="outline">
                  <Clock className="mr-1 size-3" />
                  {post.readTime}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex flex-wrap gap-1">
                  {post.tags.map((tag, j) => (
                    <Badge key={j} variant="outline" className="text-xs">
                      #{tag}
                    </Badge>
                  ))}
                </div>
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <div className="flex items-center gap-4">
                    <span className="flex items-center gap-1">
                      <Eye className="size-3" />
                      {post.views.toLocaleString()}
                    </span>
                    <span className="flex items-center gap-1">
                      <Heart className="size-3" />
                      {post.likes}
                    </span>
                  </div>
                  {post.bookmarked && (
                    <Badge variant="outline" className="text-xs">
                      <Bookmark className="mr-1 size-3" />
                      북마크됨
                    </Badge>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  ),
};

export const KoreanNotifications: Story = {
  render: () => (
    <div className="space-y-4 w-80">
      <h3 className="text-lg font-semibold">알림</h3>
      <div className="space-y-2">
        {[
          { 
            message: "새로운 댓글이 달렸습니다", 
            type: "댓글", 
            time: "5분 전",
            unread: true,
            icon: MessageSquare
          },
          { 
            message: "프로젝트 마감일이 다가옵니다", 
            type: "마감일", 
            time: "1시간 전",
            unread: true,
            icon: Clock
          },
          { 
            message: "팀원이 작업을 완료했습니다", 
            type: "작업", 
            time: "3시간 전",
            unread: false,
            icon: CheckCircle
          },
          { 
            message: "시스템 업데이트가 완료되었습니다", 
            type: "시스템", 
            time: "어제",
            unread: false,
            icon: Zap
          },
        ].map((notification, i) => (
          <Card key={i} className={notification.unread ? "border-blue-200 bg-blue-50/50" : ""}>
            <CardContent className="pt-3">
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-3">
                  <div className={`p-1 rounded-full ${
                    notification.type === "댓글" ? "bg-green-100" :
                    notification.type === "마감일" ? "bg-red-100" :
                    notification.type === "작업" ? "bg-blue-100" :
                    "bg-purple-100"
                  }`}>
                    <notification.icon className={`size-4 ${
                      notification.type === "댓글" ? "text-green-600" :
                      notification.type === "마감일" ? "text-red-600" :
                      notification.type === "작업" ? "text-blue-600" :
                      "text-purple-600"
                    }`} />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm">{notification.message}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge variant="outline" className="text-xs">
                        {notification.type}
                      </Badge>
                      <span className="text-xs text-muted-foreground">{notification.time}</span>
                    </div>
                  </div>
                </div>
                {notification.unread && (
                  <Badge className="bg-blue-100 text-blue-700 border-blue-200 text-xs">
                    새로운 알림
                  </Badge>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  ),
};