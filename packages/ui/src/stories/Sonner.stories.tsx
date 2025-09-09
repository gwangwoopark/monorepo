import type { Meta, StoryObj } from "@storybook/react-vite";
import { Toaster } from "@workspace/ui/components/sonner";
import { Button } from "@workspace/ui/components/button";
import { toast } from "sonner";
import { 
  CheckCircle, 
  XCircle, 
  Download,
  Upload,
  Mail,
  Bell,
  Settings,
  User,
  Heart,
  Copy,
  Trash2
} from "lucide-react";

const meta = {
  title: "UI/Sonner",
  component: Toaster,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: "An opinionated toast component for React. Built with Sonner library and styled with shadcn/ui patterns."
      }
    }
  },
  tags: ["autodocs"],
  argTypes: {
    position: {
      control: "select",
      options: ["top-left", "top-right", "bottom-left", "bottom-right", "top-center", "bottom-center"],
      description: "Position of the toasts",
      defaultValue: "bottom-right"
    },
    expand: {
      control: "boolean",
      description: "Expand toasts by default",
      defaultValue: true
    },
    richColors: {
      control: "boolean", 
      description: "Enable rich colors for different toast types",
      defaultValue: false
    },
    closeButton: {
      control: "boolean",
      description: "Show close button on toasts",
      defaultValue: false
    }
  },
  args: {
    position: "top-center",
    expand: true,
    richColors: false,
    closeButton: false
  },
} satisfies Meta<typeof Toaster>;

export default meta;
type Story = StoryObj<typeof meta>;

// Basic Stories
export const Default: Story = {
  render: (args) => (
    <div className="flex flex-col justify-center items-center h-56">
      <Toaster {...args} />
      <Button 
        onClick={() => toast("Hello, World!")}
      >
        Show Toast
      </Button>
    </div>
  ),
};

export const ToastTypes: Story = {
  render: () => (
    <div className="flex flex-col justify-center items-center h-56">
      <Toaster position="bottom-center" />
      <div className="flex flex-wrap gap-2">
        <Button onClick={() => toast("Default toast message")}>
          Default
        </Button>
        <Button 
          variant="secondary"
          onClick={() => toast.success("Success! Task completed successfully.")}
        >
          Success
        </Button>
        <Button 
          variant="outline"
          onClick={() => toast.info("This is an informational message.")}
        >
          Info
        </Button>
        <Button 
          variant="outline"
          onClick={() => toast.warning("Warning: Please check your input.")}
        >
          Warning
        </Button>
        <Button 
          variant="destructive"
          onClick={() => toast.error("Error: Something went wrong.")}
        >
          Error
        </Button>
      </div>
    </div>
  ),
};

export const WithIcons: Story = {
  render: () => (
    <div className="flex flex-col justify-center items-center h-56">
      <Toaster position="bottom-center" />
      <div className="flex flex-wrap gap-2">
        <Button onClick={() => toast.success("File saved!", {
          icon: <CheckCircle className="h-4 w-4" />
        })}>
          Success with Icon
        </Button>
        <Button 
          variant="destructive"
          onClick={() => toast.error("Failed to delete!", {
            icon: <XCircle className="h-4 w-4" />
          })}
        >
          Error with Icon
        </Button>
        <Button 
          variant="outline"
          onClick={() => toast("New notification", {
            icon: <Bell className="h-4 w-4" />
          })}
        >
          Info with Icon
        </Button>
      </div>
    </div>
  ),
};

export const WithActions: Story = {
  render: () => (
    <div className="flex flex-col justify-center items-center h-56">
      <Toaster position="bottom-center" />
      <div className="flex flex-wrap gap-2">
        <Button onClick={() => toast("Event has been created", {
          description: "Sunday, December 03, 2023 at 9:00 AM",
          action: {
            label: "Undo",
            onClick: () => console.log("Undo")
          }
        })}>
          Toast with Action
        </Button>
        <Button 
          variant="outline"
          onClick={() => toast.success("Email sent!", {
            description: "Your message has been delivered successfully.",
            action: {
              label: "View",
              onClick: () => console.log("View email")
            }
          })}
        >
          Success with Action
        </Button>
      </div>
    </div>
  ),
};

// Korean Examples
export const KoreanDefault: Story = {
  render: () => (
    <div className="flex flex-col justify-center items-center h-56">
      <Toaster position="top-center" />
      <Button onClick={() => toast("안녕하세요, 세계!")}>
        토스트 보기
      </Button>
    </div>
  ),
};

export const KoreanToastTypes: Story = {
  render: () => (
    <div className="flex flex-col justify-center items-center h-56">
      <Toaster position="bottom-center" />
      <div className="flex flex-wrap gap-2">
        <Button onClick={() => toast("기본 토스트 메시지입니다")}>
          기본
        </Button>
        <Button 
          variant="secondary"
          onClick={() => toast.success("성공! 작업이 완료되었습니다.")}
        >
          성공
        </Button>
        <Button 
          variant="outline"
          onClick={() => toast.info("정보: 새로운 업데이트가 있습니다.")}
        >
          정보
        </Button>
        <Button 
          variant="outline"
          onClick={() => toast.warning("경고: 입력값을 확인해 주세요.")}
        >
          경고
        </Button>
        <Button 
          variant="destructive"
          onClick={() => toast.error("오류: 문제가 발생했습니다.")}
        >
          오류
        </Button>
      </div>
    </div>
  ),
};

export const KoreanWithIcons: Story = {
  render: () => (
    <div className="flex flex-col justify-center items-center h-56">
      <Toaster position="bottom-right" />
      <div className="flex flex-wrap gap-2">
        <Button onClick={() => toast.success("파일이 저장되었습니다!", {
          icon: <CheckCircle className="h-4 w-4" />
        })}>
          <CheckCircle className="mr-2 h-4 w-4" />
          성공 아이콘
        </Button>
        <Button 
          variant="destructive"
          onClick={() => toast.error("삭제에 실패했습니다!", {
            icon: <XCircle className="h-4 w-4" />
          })}
        >
          <XCircle className="mr-2 h-4 w-4" />
          오류 아이콘
        </Button>
        <Button 
          variant="outline"
          onClick={() => toast("새로운 알림이 있습니다", {
            icon: <Bell className="h-4 w-4" />
          })}
        >
          <Bell className="mr-2 h-4 w-4" />
          알림 아이콘
        </Button>
      </div>
    </div>
  ),
};

export const KoreanWithActions: Story = {
  render: () => (
    <div className="flex flex-col justify-center items-center h-56">
      <Toaster position="bottom-center" />
      <div className="flex flex-wrap gap-2">
        <Button onClick={() => toast("일정이 생성되었습니다", {
          description: "2024년 1월 15일 오전 9시",
          action: {
            label: "실행 취소",
            onClick: () => console.log("일정 취소")
          }
        })}>
          액션이 있는 토스트
        </Button>
        <Button 
          variant="outline"
          onClick={() => toast.success("이메일이 전송되었습니다!", {
            description: "메시지가 성공적으로 전달되었습니다.",
            action: {
              label: "보기",
              onClick: () => console.log("이메일 보기")
            }
          })}
        >
          성공 + 액션
        </Button>
      </div>
    </div>
  ),
};

export const KoreanNotifications: Story = {
  render: () => (
    <div className="flex flex-col justify-center items-center h-56">
      <Toaster position="bottom-center" />
      <div className="grid grid-cols-2 gap-2">
        <Button 
          variant="outline"
          onClick={() => toast("새 메시지", {
            description: "홍길동님으로부터 메시지가 도착했습니다.",
            icon: <Mail className="h-4 w-4" />
          })}
        >
          <Mail className="mr-2 h-4 w-4" />
          새 메시지
        </Button>
        <Button 
          variant="outline"
          onClick={() => toast("다운로드 완료", {
            description: "파일 다운로드가 완료되었습니다.",
            icon: <Download className="h-4 w-4" />,
            action: {
              label: "폴더 열기",
              onClick: () => console.log("폴더 열기")
            }
          })}
        >
          <Download className="mr-2 h-4 w-4" />
          다운로드
        </Button>
        <Button 
          variant="outline"
          onClick={() => toast("업로드 진행중", {
            description: "파일을 업로드하고 있습니다...",
            icon: <Upload className="h-4 w-4" />
          })}
        >
          <Upload className="mr-2 h-4 w-4" />
          업로드
        </Button>
        <Button 
          variant="outline"
          onClick={() => toast.success("설정 저장됨", {
            description: "변경사항이 성공적으로 저장되었습니다.",
            icon: <Settings className="h-4 w-4" />
          })}
        >
          <Settings className="mr-2 h-4 w-4" />
          설정 저장
        </Button>
      </div>
    </div>
  ),
};

export const KoreanInteractive: Story = {
  render: () => (
    <div className="flex flex-col justify-center items-center h-56">
      <Toaster position="bottom-center" />
      <div className="grid grid-cols-2 gap-2">
        <Button onClick={() => toast("친구 요청", {
          description: "김철수님이 친구 요청을 보냈습니다.",
          icon: <User className="h-4 w-4" />,
          action: {
            label: "수락",
            onClick: () => toast.success("친구 요청을 수락했습니다!")
          }
        })}>
          친구 요청
        </Button>
        <Button 
          variant="outline"
          onClick={() => toast("좋아요를 받았습니다", {
            description: "당신의 게시글에 새로운 좋아요가 있습니다.",
            icon: <Heart className="h-4 w-4 text-red-500" />,
            action: {
              label: "보기",
              onClick: () => console.log("게시글 보기")
            }
          })}
        >
          좋아요 알림
        </Button>
        <Button onClick={() => toast("링크가 복사되었습니다", {
          description: "클립보드에 URL이 복사되었습니다.",
          icon: <Copy className="h-4 w-4" />
        })}>
          링크 복사
        </Button>
        <Button 
          variant="destructive"
          onClick={() => toast.error("삭제 실패", {
            description: "파일을 삭제할 수 없습니다.",
            icon: <Trash2 className="h-4 w-4" />,
            action: {
              label: "다시 시도",
              onClick: () => toast("다시 시도 중...")
            }
          })}
        >
          삭제 오류
        </Button>
      </div>
    </div>
  ),
};

export const KoreanPromise: Story = {
  render: () => (
    <div className="flex flex-col justify-center items-center h-56">
      <Toaster position="bottom-center" />
      <div className="flex flex-wrap gap-2">
        <Button onClick={() => {
          const promise = new Promise((resolve) => setTimeout(resolve, 3000));
          toast.promise(promise, {
            loading: "저장 중...",
            success: "성공적으로 저장되었습니다!",
            error: "저장에 실패했습니다."
          });
        }}>
          Promise 토스트
        </Button>
        <Button 
          variant="outline"
          onClick={() => {
            const uploadPromise = new Promise((resolve, reject) => {
              setTimeout(() => Math.random() > 0.5 ? resolve("success") : reject("error"), 3000);
            });
            toast.promise(uploadPromise, {
              loading: "파일 업로드 중...",
              success: "파일이 성공적으로 업로드되었습니다!",
              error: "업로드에 실패했습니다. 다시 시도해 주세요."
            });
          }}
        >
          업로드 Promise
        </Button>
      </div>
    </div>
  ),
};

export const ToastPositions: Story = {
  render: () => (
    <div className="flex flex-col justify-center items-center h-56">
      <Toaster />
      <div className="grid grid-cols-2 gap-4">
        <div>
          <h3 className="text-sm font-medium mb-2">상단 위치</h3>
          <div className="space-x-2">
            <Button 
              size="sm"
              onClick={() => {
                toast("상단 왼쪽 토스트", { position: "top-left" });
              }}
            >
              상단 왼쪽
            </Button>
            <Button 
              size="sm"
              onClick={() => {
                toast("상단 가운데 토스트", { position: "top-center" });
              }}
            >
              상단 가운데
            </Button>
            <Button 
              size="sm"
              onClick={() => {
                toast("상단 오른쪽 토스트", { position: "top-right" });
              }}
            >
              상단 오른쪽
            </Button>
          </div>
        </div>
        <div>
          <h3 className="text-sm font-medium mb-2">하단 위치</h3>
          <div className="space-x-2">
            <Button 
              size="sm"
              onClick={() => {
                toast("하단 왼쪽 토스트", { position: "bottom-left" });
              }}
            >
              하단 왼쪽
            </Button>
            <Button 
              size="sm"
              onClick={() => {
                toast("하단 가운데 토스트", { position: "bottom-center" });
              }}
            >
              하단 가운데
            </Button>
            <Button 
              size="sm"
              onClick={() => {
                toast("하단 오른쪽 토스트", { position: "bottom-right" });
              }}
            >
              하단 오른쪽
            </Button>
          </div>
        </div>
      </div>
    </div>
  ),
};

export const RichColors: Story = {
  render: () => (
    <div className="flex flex-col justify-center items-center h-56">
      <Toaster position="bottom-center" richColors />
      <p className="text-sm text-muted-foreground mb-4">Rich Colors가 활성화된 상태</p>
      <div className="flex flex-wrap gap-2">
        <Button onClick={() => toast.success("Rich Colors 성공!")}>
          성공
        </Button>
        <Button onClick={() => toast.error("Rich Colors 오류!")}>
          오류
        </Button>
        <Button onClick={() => toast.warning("Rich Colors 경고!")}>
          경고
        </Button>
        <Button onClick={() => toast.info("Rich Colors 정보!")}>
          정보
        </Button>
      </div>
    </div>
  ),
};