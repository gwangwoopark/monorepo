import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { ChevronRight, GitBranch, Loader2, Download, Heart, Settings, Plus } from "lucide-react";
import { Button } from "@workspace/ui/components/button";

const meta = {
  title: "UI/Button",
  component: Button,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: "A versatile button component with multiple variants and sizes, built with shadcn/ui patterns."
      }
    }
  },
  tags: ["autodocs"],
  argTypes: {
    children: { 
      control: "text", 
      defaultValue: "Button",
      description: "The content of the button"
    },
    variant: {
      control: "select",
      options: [
        "default",
        "destructive", 
        "outline",
        "secondary",
        "ghost",
        "link",
      ],
      description: "The visual style variant of the button"
    },
    size: { 
      control: "radio", 
      options: ["sm", "default", "lg", "icon"],
      description: "The size of the button"
    },
    asChild: { 
      control: "boolean",
      description: "When true, the button will render as its child element"
    },
    disabled: {
      control: "boolean",
      description: "Whether the button is disabled"
    },
    onClick: { action: "clicked" },
  },
  args: { 
    onClick: fn(),
    children: "Button"
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

// Variant Stories
export const Default: Story = {
  args: {
    variant: "default",
    children: "Button",
  },
};

export const Secondary: Story = {
  args: {
    variant: "secondary",
    children: "Secondary",
  },
};

export const Destructive: Story = {
  args: {
    variant: "destructive",
    children: "Destructive",
  },
};

export const Outline: Story = {
  args: {
    variant: "outline",
    children: "Outline",
  },
};

export const Ghost: Story = {
  args: {
    variant: "ghost",
    children: "Ghost",
  },
};

export const Link: Story = {
  args: {
    variant: "link",
    children: "Link",
  },
};

export const Icon: Story = {
  render: () => (
    <Button variant="secondary" size="icon">
      <ChevronRight />
    </Button>
  ),
};

export const WithIcon: Story = {
  render: () => (
    <Button variant="outline" size="sm">
      <GitBranch /> New Branch
    </Button>
  ),
};

export const Loading: Story = {
  render: () => (
    <Button variant="outline" size="sm">
      <Loader2 className="animate-spin" /> Please wait...
    </Button>
  ),
};

// Size Stories
export const Small: Story = {
  args: {
    size: "sm",
    children: "Small",
  },
};

export const Large: Story = {
  args: {
    size: "lg", 
    children: "Large",
  },
};

// State Stories
export const Disabled: Story = {
  args: {
    disabled: true,
    children: "Disabled",
  },
};

// Korean Examples
export const KoreanVariants: Story = {
  render: () => (
    <div className="flex flex-wrap gap-4">
      <Button variant="default">기본 버튼</Button>
      <Button variant="secondary">보조 버튼</Button>
      <Button variant="destructive">삭제</Button>
      <Button variant="outline">윤곽선</Button>
      <Button variant="ghost">고스트</Button>
      <Button variant="link">링크</Button>
    </div>
  ),
};

export const KoreanSizes: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <Button size="sm">작은 버튼</Button>
      <Button size="default">기본 크기</Button>
      <Button size="lg">큰 버튼</Button>
    </div>
  ),
};

export const KoreanWithIcons: Story = {
  render: () => (
    <div className="flex flex-wrap gap-4">
      <Button variant="default">
        <Download className="mr-2 h-4 w-4" />
        다운로드
      </Button>
      <Button variant="outline">
        <Heart className="mr-2 h-4 w-4" />
        좋아요
      </Button>
      <Button variant="secondary">
        <Settings className="mr-2 h-4 w-4" />
        설정
      </Button>
      <Button variant="ghost">
        <Plus className="mr-2 h-4 w-4" />
        추가하기
      </Button>
    </div>
  ),
};

export const KoreanActions: Story = {
  render: () => (
    <div className="flex flex-wrap gap-4">
      <Button variant="default">저장하기</Button>
      <Button variant="outline">취소</Button>
      <Button variant="destructive">삭제하기</Button>
      <Button variant="secondary">편집</Button>
      <Button variant="ghost">더 보기</Button>
    </div>
  ),
};

export const KoreanStates: Story = {
  render: () => (
    <div className="flex flex-wrap gap-4">
      <Button>활성 상태</Button>
      <Button disabled>비활성 상태</Button>
      <Button variant="outline">
        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
        로딩 중...
      </Button>
    </div>
  ),
};

