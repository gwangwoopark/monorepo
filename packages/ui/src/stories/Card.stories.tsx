import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardAction,
  CardDescription,
  CardContent,
} from "@workspace/ui/components/card";
import { Button } from "@workspace/ui/components/button";
import { Bell, Check, X, Heart, MessageCircle, Share2, Settings, Calendar, User, Mail, Phone } from "lucide-react";

const meta = {
  title: "UI/Card",
  component: Card,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: "A flexible card component for displaying content in a contained format, built with shadcn/ui patterns."
      }
    }
  },
  tags: ["autodocs"],
  argTypes: {
    className: {
      control: "text",
      description: "Additional CSS classes to apply to the card"
    }
  },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

// Basic Stories
export const Default: Story = {
  render: (args) => (
    <div className="w-96">
      <Card {...args}>
        <CardHeader>
          <CardTitle>Card Title</CardTitle>
          <CardDescription>Card description goes here</CardDescription>
        </CardHeader>
        <CardContent>
          <p>This is the main content of the card. You can put any content here.</p>
        </CardContent>
        <CardFooter>
          <Button>Action</Button>
        </CardFooter>
      </Card>
    </div>
  ),
};

export const Simple: Story = {
  render: () => (
    <div className="w-96">
      <Card>
        <CardHeader>
          <CardTitle>Simple Card</CardTitle>
          <CardDescription>This is a simple card with just header content.</CardDescription>
        </CardHeader>
      </Card>
    </div>
  ),
};

export const WithAction: Story = {
  render: () => (
    <div className="w-96">
      <Card>
        <CardHeader>
          <CardTitle>Notification Settings</CardTitle>
          <CardDescription>Manage your notification preferences</CardDescription>
          <CardAction>
            <Button variant="ghost" size="icon">
              <Settings className="h-4 w-4" />
            </Button>
          </CardAction>
        </CardHeader>
        <CardContent>
          <p>You have 3 unread notifications</p>
        </CardContent>
      </Card>
    </div>
  ),
};

export const ProjectCard: Story = {
  render: () => (
    <div className="w-96">
      <Card>
        <CardHeader>
          <CardTitle>Create project</CardTitle>
          <CardDescription>Deploy your new project in one-click.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid w-full items-center gap-4">
            <div className="flex flex-col space-y-1.5">
              <label htmlFor="name" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                Name
              </label>
              <input
                id="name"
                placeholder="Name of your project"
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              />
            </div>
            <div className="flex flex-col space-y-1.5">
              <label htmlFor="framework" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                Framework
              </label>
              <select
                id="framework"
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <option value="next">Next.js</option>
                <option value="sveltekit">SvelteKit</option>
                <option value="astro">Astro</option>
                <option value="nuxt">Nuxt.js</option>
              </select>
            </div>
          </div>
        </CardContent>
        <CardFooter className="flex justify-between">
          <Button variant="outline">Cancel</Button>
          <Button>Deploy</Button>
        </CardFooter>
      </Card>
    </div>
  ),
};

// Korean Examples
export const KoreanDefault: Story = {
  render: () => (
    <div className="w-96">
      <Card>
        <CardHeader>
          <CardTitle>기본 카드</CardTitle>
          <CardDescription>카드 설명이 여기에 들어갑니다</CardDescription>
        </CardHeader>
        <CardContent>
          <p>카드의 주요 내용입니다. 여기에 어떤 내용이든 넣을 수 있습니다.</p>
        </CardContent>
        <CardFooter>
          <Button>확인</Button>
        </CardFooter>
      </Card>
    </div>
  ),
};

export const KoreanProfile: Story = {
  render: () => (
    <div className="w-96">
      <Card>
        <CardHeader>
          <CardTitle>김영희</CardTitle>
          <CardDescription>프론트엔드 개발자</CardDescription>
          <CardAction>
            <Button variant="ghost" size="icon">
              <Heart className="h-4 w-4" />
            </Button>
          </CardAction>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm">kim.younghee@example.com</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm">010-1234-5678</span>
            </div>
          </div>
        </CardContent>
        <CardFooter className="flex gap-2">
          <Button variant="outline" size="sm">
            <MessageCircle className="mr-2 h-4 w-4" />
            메시지
          </Button>
          <Button size="sm">
            <User className="mr-2 h-4 w-4" />
            프로필 보기
          </Button>
        </CardFooter>
      </Card>
    </div>
  ),
};

export const KoreanProject: Story = {
  render: () => (
    <div className="w-96">
      <Card>
        <CardHeader>
          <CardTitle>프로젝트 생성</CardTitle>
          <CardDescription>원클릭으로 새 프로젝트를 배포하세요.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid w-full items-center gap-4">
            <div className="flex flex-col space-y-1.5">
              <label htmlFor="project-name" className="text-sm font-medium leading-none">
                프로젝트 이름
              </label>
              <input
                id="project-name"
                placeholder="프로젝트 이름을 입력하세요"
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              />
            </div>
            <div className="flex flex-col space-y-1.5">
              <label htmlFor="framework-ko" className="text-sm font-medium leading-none">
                프레임워크
              </label>
              <select
                id="framework-ko"
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <option value="next">Next.js</option>
                <option value="react">React</option>
                <option value="vue">Vue.js</option>
                <option value="svelte">Svelte</option>
              </select>
            </div>
          </div>
        </CardContent>
        <CardFooter className="flex justify-between">
          <Button variant="outline">취소</Button>
          <Button>배포하기</Button>
        </CardFooter>
      </Card>
    </div>
  ),
};

export const KoreanNotification: Story = {
  render: () => (
    <div className="w-96">
      <Card>
        <CardHeader>
          <CardTitle>알림</CardTitle>
          <CardDescription>새로운 알림이 도착했습니다</CardDescription>
          <CardAction>
            <Button variant="ghost" size="icon">
              <X className="h-4 w-4" />
            </Button>
          </CardAction>
        </CardHeader>
        <CardContent>
          <div className="flex items-start gap-3">
            <Bell className="h-5 w-5 text-blue-600 mt-0.5" />
            <div>
              <p className="font-medium">새로운 댓글</p>
              <p className="text-sm text-muted-foreground">
                홍길동님이 당신의 게시글에 댓글을 남겼습니다.
              </p>
              <p className="text-xs text-muted-foreground mt-1">5분 전</p>
            </div>
          </div>
        </CardContent>
        <CardFooter className="flex gap-2">
          <Button variant="outline" size="sm">
            나중에 보기
          </Button>
          <Button size="sm">
            <Check className="mr-2 h-4 w-4" />
            확인
          </Button>
        </CardFooter>
      </Card>
    </div>
  ),
};

export const KoreanStats: Story = {
  render: () => (
    <div className="w-96">
      <Card>
        <CardHeader>
          <CardTitle>월간 통계</CardTitle>
          <CardDescription>이번 달 활동 요약</CardDescription>
          <CardAction>
            <Button variant="ghost" size="icon">
              <Calendar className="h-4 w-4" />
            </Button>
          </CardAction>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">2,450</div>
              <div className="text-sm text-muted-foreground">페이지뷰</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">89</div>
              <div className="text-sm text-muted-foreground">새 사용자</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">1,230</div>
              <div className="text-sm text-muted-foreground">세션</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-600">4.2분</div>
              <div className="text-sm text-muted-foreground">평균 체류시간</div>
            </div>
          </div>
        </CardContent>
        <CardFooter>
          <Button variant="outline" className="w-full">
            자세한 보고서 보기
          </Button>
        </CardFooter>
      </Card>
    </div>
  ),
};

export const KoreanBlog: Story = {
  render: () => (
    <div className="w-96">
      <Card>
        <CardHeader>
          <CardTitle>React 19의 새로운 기능들</CardTitle>
          <CardDescription>2024년 12월 10일 • 김개발</CardDescription>
          <CardAction>
            <Button variant="ghost" size="icon">
              <Share2 className="h-4 w-4" />
            </Button>
          </CardAction>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground leading-relaxed">
            React 19에서 도입된 새로운 훅과 기능들을 살펴보고, 
            실제 프로젝트에서 어떻게 활용할 수 있는지 알아봅시다. 
            서버 컴포넌트와 함께 사용하면 더욱 강력한 애플리케이션을 만들 수 있습니다.
          </p>
        </CardContent>
        <CardFooter className="flex justify-between">
          <div className="flex gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-1">
              <Heart className="h-4 w-4" />
              24
            </span>
            <span className="flex items-center gap-1">
              <MessageCircle className="h-4 w-4" />
              8
            </span>
          </div>
          <Button size="sm">읽기</Button>
        </CardFooter>
      </Card>
    </div>
  ),
};

export const CardGrid: Story = {
  render: () => (
    <div className="w-96 grid grid-cols-1 md:grid-cols-2 gap-4">
      <Card>
        <CardHeader>
          <CardTitle>팀 프로젝트</CardTitle>
          <CardDescription>진행 중인 프로젝트</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex justify-between text-sm">
            <span>진행률</span>
            <span>75%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
            <div className="bg-blue-600 h-2 rounded-full" style={{ width: '75%' }}></div>
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>새 메시지</CardTitle>
          <CardDescription>읽지 않은 메시지 3개</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>홍길동</span>
              <span>2분 전</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>김철수</span>
              <span>1시간 전</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  ),
};