import type { Meta, StoryObj } from "@storybook/react-vite";
import { Alert, AlertTitle, AlertDescription } from "@workspace/ui/components/alert";
import { 
  Terminal, 
  AlertTriangle, 
  CheckCircle, 
  XCircle, 
  Info, 
  Lightbulb,
  Shield,
  Clock,
  Wifi,
  Download,
  Upload,
  Bell
} from "lucide-react";

const meta = {
  title: "UI/Alert",
  component: Alert,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: "A versatile alert component for displaying important messages and notifications with different variants and icons."
      }
    }
  },
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["default", "destructive"],
      description: "The visual style variant of the alert"
    },
    className: {
      control: "text",
      description: "Additional CSS classes to apply to the alert"
    }
  },
  args: {
    variant: "default"
  },
} satisfies Meta<typeof Alert>;

export default meta;
type Story = StoryObj<typeof meta>;

// Basic Stories
export const Default: Story = {
  render: (args) => (
    <div className="w-96">
      <Alert {...args}>
        <Terminal />
        <AlertTitle>Heads up!</AlertTitle>
        <AlertDescription>
          You can add components and dependencies to your app using the cli.
        </AlertDescription>
      </Alert>
    </div>
  ),
};

export const Destructive: Story = {
  render: () => (
    <div className="w-96">
      <Alert variant="destructive">
        <XCircle />
        <AlertTitle>Error</AlertTitle>
        <AlertDescription>
          Your session has expired. Please log in again.
        </AlertDescription>
      </Alert>
    </div>
  ),
};

export const WithoutIcon: Story = {
  render: () => (
    <div className="w-96">
      <Alert>
        <AlertTitle>Note</AlertTitle>
        <AlertDescription>
          This is an alert without an icon.
        </AlertDescription>
      </Alert>
    </div>
  ),
};

export const TitleOnly: Story = {
  render: () => (
    <div className="w-96">
      <Alert>
        <CheckCircle />
        <AlertTitle>Success! Your changes have been saved.</AlertTitle>
      </Alert>
    </div>
  ),
};

// Korean Examples
export const KoreanDefault: Story = {
  render: () => (
    <div className="w-96">
      <Alert>
        <Info />
        <AlertTitle>안내</AlertTitle>
        <AlertDescription>
          CLI를 사용하여 앱에 컴포넌트와 의존성을 추가할 수 있습니다.
        </AlertDescription>
      </Alert>
    </div>
  ),
};

export const KoreanSuccess: Story = {
  render: () => (
    <div className="w-96">
      <Alert>
        <CheckCircle />
        <AlertTitle>성공</AlertTitle>
        <AlertDescription>
          계정이 성공적으로 생성되었습니다. 이메일을 확인해 주세요.
        </AlertDescription>
      </Alert>
    </div>
  ),
};

export const KoreanWarning: Story = {
  render: () => (
    <div className="w-96">
      <Alert>
        <AlertTriangle />
        <AlertTitle>주의</AlertTitle>
        <AlertDescription>
          이 작업은 되돌릴 수 없습니다. 계속하기 전에 데이터를 백업하는 것을 권장합니다.
        </AlertDescription>
      </Alert>
    </div>
  ),
};

export const KoreanError: Story = {
  render: () => (
    <div className="w-96">
      <Alert variant="destructive">
        <XCircle />
        <AlertTitle>오류 발생</AlertTitle>
        <AlertDescription>
          세션이 만료되었습니다. 다시 로그인해 주세요.
        </AlertDescription>
      </Alert>
    </div>
  ),
};

export const KoreanTip: Story = {
  render: () => (
    <div className="w-96">
      <Alert>
        <Lightbulb />
        <AlertTitle>팁</AlertTitle>
        <AlertDescription>
          Ctrl+K를 눌러 명령 팔레트를 열 수 있습니다. 이를 통해 더 빠르게 작업할 수 있습니다.
        </AlertDescription>
      </Alert>
    </div>
  ),
};

export const KoreanSecurity: Story = {
  render: () => (
    <div className="w-96">
      <Alert>
        <Shield />
        <AlertTitle>보안 알림</AlertTitle>
        <AlertDescription>
          새로운 기기에서 로그인이 감지되었습니다. 본인이 아니라면 즉시 비밀번호를 변경하세요.
        </AlertDescription>
      </Alert>
    </div>
  ),
};

export const KoreanMaintenance: Story = {
  render: () => (
    <div className="w-96">
      <Alert>
        <Clock />
        <AlertTitle>점검 예정</AlertTitle>
        <AlertDescription>
          시스템 점검으로 인해 2024년 1월 15일 오전 2시부터 4시까지 서비스가 일시 중단됩니다.
        </AlertDescription>
      </Alert>
    </div>
  ),
};

export const KoreanConnection: Story = {
  render: () => (
    <div className="w-96">
      <Alert variant="destructive">
        <Wifi />
        <AlertTitle>연결 끊김</AlertTitle>
        <AlertDescription>
          네트워크 연결이 불안정합니다. 인터넷 연결을 확인한 후 다시 시도해 주세요.
        </AlertDescription>
      </Alert>
    </div>
  ),
};

export const KoreanUpdate: Story = {
  render: () => (
    <div className="w-96">
      <Alert>
        <Download />
        <AlertTitle>업데이트 완료</AlertTitle>
        <AlertDescription>
          새로운 기능이 추가되었습니다! 변경 사항을 확인하려면 페이지를 새로고침하세요.
        </AlertDescription>
      </Alert>
    </div>
  ),
};

export const KoreanBackup: Story = {
  render: () => (
    <div className="w-96">
      <Alert>
        <Upload />
        <AlertTitle>백업 진행 중</AlertTitle>
        <AlertDescription>
          데이터 백업이 진행 중입니다. 완료될 때까지 브라우저를 종료하지 마세요.
        </AlertDescription>
      </Alert>
    </div>
  ),
};

export const KoreanNotification: Story = {
  render: () => (
    <div className="w-96">
      <Alert>
        <Bell />
        <AlertTitle>새 메시지</AlertTitle>
        <AlertDescription>
          김철수님으로부터 메시지가 도착했습니다. 메시지함을 확인해 보세요.
        </AlertDescription>
      </Alert>
    </div>
  ),
};

export const AlertVariants: Story = {
  render: () => (
    <div className="w-96 space-y-4">
      <Alert>
        <Info />
        <AlertTitle>정보</AlertTitle>
        <AlertDescription>일반적인 정보 메시지입니다.</AlertDescription>
      </Alert>
      <Alert>
        <CheckCircle />
        <AlertTitle>성공</AlertTitle>
        <AlertDescription>작업이 성공적으로 완료되었습니다.</AlertDescription>
      </Alert>
      <Alert>
        <AlertTriangle />
        <AlertTitle>경고</AlertTitle>
        <AlertDescription>주의가 필요한 상황입니다.</AlertDescription>
      </Alert>
      <Alert variant="destructive">
        <XCircle />
        <AlertTitle>오류</AlertTitle>
        <AlertDescription>문제가 발생했습니다.</AlertDescription>
      </Alert>
    </div>
  ),
};

export const AlertSizes: Story = {
  render: () => (
    <div className="space-y-4 w-96">
      <Alert>
        <Terminal />
        <AlertTitle>작은 크기</AlertTitle>
        <AlertDescription>짧은 메시지</AlertDescription>
      </Alert>
      <Alert>
        <Terminal />
        <AlertTitle>중간 크기</AlertTitle>
        <AlertDescription>중간 길이의 메시지입니다.</AlertDescription>
      </Alert>
      <Alert>
        <Terminal />
        <AlertTitle>큰 크기</AlertTitle>
        <AlertDescription>
          긴 메시지의 예시입니다. 이렇게 긴 텍스트도 적절히 표시됩니다.
          여러 줄에 걸쳐 표시될 수 있으며, 읽기 쉽도록 적절한 줄 높이를 가집니다.
        </AlertDescription>
      </Alert>
    </div>
  ),
};