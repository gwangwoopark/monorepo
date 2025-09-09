import type { Meta, StoryObj } from "@storybook/react-vite";
import { Avatar, AvatarImage, AvatarFallback } from "@workspace/ui/components/avatar";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@workspace/ui/components/card";
import { User, Crown, Settings, Heart, MessageCircle, Star } from "lucide-react";

const meta = {
  title: "UI/Avatar",
  component: Avatar,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: "Displays an avatar image or fallback. Built with Radix UI Avatar primitive."
      }
    }
  },
  tags: ["autodocs"],
  argTypes: {
    className: {
      control: "text",
      description: "Additional CSS classes to apply to the avatar"
    }
  },
  args: {},
} satisfies Meta<typeof Avatar>;

export default meta;
type Story = StoryObj<typeof meta>;

// Basic Stories
export const Default: Story = {
  render: () => (
    <Avatar>
      <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
      <AvatarFallback>CN</AvatarFallback>
    </Avatar>
  ),
};

export const WithFallback: Story = {
  render: () => (
    <Avatar>
      <AvatarImage src="https://invalid-url.jpg" alt="Invalid" />
      <AvatarFallback>FB</AvatarFallback>
    </Avatar>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <Avatar className="size-6">
        <AvatarImage src="https://github.com/shadcn.png" alt="Small" />
        <AvatarFallback className="text-xs">S</AvatarFallback>
      </Avatar>
      <Avatar className="size-8">
        <AvatarImage src="https://github.com/shadcn.png" alt="Medium" />
        <AvatarFallback className="text-sm">M</AvatarFallback>
      </Avatar>
      <Avatar className="size-12">
        <AvatarImage src="https://github.com/shadcn.png" alt="Large" />
        <AvatarFallback>L</AvatarFallback>
      </Avatar>
      <Avatar className="size-16">
        <AvatarImage src="https://github.com/shadcn.png" alt="Extra Large" />
        <AvatarFallback className="text-lg">XL</AvatarFallback>
      </Avatar>
    </div>
  ),
};

export const WithIcons: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <Avatar>
        <AvatarFallback>
          <User className="h-4 w-4" />
        </AvatarFallback>
      </Avatar>
      <Avatar className="bg-yellow-100">
        <AvatarFallback className="bg-yellow-100 text-yellow-700">
          <Crown className="h-4 w-4" />
        </AvatarFallback>
      </Avatar>
      <Avatar className="bg-blue-100">
        <AvatarFallback className="bg-blue-100 text-blue-700">
          <Settings className="h-4 w-4" />
        </AvatarFallback>
      </Avatar>
    </div>
  ),
};

// Korean Examples
export const KoreanDefault: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <Avatar>
        <AvatarImage src="https://github.com/shadcn.png" alt="사용자 아바타" />
        <AvatarFallback>김철</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarFallback>박영</AvatarFallback>
      </Avatar>
    </div>
  ),
};

export const KoreanUserProfiles: Story = {
  render: () => (
    <div className="space-y-4">
      <h3 className="text-sm font-medium">사용자 프로필</h3>
      <div className="flex items-center gap-3">
        <Avatar>
          <AvatarImage src="https://github.com/shadcn.png" alt="김개발" />
          <AvatarFallback>김개</AvatarFallback>
        </Avatar>
        <div>
          <p className="text-sm font-medium">김개발</p>
          <p className="text-xs text-muted-foreground">프론트엔드 개발자</p>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <Avatar>
          <AvatarFallback className="bg-blue-100 text-blue-700">박디</AvatarFallback>
        </Avatar>
        <div>
          <p className="text-sm font-medium">박디자인</p>
          <p className="text-xs text-muted-foreground">UI/UX 디자이너</p>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <Avatar>
          <AvatarFallback className="bg-green-100 text-green-700">이기</AvatarFallback>
        </Avatar>
        <div>
          <p className="text-sm font-medium">이기획</p>
          <p className="text-xs text-muted-foreground">프로덕트 매니저</p>
        </div>
      </div>
    </div>
  ),
};

export const KoreanTeamList: Story = {
  render: () => (
    <div className="space-y-4">
      <h3 className="text-sm font-medium">개발팀 멤버</h3>
      <div className="space-y-3">
        {[
          { name: "김팀장", role: "팀장", status: "online", initials: "김팀" },
          { name: "이시니어", role: "시니어 개발자", status: "online", initials: "이시" },
          { name: "박주니어", role: "주니어 개발자", status: "away", initials: "박주" },
          { name: "최인턴", role: "인턴 개발자", status: "offline", initials: "최인" },
        ].map((member, i) => (
          <div key={i} className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <Avatar className="size-10">
                  <AvatarFallback className={
                    member.status === "online" ? "bg-green-100 text-green-700" :
                    member.status === "away" ? "bg-yellow-100 text-yellow-700" :
                    "bg-gray-100 text-gray-500"
                  }>
                    {member.initials}
                  </AvatarFallback>
                </Avatar>
                <div className={`absolute -bottom-0.5 -right-0.5 size-3 rounded-full border-2 border-white ${
                  member.status === "online" ? "bg-green-500" :
                  member.status === "away" ? "bg-yellow-500" :
                  "bg-gray-400"
                }`} />
              </div>
              <div>
                <p className="text-sm font-medium">{member.name}</p>
                <p className="text-xs text-muted-foreground">{member.role}</p>
              </div>
            </div>
            <div className="text-xs text-muted-foreground">
              {member.status === "online" ? "온라인" :
               member.status === "away" ? "자리비움" : "오프라인"}
            </div>
          </div>
        ))}
      </div>
    </div>
  ),
};

export const KoreanChatList: Story = {
  render: () => (
    <div className="space-y-4 w-80">
      <h3 className="text-sm font-medium">최근 대화</h3>
      <div className="space-y-3">
        {[
          { name: "개발팀 단체방", message: "내일 회의 시간 변경되었습니다", time: "오후 2:30", unread: 3, initials: "개발" },
          { name: "김동료", message: "코드 리뷰 완료했습니다!", time: "오후 1:45", unread: 1, initials: "김동" },
          { name: "박팀장", message: "프로젝트 진행 상황 공유드립니다", time: "오전 11:20", unread: 0, initials: "박팀" },
          { name: "이클라이언트", message: "요구사항 추가로 논의하고 싶습니다", time: "어제", unread: 5, initials: "이클" },
        ].map((chat, i) => (
          <div key={i} className="flex items-start gap-3 p-2 hover:bg-muted rounded-lg cursor-pointer">
            <div className="relative">
              <Avatar>
                <AvatarFallback className={i === 0 ? "bg-purple-100 text-purple-700" : ""}>{chat.initials}</AvatarFallback>
              </Avatar>
              {chat.unread > 0 && (
                <div className="absolute -top-1 -right-1 size-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                  {chat.unread > 9 ? "9+" : chat.unread}
                </div>
              )}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium truncate">{chat.name}</p>
                <span className="text-xs text-muted-foreground">{chat.time}</span>
              </div>
              <p className="text-sm text-muted-foreground truncate">{chat.message}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  ),
};

export const KoreanSocialFeed: Story = {
  render: () => (
    <div className="space-y-4 w-96">
      <h3 className="text-sm font-medium">소셜 피드</h3>
      <div className="space-y-4">
        {[
          { 
            name: "김블로거", 
            username: "@kimblogger", 
            content: "오늘 새로운 React 19 기능들에 대해 블로그 포스팅했습니다! 많은 관심 부탁드려요 🚀",
            time: "2시간 전",
            likes: 24,
            comments: 8,
            initials: "김블"
          },
          { 
            name: "박개발자", 
            username: "@parkdev", 
            content: "TypeScript 5.3 업데이트 후 성능이 정말 좋아졌네요. 컴파일 속도가 30% 향상된 것 같습니다.",
            time: "4시간 전",
            likes: 15,
            comments: 3,
            initials: "박개"
          },
          { 
            name: "이디자이너", 
            username: "@leedesign", 
            content: "새로운 디자인 시스템 컴포넌트들 작업 중입니다. 피그마 링크 곧 공유할게요!",
            time: "6시간 전",
            likes: 32,
            comments: 12,
            initials: "이디"
          },
        ].map((post, i) => (
          <Card key={i}>
            <CardContent>
              <div className="flex items-start gap-3">
                <Avatar>
                  <AvatarFallback className={
                    i === 0 ? "bg-blue-100 text-blue-700" :
                    i === 1 ? "bg-green-100 text-green-700" :
                    "bg-purple-100 text-purple-700"
                  }>
                    {post.initials}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-sm">{post.name}</span>
                    <span className="text-muted-foreground text-xs">{post.username}</span>
                    <span className="text-muted-foreground text-xs">·</span>
                    <span className="text-muted-foreground text-xs">{post.time}</span>
                  </div>
                  <p className="text-sm mt-1 leading-relaxed">{post.content}</p>
                  <div className="flex items-center gap-4 mt-3">
                    <div className="flex items-center gap-1 text-muted-foreground hover:text-red-500 cursor-pointer">
                      <Heart className="h-4 w-4" />
                      <span className="text-xs">{post.likes}</span>
                    </div>
                    <div className="flex items-center gap-1 text-muted-foreground hover:text-blue-500 cursor-pointer">
                      <MessageCircle className="h-4 w-4" />
                      <span className="text-xs">{post.comments}</span>
                    </div>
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

export const KoreanReviewSystem: Story = {
  render: () => (
    <div className="space-y-4 w-96">
      <h3 className="text-sm font-medium">상품 리뷰</h3>
      <div className="space-y-4">
        {[
          { 
            name: "김구매자", 
            rating: 5, 
            review: "정말 만족스러운 제품입니다. 배송도 빠르고 품질도 훌륭해요!",
            date: "2024.01.15",
            verified: true,
            initials: "김구"
          },
          { 
            name: "박사용자", 
            rating: 4, 
            review: "대체로 좋습니다. 다만 색상이 사진과 조금 달랐어요.",
            date: "2024.01.12",
            verified: true,
            initials: "박사"
          },
          { 
            name: "이고객", 
            rating: 5, 
            review: "재구매 의사 있어요. 가성비 최고입니다!",
            date: "2024.01.10",
            verified: false,
            initials: "이고"
          },
        ].map((review, i) => (
          <Card key={i}>
            <CardContent>
              <div className="flex items-start gap-3">
                <Avatar>
                  <AvatarFallback className="bg-orange-100 text-orange-700">
                    {review.initials}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-sm">{review.name}</span>
                    {review.verified && (
                      <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">
                        구매 확인
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-1 mt-1">
                    {Array.from({ length: 5 }, (_, i) => (
                      <Star key={i} className={`h-3 w-3 ${
                        i < review.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                      }`} />
                    ))}
                    <span className="text-xs text-muted-foreground ml-2">{review.date}</span>
                  </div>
                  <p className="text-sm mt-2 leading-relaxed">{review.review}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  ),
};

export const AvatarGroup: Story = {
  render: () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-sm font-medium mb-3">프로젝트 참여자</h3>
        <div className="flex -space-x-2">
          <Avatar className="border-2 border-white">
            <AvatarImage src="https://github.com/shadcn.png" alt="사용자 1" />
            <AvatarFallback>김1</AvatarFallback>
          </Avatar>
          <Avatar className="border-2 border-white">
            <AvatarFallback className="bg-blue-100 text-blue-700">박2</AvatarFallback>
          </Avatar>
          <Avatar className="border-2 border-white">
            <AvatarFallback className="bg-green-100 text-green-700">이3</AvatarFallback>
          </Avatar>
          <Avatar className="border-2 border-white">
            <AvatarFallback className="bg-purple-100 text-purple-700">최4</AvatarFallback>
          </Avatar>
          <Avatar className="border-2 border-white bg-muted">
            <AvatarFallback className="text-xs">+3</AvatarFallback>
          </Avatar>
        </div>
      </div>
      
      <div>
        <h3 className="text-sm font-medium mb-3">회의 참석자 (12명)</h3>
        <div className="flex flex-wrap gap-2">
          {Array.from({ length: 8 }, (_, i) => (
            <Avatar key={i} className="size-10">
              <AvatarFallback className={`${
                i % 4 === 0 ? "bg-red-100 text-red-700" :
                i % 4 === 1 ? "bg-blue-100 text-blue-700" :
                i % 4 === 2 ? "bg-green-100 text-green-700" :
                "bg-purple-100 text-purple-700"
              }`}>
                {`참${i + 1}`}
              </AvatarFallback>
            </Avatar>
          ))}
          <Avatar className="size-10">
            <AvatarFallback className="bg-muted text-muted-foreground text-xs">
              +4
            </AvatarFallback>
          </Avatar>
        </div>
      </div>
    </div>
  ),
};