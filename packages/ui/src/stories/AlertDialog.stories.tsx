import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@workspace/ui/components/alert-dialog";
import { Button } from "@workspace/ui/components/button";
import { Trash2, LogOut, Download, RefreshCw, AlertTriangle, UserX, FileX, Settings } from "lucide-react";
import { fn } from "storybook/test";

const meta = {
  title: "UI/AlertDialog",
  component: AlertDialog,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: "A modal dialog that interrupts the user with important content and expects a response, built with Radix UI primitives."
      }
    }
  },
  tags: ["autodocs"],
  
} satisfies Meta<typeof AlertDialog>;

export default meta;
type Story = StoryObj<typeof meta>;

// Basic Stories
export const Default: Story = {
  render: (args) => (
    <div>
      <AlertDialog {...args}>
        <AlertDialogTrigger asChild>
          <Button variant="outline">Show Dialog</Button>
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete your
              account and remove your data from our servers.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction>Continue</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  ),
};

export const WithCallbacks: Story = {
  render: () => {
    const handleConfirm = () => {
      alert("Action confirmed!");
      console.log("User confirmed the action");
    };
    
    const handleCancel = () => {
      alert("Action cancelled!");
      console.log("User cancelled the action");
    };

    return (
      <div>
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button variant="outline">Delete with Callbacks</Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Delete Account?</AlertDialogTitle>
              <AlertDialogDescription>
                This action cannot be undone. Your account and all data will be permanently deleted.
                Check the browser console and alerts to see the callback execution.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel onClick={handleCancel}>
                Cancel
              </AlertDialogCancel>
              <AlertDialogAction 
                onClick={handleConfirm}
                className="bg-red-600 hover:bg-red-700"
              >
                Delete Account
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    );
  },
};

export const KoreanWithCallbacks: Story = {
  render: () => {
    const handleConfirm = () => {
      alert("작업이 확인되었습니다!");
      console.log("사용자가 작업을 확인했습니다");
    };
    
    const handleCancel = () => {
      alert("작업이 취소되었습니다!");
      console.log("사용자가 작업을 취소했습니다");
    };

    return (
      <div>
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button variant="destructive">
              <Trash2 className="mr-2 h-4 w-4" />
              콜백과 함께 삭제
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>정말 삭제하시겠습니까?</AlertDialogTitle>
              <AlertDialogDescription>
                이 작업은 되돌릴 수 없습니다. 계정과 모든 데이터가 영구적으로 삭제됩니다.
                브라우저 콘솔과 알림을 확인하여 콜백 실행을 확인하세요.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel onClick={handleCancel}>
                취소
              </AlertDialogCancel>
              <AlertDialogAction 
                onClick={handleConfirm}
                className="bg-red-600 hover:bg-red-700"
              >
                계정 삭제
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    );
  },
};

export const Destructive: Story = {
  render: () => (
    <div>
      <AlertDialog>
        <AlertDialogTrigger asChild>
          <Button variant="destructive">
            <Trash2 className="mr-2 h-4 w-4" />
            Delete Account
          </Button>
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete account?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete your account
              and remove your data from our servers.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={fn()}>Cancel</AlertDialogCancel>
            <AlertDialogAction 
              onClick={fn()} 
              className="bg-red-600 hover:bg-red-700"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  ),
};

export const Confirmation: Story = {
  render: () => (
    <div>
      <AlertDialog>
        <AlertDialogTrigger asChild>
          <Button>
            <Download className="mr-2 h-4 w-4" />
            Download File
          </Button>
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Download file?</AlertDialogTitle>
            <AlertDialogDescription>
              This will download "document.pdf" (2.4 MB) to your device. 
              Make sure you have enough storage space.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={fn()}>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={fn()}>Download</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  ),
};

// Korean Examples
export const KoreanDefault: Story = {
  render: () => (
    <div>
      <AlertDialog>
        <AlertDialogTrigger asChild>
          <Button variant="outline">대화상자 열기</Button>
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>정말 확실하신가요?</AlertDialogTitle>
            <AlertDialogDescription>
              이 작업은 되돌릴 수 없습니다. 계정이 영구적으로 삭제되고 
              서버에서 모든 데이터가 제거됩니다.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={fn()}>취소</AlertDialogCancel>
            <AlertDialogAction onClick={fn()}>계속</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  ),
};

export const KoreanDelete: Story = {
  render: () => (
    <div>
      <AlertDialog>
        <AlertDialogTrigger asChild>
          <Button variant="destructive">
            <Trash2 className="mr-2 h-4 w-4" />
            계정 삭제
          </Button>
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>계정을 삭제하시겠습니까?</AlertDialogTitle>
            <AlertDialogDescription>
              이 작업은 되돌릴 수 없습니다. 계정이 영구적으로 삭제되고 
              모든 데이터가 서버에서 제거됩니다.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={fn()}>취소</AlertDialogCancel>
            <AlertDialogAction 
              onClick={fn()} 
              className="bg-red-600 hover:bg-red-700"
            >
              삭제
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  ),
};

export const KoreanLogout: Story = {
  render: () => (
    <div>
      <AlertDialog>
        <AlertDialogTrigger asChild>
          <Button variant="ghost">
            <LogOut className="mr-2 h-4 w-4" />
            로그아웃
          </Button>
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>로그아웃 하시겠습니까?</AlertDialogTitle>
            <AlertDialogDescription>
              현재 세션이 종료됩니다. 저장하지 않은 작업이 있다면 먼저 저장해 주세요.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={fn()}>취소</AlertDialogCancel>
            <AlertDialogAction onClick={fn()}>로그아웃</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  ),
};

export const KoreanDownload: Story = {
  render: () => (
    <div>
      <AlertDialog>
        <AlertDialogTrigger asChild>
          <Button>
            <Download className="mr-2 h-4 w-4" />
            파일 다운로드
          </Button>
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>파일을 다운로드하시겠습니까?</AlertDialogTitle>
            <AlertDialogDescription>
              "프레젠테이션.pdf" (2.4 MB) 파일이 기기에 다운로드됩니다. 
              충분한 저장 공간이 있는지 확인해 주세요.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={fn()}>취소</AlertDialogCancel>
            <AlertDialogAction onClick={fn()}>다운로드</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  ),
};

export const KoreanReset: Story = {
  render: () => (
    <div>
      <AlertDialog>
        <AlertDialogTrigger asChild>
          <Button variant="outline">
            <RefreshCw className="mr-2 h-4 w-4" />
            초기화
          </Button>
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>설정을 초기화하시겠습니까?</AlertDialogTitle>
            <AlertDialogDescription>
              모든 설정이 기본값으로 되돌아갑니다. 사용자 지정 설정과 
              개인화 옵션이 모두 삭제됩니다.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={fn()}>취소</AlertDialogCancel>
            <AlertDialogAction onClick={fn()}>초기화</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  ),
};

export const KoreanWarning: Story = {
  render: () => (
    <div>
      <AlertDialog>
        <AlertDialogTrigger asChild>
          <Button variant="outline">
            <AlertTriangle className="mr-2 h-4 w-4" />
            위험한 작업 실행
          </Button>
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>⚠️ 경고</AlertDialogTitle>
            <AlertDialogDescription>
              이 작업은 시스템에 영향을 줄 수 있습니다. 계속 진행하시겠습니까? 
              문제가 발생할 경우 데이터 손실이 있을 수 있습니다.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={fn()}>안전하게 취소</AlertDialogCancel>
            <AlertDialogAction 
              onClick={fn()} 
              className="bg-orange-600 hover:bg-orange-700"
            >
              위험을 감수하고 계속
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  ),
};

export const KoreanRemoveUser: Story = {
  render: () => (
    <div>
      <AlertDialog>
        <AlertDialogTrigger asChild>
          <Button variant="outline">
            <UserX className="mr-2 h-4 w-4" />
            팀원 제거
          </Button>
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>김철수님을 팀에서 제거하시겠습니까?</AlertDialogTitle>
            <AlertDialogDescription>
              제거된 팀원은 더 이상 프로젝트에 접근할 수 없습니다. 
              필요시 나중에 다시 초대할 수 있습니다.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={fn()}>취소</AlertDialogCancel>
            <AlertDialogAction onClick={fn()}>팀에서 제거</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  ),
};

export const KoreanDeleteFile: Story = {
  render: () => (
    <div>
      <AlertDialog>
        <AlertDialogTrigger asChild>
          <Button variant="destructive" size="sm">
            <FileX className="mr-2 h-4 w-4" />
            파일 삭제
          </Button>
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>파일을 영구적으로 삭제하시겠습니까?</AlertDialogTitle>
            <AlertDialogDescription>
              "보고서_2024.docx" 파일이 휴지통을 거치지 않고 영구적으로 삭제됩니다. 
              이 작업은 되돌릴 수 없습니다.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={fn()}>취소</AlertDialogCancel>
            <AlertDialogAction 
              onClick={fn()} 
              className="bg-red-600 hover:bg-red-700"
            >
              영구 삭제
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  ),
};

export const KoreanSettings: Story = {
  render: () => (
    <div>
      <AlertDialog>
        <AlertDialogTrigger asChild>
          <Button variant="secondary">
            <Settings className="mr-2 h-4 w-4" />
            고급 설정 적용
          </Button>
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>고급 설정을 적용하시겠습니까?</AlertDialogTitle>
            <AlertDialogDescription>
              다음 설정이 적용됩니다:
              <br />• 자동 백업 활성화
              <br />• 고성능 모드 전환
              <br />• 실험적 기능 활성화
              <br /><br />
              일부 기능이 불안정할 수 있습니다.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={fn()}>취소</AlertDialogCancel>
            <AlertDialogAction onClick={fn()}>적용</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  ),
};

export const DialogVariants: Story = {
  render: () => (
    <div className="space-y-4">
      <div className="flex gap-2">
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button variant="outline" size="sm">정보</Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>알림</AlertDialogTitle>
              <AlertDialogDescription>
                새로운 업데이트가 있습니다.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel onClick={fn()}>나중에</AlertDialogCancel>
              <AlertDialogAction onClick={fn()}>지금 업데이트</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>

        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button variant="outline" size="sm">확인</Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>확인 필요</AlertDialogTitle>
              <AlertDialogDescription>
                변경사항을 저장하시겠습니까?
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel onClick={fn()}>취소</AlertDialogCancel>
              <AlertDialogAction onClick={fn()}>저장</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>

        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button variant="destructive" size="sm">삭제</Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>정말 삭제하시겠습니까?</AlertDialogTitle>
              <AlertDialogDescription>
                이 작업은 되돌릴 수 없습니다.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel onClick={fn()}>취소</AlertDialogCancel>
              <AlertDialogAction 
                onClick={fn()} 
                className="bg-red-600 hover:bg-red-700"
              >
                삭제
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </div>
  ),
};