import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger
} from "@workspace/ui/components/accordion";

const meta = {
  title: "UI/Accordion",
  component: Accordion,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: "A collapsible content component built with Radix UI primitives and customizable styling."
      }
    }
  },
  tags: ["autodocs"],
  argTypes: {
    type: {
      control: "select",
      options: ["single", "multiple"],
      description: "Determines whether one or multiple items can be opened at the same time"
    },
    collapsible: {
      control: "boolean",
      defaultValue: true,
      description: "When type is 'single', allows closing content when clicking trigger of an open item"
    },
    disabled: {
      control: "boolean",
      description: "When true, prevents the user from interacting with the accordion"
    }
  },
  args: {
    type: "single",
    collapsible: false,
  },
} satisfies Meta<typeof Accordion>;

export default meta;
type Story = StoryObj<typeof meta>;

// Basic Stories
export const Default: Story = {
  render: (args) => (
    <div className="w-96">
      <Accordion className="w-full" {...args}>
        <AccordionItem value="item-1">
          <AccordionTrigger>Is it accessible?</AccordionTrigger>
          <AccordionContent>
            Yes. It adheres to the WAI-ARIA design pattern.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-2">
          <AccordionTrigger>Is it styled?</AccordionTrigger>
          <AccordionContent>
            Yes. It comes with default styles that matches the other components' aesthetic.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-3">
          <AccordionTrigger>Is it animated?</AccordionTrigger>
          <AccordionContent>
            Yes. It's animated by default, but you can disable it if you prefer.
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  ),
};

export const Single: Story = {
  render: () => (
    <div className="w-96">
      <Accordion type="single" collapsible className="w-full">
        <AccordionItem value="item-1">
          <AccordionTrigger>Can I open only one item?</AccordionTrigger>
          <AccordionContent>
            Yes. With type="single", only one item can be open at a time.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-2">
          <AccordionTrigger>What happens to other items?</AccordionTrigger>
          <AccordionContent>
            Other items will automatically close when you open a new one.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-3">
          <AccordionTrigger>Can I close all items?</AccordionTrigger>
          <AccordionContent>
            Yes, when collapsible is true, you can close the open item.
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  ),
};

export const Multiple: Story = {
  render: () => (
    <div className="w-96">
      <Accordion type="multiple" className="w-full">
        <AccordionItem value="item-1">
          <AccordionTrigger>Can I open multiple items?</AccordionTrigger>
          <AccordionContent>
            Yes. With type="multiple", you can have several items open simultaneously.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-2">
          <AccordionTrigger>How many can be open?</AccordionTrigger>
          <AccordionContent>
            There's no limit. You can open as many items as you want.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-3">
          <AccordionTrigger>Do they stay open?</AccordionTrigger>
          <AccordionContent>
            Yes, they remain open until you explicitly close them.
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  ),
};

export const WithLongContent: Story = {
  render: () => (
    <div className="w-96">
      <Accordion type="single" collapsible className="w-full">
        <AccordionItem value="item-1">
          <AccordionTrigger>What about long content?</AccordionTrigger>
          <AccordionContent>
            <div className="space-y-4">
              <p>
                The accordion handles long content gracefully. The animation smoothly
                expands and contracts regardless of content length.
              </p>
              <p>
                You can include multiple paragraphs, lists, or even other components
                within the accordion content area.
              </p>
              <ul className="list-disc pl-4 space-y-1">
                <li>Lists work perfectly</li>
                <li>Multiple items are supported</li>
                <li>Styling is preserved</li>
              </ul>
              <p>
                The content area automatically adjusts its height to accommodate
                whatever you put inside it.
              </p>
            </div>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-2">
          <AccordionTrigger>Can I add more items?</AccordionTrigger>
          <AccordionContent>
            Of course! You can add as many accordion items as needed.
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  ),
};

export const FAQ: Story = {
  render: () => (
    <div className="w-96">
      <Accordion type="single" collapsible className="w-full">
        <AccordionItem value="faq-1">
          <AccordionTrigger>What is TweakCN?</AccordionTrigger>
          <AccordionContent>
            TweakCN is a theme customization tool for shadcn/ui components that allows you
            to create and customize your own design system with real-time preview.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="faq-2">
          <AccordionTrigger>How do I export my theme?</AccordionTrigger>
          <AccordionContent>
            You can export your theme as CSS variables, copy individual component styles,
            or download a complete theme configuration file that works with Tailwind CSS.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="faq-3">
          <AccordionTrigger>Is it free to use?</AccordionTrigger>
          <AccordionContent>
            Yes! TweakCN offers a free tier with basic customization features.
            Premium features are available for advanced users who need more customization options.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="faq-4">
          <AccordionTrigger>Can I use it with my existing project?</AccordionTrigger>
          <AccordionContent>
            Absolutely! TweakCN generates standard CSS variables and Tailwind classes
            that work seamlessly with any existing shadcn/ui project.
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  ),
};

export const KoreanContent: Story = {
  render: () => (
    <div className="w-96">
      <Accordion type="single" collapsible className="w-full">
        <AccordionItem value="ko-1">
          <AccordionTrigger>접근성이 지원되나요? / Is it accessible?</AccordionTrigger>
          <AccordionContent>
            네, WAI-ARIA 디자인 패턴을 준수합니다. 스크린 리더 사용자와 키보드 사용자 모두 쉽게 사용할 수 있습니다.
            <br /><br />
            Yes. It adheres to the WAI-ARIA design pattern and is fully accessible to screen readers and keyboard users.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="ko-2">
          <AccordionTrigger>스타일링이 되어있나요? / Is it styled?</AccordionTrigger>
          <AccordionContent>
            네, 다른 컴포넌트들과 일치하는 기본 스타일이 제공됩니다. Tailwind CSS와 함께 사용하도록 설계되었습니다.
            <br /><br />
            Yes. It comes with default styles that match other components' aesthetic and is designed to work with Tailwind CSS.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="ko-3">
          <AccordionTrigger>애니메이션이 있나요? / Is it animated?</AccordionTrigger>
          <AccordionContent>
            네, 기본적으로 애니메이션이 적용되어 있습니다. 부드러운 확장/축소 효과로 사용자 경험을 향상시킵니다.
            <br /><br />
            Yes. It's animated by default with smooth expand/collapse transitions that enhance the user experience.
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  ),
};

export const KoreanFAQ: Story = {
  render: () => (
    <div className="w-96">
      <Accordion type="single" collapsible className="w-full">
        <AccordionItem value="ko-faq-1">
          <AccordionTrigger>TweakCN이 무엇인가요?</AccordionTrigger>
          <AccordionContent>
            TweakCN은 shadcn/ui 컴포넌트를 위한 테마 커스터마이징 도구입니다. 
            실시간 미리보기와 함께 자신만의 디자인 시스템을 만들고 커스터마이즈할 수 있습니다.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="ko-faq-2">
          <AccordionTrigger>테마를 어떻게 내보내나요?</AccordionTrigger>
          <AccordionContent>
            CSS 변수로 내보내거나, 개별 컴포넌트 스타일을 복사하거나, 
            Tailwind CSS와 함께 작동하는 완전한 테마 설정 파일을 다운로드할 수 있습니다.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="ko-faq-3">
          <AccordionTrigger>무료로 사용할 수 있나요?</AccordionTrigger>
          <AccordionContent>
            네! TweakCN은 기본 커스터마이징 기능을 포함한 무료 티어를 제공합니다.
            더 많은 커스터마이징 옵션이 필요한 고급 사용자를 위한 프리미엄 기능도 제공됩니다.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="ko-faq-4">
          <AccordionTrigger>기존 프로젝트에서 사용할 수 있나요?</AccordionTrigger>
          <AccordionContent>
            물론입니다! TweakCN은 기존 shadcn/ui 프로젝트와 완벽하게 호환되는 
            표준 CSS 변수와 Tailwind 클래스를 생성합니다.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="ko-faq-5">
          <AccordionTrigger>어떤 브라우저를 지원하나요?</AccordionTrigger>
          <AccordionContent>
            모든 최신 브라우저를 지원합니다. Chrome, Firefox, Safari, Edge의 최신 버전에서 
            모두 정상적으로 작동하며, 모바일 브라우저도 완벽하게 지원합니다.
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  ),
};

export const Disabled: Story = {
  render: () => (
    <div className="w-96">
      <Accordion type="single" collapsible disabled className="w-full">
        <AccordionItem value="item-1">
          <AccordionTrigger>This accordion is disabled</AccordionTrigger>
          <AccordionContent>
            You won't be able to interact with this content.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-2">
          <AccordionTrigger>All items are disabled</AccordionTrigger>
          <AccordionContent>
            When the accordion is disabled, none of the items can be opened.
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  ),
};