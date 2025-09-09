import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Copy, Check, Heart } from "lucide-react";
import { ThemeEditorState } from "@/types/editor";
import { ScrollArea, ScrollBar } from "../ui/scroll-area";
// import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
  TabsIndicator,
} from "@/components/ui/base-ui-tabs";
import {
  Select,
  SelectContent,
  SelectTrigger,
  SelectValue,
  SelectItem,
} from "@/components/ui/select";
import { usePostHog } from "posthog-js/react";
import { useEditorStore } from "@/store/editor-store";
import { usePreferencesStore } from "@/store/preferences-store";
import { generateThemeCode, generateTailwindConfigCode } from "@/utils/theme-style-generator";
import { useThemePresetStore } from "@/store/theme-preset-store";
import { useDialogActions } from "@/hooks/use-dialog-actions";
import { ColorFormat } from "@/types";

interface CodePanelProps {
  themeEditorState: ThemeEditorState;
}

const CodePanel: React.FC<CodePanelProps> = ({ themeEditorState }) => {
  const [registryCopied, setRegistryCopied] = useState(false);
  const [copied, setCopied] = useState(false);
  const posthog = usePostHog();
  const { handleSaveClick } = useDialogActions();

  const preset = useEditorStore((state) => state.themeState.preset);
  const colorFormat = usePreferencesStore((state) => state.colorFormat);
  const tailwindVersion = usePreferencesStore((state) => state.tailwindVersion);
  const packageManager = usePreferencesStore((state) => state.packageManager);
  const setColorFormat = usePreferencesStore((state) => state.setColorFormat);
  const setTailwindVersion = usePreferencesStore((state) => state.setTailwindVersion);
  const setPackageManager = usePreferencesStore((state) => state.setPackageManager);
  const hasUnsavedChanges = useEditorStore((state) => state.hasUnsavedChanges);

  const isSavedPreset = useThemePresetStore(
    (state) => preset && state.getPreset(preset)?.source === "SAVED"
  );
  const getAvailableColorFormats = usePreferencesStore((state) => state.getAvailableColorFormats);

  const code = (tailwindVersion === "4" && colorFormat === "oklch") 
    ? mineseedThemeCode + generateThemeCode(themeEditorState, colorFormat, tailwindVersion)
    : generateThemeCode(themeEditorState, colorFormat, tailwindVersion);
  const configCode = generateTailwindConfigCode(themeEditorState, tailwindVersion);

  const getRegistryCommand = (preset: string) => {
    const url = isSavedPreset
      ? `https://tweakcn.com/r/themes/${preset}`
      : `https://tweakcn.com/r/themes/${preset}.json`;
    switch (packageManager) {
      case "pnpm":
        return `pnpm dlx shadcn@latest add ${url}`;
      case "npm":
        return `npx shadcn@latest add ${url}`;
      case "yarn":
        return `yarn dlx shadcn@latest add ${url}`;
      case "bun":
        return `bunx shadcn@latest add ${url}`;
    }
  };

  const copyRegistryCommand = async () => {
    try {
      await navigator.clipboard.writeText(getRegistryCommand(preset ?? "default"));
      setRegistryCopied(true);
      setTimeout(() => setRegistryCopied(false), 2000);
      captureCopyEvent("COPY_REGISTRY_COMMAND");
    } catch (err) {
      console.error("Failed to copy text:", err);
    }
  };

  const captureCopyEvent = (event: string) => {
    posthog.capture(event, {
      editorType: "theme",
      preset,
      colorFormat,
      tailwindVersion,
    });
  };

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
      captureCopyEvent("COPY_CODE");
    } catch (err) {
      console.error("Failed to copy text:", err);
    }
  };

  const showRegistryCommand = useMemo(() => {
    return preset && preset !== "default" && !hasUnsavedChanges();
  }, [preset, hasUnsavedChanges]);

  const PackageManagerHeader = ({ actionButton }: { actionButton: React.ReactNode }) => (
    <div className="flex border-b">
      {(["pnpm", "npm", "yarn", "bun"] as const).map((pm) => (
        <button
          key={pm}
          onClick={() => setPackageManager(pm)}
          className={`px-3 py-1.5 text-sm font-medium ${packageManager === pm
            ? "bg-muted text-foreground"
            : "text-muted-foreground hover:text-foreground"
            }`}
        >
          {pm}
        </button>
      ))}
      {actionButton}
    </div>
  );

  return (
    <div className="flex h-full flex-col">
      <div className="mb-4 flex-none">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-lg font-semibold">Theme Code</h2>
        </div>
        <div className="mt-4 overflow-hidden rounded-md border">
          <PackageManagerHeader
            actionButton={
              showRegistryCommand ? (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={copyRegistryCommand}
                  className="ml-auto h-8"
                  aria-label={registryCopied ? "Copied to clipboard" : "Copy to clipboard"}
                >
                  {registryCopied ? <Check className="size-4" /> : <Copy className="size-4" />}
                </Button>
              ) : (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleSaveClick()}
                  className="ml-auto h-8 gap-1"
                  aria-label="Save theme"
                >
                  <Heart className="size-4" />
                  <span className="sr-only sm:not-sr-only">Save</span>
                </Button>
              )
            }
          />
          <div className="bg-muted/50 flex items-center justify-between p-2">
            {showRegistryCommand ? (
              <ScrollArea className="w-full">
                <div className="overflow-y-hidden pb-2 whitespace-nowrap">
                  <code className="font-mono text-sm">{getRegistryCommand(preset as string)}</code>
                </div>
                <ScrollBar orientation="horizontal" />
              </ScrollArea>
            ) : (
              <div className="text-muted-foreground text-sm">
                Save your theme to get the registry command
              </div>
            )}
          </div>
        </div>
      </div>
      <div className="mb-4 flex items-center gap-2">
        <Select
          value={tailwindVersion}
          onValueChange={(value: "3" | "4") => {
            setTailwindVersion(value);
            if (value === "4" && colorFormat === "hsl") {
              setColorFormat("oklch");
            }
          }}
        >
          <SelectTrigger className="bg-muted/50 w-fit gap-1 border-none outline-hidden focus:border-none focus:ring-transparent">
            <SelectValue className="focus:ring-transparent" />
          </SelectTrigger>
          <SelectContent className="z-99999">
            <SelectItem value="3">Tailwind v3</SelectItem>
            <SelectItem value="4">Tailwind v4</SelectItem>
          </SelectContent>
        </Select>
        <Select value={colorFormat} onValueChange={(value: ColorFormat) => setColorFormat(value)}>
          <SelectTrigger className="bg-muted/50 w-fit gap-1 border-none outline-hidden focus:border-none focus:ring-transparent">
            <SelectValue className="focus:ring-transparent" />
          </SelectTrigger>
          <SelectContent className="z-99999">
            {getAvailableColorFormats().map((colorFormat) => (
              <SelectItem key={colorFormat} value={colorFormat}>
                {colorFormat}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <Tabs
        defaultValue="index.css"
        className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-lg border"
      >
        <div className="bg-muted/50 flex flex-none items-center justify-between border-b px-4 py-2">
          <TabsList className="h-8 bg-transparent p-0">
            <TabsTrigger value="index.css" className="h-7 px-3 text-sm font-medium">
              index.css
            </TabsTrigger>
            {tailwindVersion === "3" && (
              <TabsTrigger value="tailwind.config.ts" className="h-7 px-3 text-sm font-medium">
                tailwind.config.ts
              </TabsTrigger>
            )}
            <TabsIndicator className="bg-background rounded-sm" />
          </TabsList>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => copyToClipboard(code)}
              className="h-8"
              aria-label={copied ? "Copied to clipboard" : "Copy to clipboard"}
            >
              {copied ? (
                <>
                  <Check className="size-4" />
                  <span className="sr-only md:not-sr-only">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="size-4" />
                  <span className="sr-only md:not-sr-only">Copy</span>
                </>
              )}
            </Button>
          </div>
        </div>

        <TabsContent value="index.css" className="overflow-hidden">
          <ScrollArea className="relative h-full">
            <pre className="h-full p-4 text-sm">
              <code>{code}</code>
            </pre>
            <ScrollBar orientation="horizontal" />
            <ScrollBar orientation="vertical" />
          </ScrollArea>
        </TabsContent>

        {tailwindVersion === "3" && (
          <TabsContent value="tailwind.config.ts" className="overflow-hidden">
            <ScrollArea className="relative h-full">
              <pre className="h-full p-4 text-sm">
                <code>{configCode}</code>
              </pre>
              <ScrollBar orientation="horizontal" />
              <ScrollBar orientation="vertical" />
            </ScrollArea>
          </TabsContent>
        )}
      </Tabs>
    </div>
  );
};

export default CodePanel;

const mineseedThemeCode = `@import url("https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css");
@import url('https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap');

@theme {
  --font-poppins: "Poppins", sans-serif;
  --font-parimary: var(--font-poppins);
  --font-pretendard: "Pretendard Variable", Pretendard, sans-serif;
  --font-secondary: var(--font-pretendard);
  /* brand-black (Potential Black → Twinkling White) */
  --color-brand-black-50:  oklch(1.00 0 0); /* #FFFFFF */
  --color-brand-black-100: oklch(0.96 0 0);
  --color-brand-black-200: oklch(0.89 0 0);  /* #DDDDDD */
  --color-brand-black-300: oklch(0.78 0 0);
  --color-brand-black-400: oklch(0.67 0 0);  /* #979797 */
  --color-brand-black-500: oklch(0.60 0 0);
  --color-brand-black-600: oklch(0.52 0 0);  /* #6A6A6A */
  --color-brand-black-700: oklch(0.44 0 0);
  --color-brand-black-800: oklch(0.36 0 0);  /* #3F3F3F */
  --color-brand-black-900: oklch(0.12 0 0);
  --color-brand-black-950: oklch(0.0000 0 0); /* #000000 */

  /* brand-blue (E6EDF8 → Inspiring Blue → Arising Blue) */
  --color-brand-blue-50:  oklch(0.94 0.01 259.42); /* #E6EDF8 */
  --color-brand-blue-100: oklch(0.9023 0.0301 258.25);
  --color-brand-blue-200: oklch(0.8189 0.0570 255.91); /* #ACC6E9 */
  --color-brand-blue-300: oklch(0.7869 0.0660 255.75);
  --color-brand-blue-400: oklch(0.7548 0.0751 255.59); /* #90B2DF */
  --color-brand-blue-500: oklch(0.6771 0.0806 255.66);
  --color-brand-blue-600: oklch(0.5993 0.0862 255.73); /* #5D82B3 */
  --color-brand-blue-700: oklch(0.5131 0.0820 255.80);
  --color-brand-blue-800: oklch(0.4270 0.0779 255.87); /* #315079 */
  --color-brand-blue-900: oklch(0.3625 0.0717 255.83);
  --color-brand-blue-950: oklch(0.3303 0.0686 255.81); /* #1C3658 */

  /* brand-purple (ECE1FF → Fragrance Violet → Dreaming Purple) */
  --color-brand-purple-50:  oklch(0.9275 0.0419 302.24); /* #ECE1FF */
  --color-brand-purple-100: oklch(0.9047 0.0560 302.32);
  --color-brand-purple-200: oklch(0.8590 0.0841 302.47); /* #DBC4FF */
  --color-brand-purple-300: oklch(0.8009 0.0970 302.00);
  --color-brand-purple-400: oklch(0.7428 0.1100 301.54); /* #B89BE6 */
  --color-brand-purple-500: oklch(0.6785 0.1481 300.06);
  --color-brand-purple-600: oklch(0.6142 0.1862 298.57); /* #9564E3 */
  --color-brand-purple-700: oklch(0.5712 0.1784 298.20);
  --color-brand-purple-800: oklch(0.5281 0.1705 297.84); /* #794EBF */
  --color-brand-purple-900: oklch(0.4670 0.1570 297.65);
  --color-brand-purple-950: oklch(0.43 0.15 297.56); /* #5D3898 */

  --color-brand-dreaming-purple: var(--color-brand-purple-950);
  --color-brand-fragrance-violet: var(--color-brand-purple-400);
  --color-brand-arising-blue: var(--color-brand-blue-950);
  --color-brand-inspiring-blue: var(--color-brand-blue-200);
  --color-brand-potential-black: var(--color-brand-black-950);
  --color-brand-twinkling-white: var(--color-brand-black-50);
}
  
`;