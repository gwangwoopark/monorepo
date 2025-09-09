import type { Meta, StoryObj } from "@storybook/react-vite";
import { AspectRatio } from "@workspace/ui/components/aspect-ratio";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@workspace/ui/components/card";
import { Button } from "@workspace/ui/components/button";
import { Play, Image, Video, FileText, Calendar, MapPin, Music, Camera } from "lucide-react";

const meta = {
  title: "UI/AspectRatio",
  component: AspectRatio,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: "Displays content within a desired ratio, built with Radix UI AspectRatio primitive."
      }
    }
  },
  tags: ["autodocs"],
  argTypes: {
    ratio: {
      control: "number",
      description: "The desired aspect ratio (width / height)",
      defaultValue: 16 / 9
    },
    className: {
      control: "text",
      description: "Additional CSS classes to apply to the aspect ratio container"
    }
  },
  args: {
    ratio: 16 / 9
  },
} satisfies Meta<typeof AspectRatio>;

export default meta;
type Story = StoryObj<typeof meta>;

// Basic Stories
export const Default: Story = {
  render: (args) => (
    <div className="w-96">
      <AspectRatio {...args} className="bg-muted overflow-hidden rounded-md">
        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-blue-400 to-purple-500 text-white">
          <div className="text-center">
            <Image className="mx-auto mb-2 h-8 w-8" />
            <p className="text-sm font-medium">16:9 Aspect Ratio</p>
          </div>
        </div>
      </AspectRatio>
    </div>
  ),
};

export const WithImage: Story = {
  render: () => (
    <div className="w-96">
      <AspectRatio ratio={16 / 9} className="bg-muted overflow-hidden rounded-md">
        <div className="flex h-full w-full items-center justify-center bg-gray-100">
          <div className="text-center text-gray-500">
            <Image className="mx-auto mb-2 h-12 w-12" />
            <p className="text-sm">Image Placeholder</p>
            <p className="text-xs">450 × 253</p>
          </div>
        </div>
      </AspectRatio>
    </div>
  ),
};

export const Square: Story = {
  render: () => (
    <div className="w-64">
      <AspectRatio ratio={1} className="bg-muted overflow-hidden rounded-md">
        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-green-400 to-teal-500 text-white">
          <div className="text-center">
            <Calendar className="mx-auto mb-2 h-8 w-8" />
            <p className="text-sm font-medium">1:1 Square</p>
          </div>
        </div>
      </AspectRatio>
    </div>
  ),
};

export const Portrait: Story = {
  render: () => (
    <div className="w-48">
      <AspectRatio ratio={3 / 4} className="bg-muted overflow-hidden rounded-md">
        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-pink-400 to-rose-500 text-white">
          <div className="text-center">
            <FileText className="mx-auto mb-2 h-8 w-8" />
            <p className="text-sm font-medium">3:4 Portrait</p>
          </div>
        </div>
      </AspectRatio>
    </div>
  ),
};

// Korean Examples
export const KoreanDefault: Story = {
  render: () => (
    <div className="w-96">
      <AspectRatio ratio={16 / 9} className="bg-muted overflow-hidden rounded-md">
        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-blue-400 to-purple-500 text-white">
          <div className="text-center">
            <Video className="mx-auto mb-2 h-8 w-8" />
            <p className="text-sm font-medium">16:9 비디오 비율</p>
            <p className="text-xs opacity-90">동영상 콘텐츠에 적합</p>
          </div>
        </div>
      </AspectRatio>
    </div>
  ),
};

export const KoreanImageGallery: Story = {
  render: () => (
    <div className="grid grid-cols-2 gap-4 w-96">
      <AspectRatio ratio={1} className="bg-muted overflow-hidden rounded-md">
        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-red-400 to-orange-500 text-white">
          <div className="text-center">
            <Camera className="mx-auto mb-1 h-6 w-6" />
            <p className="text-xs font-medium">사진 1</p>
          </div>
        </div>
      </AspectRatio>
      <AspectRatio ratio={1} className="bg-muted overflow-hidden rounded-md">
        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-green-400 to-emerald-500 text-white">
          <div className="text-center">
            <Camera className="mx-auto mb-1 h-6 w-6" />
            <p className="text-xs font-medium">사진 2</p>
          </div>
        </div>
      </AspectRatio>
      <AspectRatio ratio={1} className="bg-muted overflow-hidden rounded-md">
        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-blue-400 to-indigo-500 text-white">
          <div className="text-center">
            <Camera className="mx-auto mb-1 h-6 w-6" />
            <p className="text-xs font-medium">사진 3</p>
          </div>
        </div>
      </AspectRatio>
      <AspectRatio ratio={1} className="bg-muted overflow-hidden rounded-md">
        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-purple-400 to-pink-500 text-white">
          <div className="text-center">
            <Camera className="mx-auto mb-1 h-6 w-6" />
            <p className="text-xs font-medium">사진 4</p>
          </div>
        </div>
      </AspectRatio>
    </div>
  ),
};

export const KoreanVideoPlayer: Story = {
  render: () => (
    <div className="w-96">
      <AspectRatio ratio={16 / 9} className="bg-black overflow-hidden rounded-lg">
        <div className="flex h-full w-full items-center justify-center">
          <div className="text-center text-white">
            <div className="mb-4 flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mx-auto">
              <Play className="h-6 w-6 ml-1" />
            </div>
            <p className="text-sm font-medium">동영상 재생하기</p>
            <p className="text-xs opacity-70 mt-1">React 튜토리얼 - 15분</p>
          </div>
        </div>
      </AspectRatio>
    </div>
  ),
};

export const KoreanCard: Story = {
  render: () => (
    <div className="w-80">
      <Card className="overflow-hidden pt-0">
        <AspectRatio ratio={16 / 9} className="bg-muted">
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-indigo-400 to-purple-500 text-white">
            <div className="text-center">
              <MapPin className="mx-auto mb-2 h-8 w-8" />
              <p className="text-sm font-medium">서울 여행</p>
            </div>
          </div>
        </AspectRatio>
        <CardHeader>
          <CardTitle>서울 3박 4일 여행 패키지</CardTitle>
          <CardDescription>
            경복궁, 명동, 홍대 등 서울의 주요 관광지를 둘러보는 여행 패키지입니다.
          </CardDescription>
        </CardHeader>
        <CardFooter className="justify-between">
          <span className="text-lg font-bold text-blue-600">₩450,000</span>
          <Button>예약하기</Button>
        </CardFooter>
      </Card>
    </div>
  ),
};

export const KoreanMusicPlayer: Story = {
  render: () => (
    <div className="w-64">
      <Card className="overflow-hidden pt-0">
        <AspectRatio ratio={1} className="bg-gradient-to-br from-purple-400 via-pink-500 to-red-500">
          <div className="flex h-full w-full items-center justify-center text-white">
            <div className="text-center">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-3">
                <Music className="h-8 w-8" />
              </div>
              <p className="text-sm font-medium">앨범 커버</p>
            </div>
          </div>
        </AspectRatio>
        <CardContent>
          <CardTitle className="text-sm mb-1">봄날</CardTitle>
          <CardDescription className="text-xs mb-3">BTS</CardDescription>
          <div className="flex items-center justify-between">
            <span className="text-xs text-muted-foreground">2:30</span>
            <Button size="sm" variant="outline" className="w-8 h-8 p-0 rounded-full">
              <Play className="h-4 w-4 ml-0.5" />
            </Button>
            <span className="text-xs text-muted-foreground">4:12</span>
          </div>
        </CardContent>
      </Card>
    </div>
  ),
};

export const KoreanBlogPost: Story = {
  render: () => (
    <div className="w-96">
      <Card className="overflow-hidden pt-0">
        <AspectRatio ratio={2 / 1} className="bg-muted">
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-r from-blue-500 to-teal-500 text-white">
            <div className="text-center">
              <FileText className="mx-auto mb-2 h-8 w-8" />
              <p className="text-sm font-medium">블로그 포스트 이미지</p>
            </div>
          </div>
        </AspectRatio>
        <CardHeader>
          <div className="flex items-center text-xs text-muted-foreground mb-2">
            <span>2024년 1월 15일</span>
            <span className="mx-2">•</span>
            <span>개발</span>
          </div>
          <CardTitle className="text-xl">React 19의 새로운 기능들</CardTitle>
          <CardDescription className="leading-relaxed">
            React 19에서 새롭게 추가된 기능들과 개선사항들을 살펴보고, 
            실제 프로젝트에서 어떻게 활용할 수 있는지 알아봅시다.
          </CardDescription>
        </CardHeader>
        <CardFooter className="justify-between">
          <div className="flex items-center">
            <div className="w-8 h-8 bg-muted rounded-full mr-2"></div>
            <span className="text-sm font-medium">김개발</span>
          </div>
          <Button variant="link" className="p-0">
            더 읽기
          </Button>
        </CardFooter>
      </Card>
    </div>
  ),
};

export const VideoThumbnails: Story = {
  render: () => (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold">동영상 썸네일 갤러리</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {[
          { title: "React 기초 강의", duration: "12:34", views: "1.2K" },
          { title: "TypeScript 완전 정복", duration: "25:18", views: "3.4K" },
          { title: "Next.js 프로젝트 만들기", duration: "18:45", views: "2.1K" },
        ].map((video, i) => (
          <Card key={i} className="overflow-hidden pt-0">
            <AspectRatio ratio={16 / 9} className="bg-black">
              <div className="flex h-full w-full items-center justify-center relative">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-purple-600 opacity-80" />
                <div className="relative text-center text-white">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-2">
                    <Play className="h-6 w-6 ml-1" />
                  </div>
                  <p className="text-xs opacity-90">{video.duration}</p>
                </div>
              </div>
            </AspectRatio>
            <CardContent>
              <CardTitle className="text-sm line-clamp-2">{video.title}</CardTitle>
              <CardDescription className="text-xs">조회수 {video.views}회</CardDescription>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  ),
};

export const ProductShowcase: Story = {
  render: () => (
    <div className="max-w-4xl space-y-6">
      <h2 className="text-lg font-semibold">상품 진열장</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {[
          { name: "무선 이어폰", price: "₩89,000", category: "전자제품" },
          { name: "가죽 지갑", price: "₩45,000", category: "패션" },
          { name: "블루투스 스피커", price: "₩120,000", category: "전자제품" },
          { name: "백팩", price: "₩65,000", category: "패션" },
          { name: "스마트워치", price: "₩250,000", category: "전자제품" },
          { name: "선글라스", price: "₩35,000", category: "패션" },
        ].map((product, i) => (
          <Card key={i} className="overflow-hidden pt-0">
            <AspectRatio ratio={4 / 3} className="bg-muted">
              <div className={`flex h-full w-full items-center justify-center text-white bg-gradient-to-br ${
                i % 6 === 0 ? 'from-red-400 to-pink-500' :
                i % 6 === 1 ? 'from-blue-400 to-indigo-500' :
                i % 6 === 2 ? 'from-green-400 to-teal-500' :
                i % 6 === 3 ? 'from-yellow-400 to-orange-500' :
                i % 6 === 4 ? 'from-purple-400 to-pink-500' :
                'from-indigo-400 to-purple-500'
              }`}>
                <div className="text-center">
                  <Image className="mx-auto mb-2 h-8 w-8" />
                  <p className="text-xs opacity-90">상품 이미지</p>
                </div>
              </div>
            </AspectRatio>
            <CardHeader>
              <CardTitle className="text-base">{product.name}</CardTitle>
              <CardDescription className="text-xs">{product.category}</CardDescription>
            </CardHeader>
            <CardFooter className="justify-between items-center gap-4">
              <span className="font-semibold text-blue-600">{product.price}</span>
              <Button size="sm">구매하기</Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  ),
};