---
name: codebase
description: React/shadcn UI component prompt: codebase. Use when the user needs this component or a similar UI pattern.
type: component
category: programming/frontend/components/codebase
---


You are given a task to integrate an existing React component in the codebase

The codebase should support:

- shadcn project structure
- Tailwind CSS
- Typescript

If it doesn't, provide instructions on how to setup project via shadcn CLI, install Tailwind or Typescript.

Determine the default path for components and styles.
If default path for components is not /components/ui, provide instructions on why it's important to create this folder
Copy-paste this component to /components/ui folder:

```tsx
code-block.tsx
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { nightOwl } from "react-syntax-highlighter/dist/esm/styles/prism";

import { Check, Copy, File, FileCode, FileText } from "lucide-react";

const Icons = {
  check: Check,
  copy: Copy,
  file: File,
  javascript: FileCode,
  typescript: FileCode,
  css: FileText,
};

interface FileBlock {
  title: string;
  code: string;
  language?: string;
}

interface CodeBlockProps {
  files: FileBlock[];
  defaultTitle?: string;
  className?: string;
}

const lightTheme = {
  ...nightOwl,
  'pre[class*="language-"]': {
    ...nightOwl['pre[class*="language-"]'],
    background: "transparent",
  },
  'code[class*="language-"]': {
    ...nightOwl['code[class*="language-"]'],
    color: "hsl(var(--foreground))",
  },
  comment: {
    color: "hsl(var(--muted-foreground))",
    fontStyle: "italic",
  },
  punctuation: {
    color: "hsl(var(--foreground))",
  },
  property: {
    color: "#0550FF",
  },
  string: {
    color: "#14532D",
  },
  keyword: {
    color: "#9333EA",
  },
  function: {
    color: "#E45C3A",
  },
  boolean: {
    color: "#9333EA",
  },
  number: {
    color: "#9333EA",
  },
  operator: {
    color: "hsl(var(--foreground))",
  },
};

const darkTheme = {
  ...nightOwl,
  'pre[class*="language-"]': {
    ...nightOwl['pre[class*="language-"]'],
    background: "transparent",
  },
};

export function CodeBlock({ files, defaultTitle, className }: CodeBlockProps) {
  const [activeTitle, setActiveTitle] = useState(
    defaultTitle || files[0]?.title
  );
  const [copied, setCopied] = useState(false);

  const activeFile = files.find((file) => file.title === activeTitle);
  const code = activeFile?.code || "";
  const language =
    activeFile?.language || getLanguageFromFileName(activeTitle || "");

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  return (
    <div
      className={cn(
        "relative rounded-lg border bg-card text-card-foreground",
        "backdrop-blur-md",
        className
      )}
    >
      <div className="flex items-center justify-between border-b px-4 py-2">
        <div className="flex gap-2">
          {files.map(({ title }) => (
            <Button
              key={title}
              variant={title === activeTitle ? "secondary" : "ghost"}
              size="sm"
              onClick={() => setActiveTitle(title)}
              className="gap-2"
            >
              <FileIcon fileName={title} />
              <span className="hidden sm:inline">{title}</span>
            </Button>
          ))}
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => copyToClipboard(code)}
          className="h-8 w-8"
        >
          {copied ? (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
            >
              <Icons.check className="h-4 w-4" />
            </motion.div>
          ) : (
            <Icons.copy className="h-4 w-4" />
          )}
        </Button>
      </div>
      <div className="max-h-[400px] overflow-auto">
        <SyntaxHighlighter
          language={language}
          style={
            document.documentElement.classList.contains("dark")
              ? darkTheme
              : lightTheme
          }
          customStyle={{
            margin: 0,
            padding: "1rem",
            background: "transparent",
            fontSize: "0.9rem",
          }}
        >
          {code}
        </SyntaxHighlighter>
      </div>
    </div>
  );
}

function getLanguageFromFileName(fileName: string): string {
  const ext = fileName.split(".").pop()?.toLowerCase();
  const languageMap: Record<string, string> = {
    js: "javascript",
    jsx: "jsx",
    ts: "typescript",
    tsx: "typescript",
    html: "html",
    css: "css",
    json: "json",
  };
  return languageMap[ext || ""] || "javascript";
}

function FileIcon({ fileName }: { fileName: string }) {
  const ext = fileName.split(".").pop()?.toLowerCase();
  switch (ext) {
    case "js":
    case "jsx":
      return <Icons.javascript className="h-4 w-4" />;
    case "ts":
    case "tsx":
      return <Icons.typescript className="h-4 w-4" />;
    case "css":
      return <Icons.css className="h-4 w-4" />;
    default:
      return <Icons.file className="h-4 w-4" />;
  }
}


demo.tsx
import { CodeBlock } from "@/components/ui/code-block";

const files = [
  {
    title: "theme.ts",
    code: `export const theme = {
  colors: {
    primary: '#3b82f6',
    secondary: '#10b981',
    background: '#0f172a',
  },
  fonts: {
    body: 'Inter, sans-serif',
    code: 'Fira Code, monospace',
  }
}`,
    language: "typescript",
  },
  {
    title: "styles.css",
    code: `.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
}

.button {
  background: var(--primary);
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 0.5rem;
}`,
    language: "css",
  },
];

export function CodeBlockDemo() {
  return (
    <div className="p-4 size-[400px]">
      <CodeBlock
        files={files}
        defaultTitle="theme.ts"
        className="size-[400px]"
      />
    </div>
  );
}

```

Copy-paste these files for dependencies:

```tsx
shadcn/button
import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        destructive:
          "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline:
          "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3",
        lg: "h-11 rounded-md px-8",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  },
)
Button.displayName = "Button"

export { Button, buttonVariants }

```

Install NPM dependencies:

```bash
lucide-react, framer-motion, react-syntax-highlighter, @radix-ui/react-slot, class-variance-authority
```

Implementation Guidelines

1. Analyze the component structure and identify all required dependencies
2. Review the component's argumens and state
3. Identify any required context providers or hooks and install them
4. Questions to Ask

- What data/props will be passed to this component?
- Are there any specific state management requirements?
- Are there any required assets (images, icons, etc.)?
- What is the expected responsive behavior?
- What is the best place to use this component in the app?

Steps to integrate
 0. Copy paste all the code above in the correct directories

1. Install external dependencies
2. Fill image assets with Unsplash stock images you know exist
3. Use lucide-react icons for svgs or logos if component requires them





// --- Component ---
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { nightOwl } from "react-syntax-highlighter/dist/esm/styles/prism";

import { Check, Copy, File, FileCode, FileText } from "lucide-react";

const Icons = {
  check: Check,
  copy: Copy,
  file: File,
  javascript: FileCode,
  typescript: FileCode,
  css: FileText,
};

interface FileBlock {
  title: string;
  code: string;
  language?: string;
}

interface CodeBlockProps {
  files: FileBlock[];
  defaultTitle?: string;
  className?: string;
}

const lightTheme = {
  ...nightOwl,
  'pre[class*="language-"]': {
    ...nightOwl['pre[class*="language-"]'],
    background: "transparent",
  },
  'code[class*="language-"]': {
    ...nightOwl['code[class*="language-"]'],
    color: "hsl(var(--foreground))",
  },
  comment: {
    color: "hsl(var(--muted-foreground))",
    fontStyle: "italic",
  },
  punctuation: {
    color: "hsl(var(--foreground))",
  },
  property: {
    color: "#0550FF",
  },
  string: {
    color: "#14532D",
  },
  keyword: {
    color: "#9333EA",
  },
  function: {
    color: "#E45C3A",
  },
  boolean: {
    color: "#9333EA",
  },
  number: {
    color: "#9333EA",
  },
  operator: {
    color: "hsl(var(--foreground))",
  },
};

const darkTheme = {
  ...nightOwl,
  'pre[class*="language-"]': {
    ...nightOwl['pre[class*="language-"]'],
    background: "transparent",
  },
};

export function CodeBlock({ files, defaultTitle, className }: CodeBlockProps) {
  const [activeTitle, setActiveTitle] = useState(
    defaultTitle || files[0]?.title
  );
  const [copied, setCopied] = useState(false);

  const activeFile = files.find((file) => file.title === activeTitle);
  const code = activeFile?.code || "";
  const language =
    activeFile?.language || getLanguageFromFileName(activeTitle || "");

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  return (
    <div
      className={cn(
        "relative rounded-lg border bg-card text-card-foreground",
        "backdrop-blur-md",
        className
      )}
    >
      <div className="flex items-center justify-between border-b px-4 py-2">
        <div className="flex gap-2">
          {files.map(({ title }) => (
            <Button
              key={title}
              variant={title === activeTitle ? "secondary" : "ghost"}
              size="sm"
              onClick={() => setActiveTitle(title)}
              className="gap-2"
            >
              <FileIcon fileName={title} />
              <span className="hidden sm:inline">{title}</span>
            </Button>
          ))}
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => copyToClipboard(code)}
          className="h-8 w-8"
        >
          {copied ? (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
            >
              <Icons.check className="h-4 w-4" />
            </motion.div>
          ) : (
            <Icons.copy className="h-4 w-4" />
          )}
        </Button>
      </div>
      <div className="max-h-[400px] overflow-auto">
        <SyntaxHighlighter
          language={language}
          style={
            document.documentElement.classList.contains("dark")
              ? darkTheme
              : lightTheme
          }
          customStyle={{
            margin: 0,
            padding: "1rem",
            background: "transparent",
            fontSize: "0.9rem",
          }}
        >
          {code}
        </SyntaxHighlighter>
      </div>
    </div>
  );
}

function getLanguageFromFileName(fileName: string): string {
  const ext = fileName.split(".").pop()?.toLowerCase();
  const languageMap: Record<string, string> = {
    js: "javascript",
    jsx: "jsx",
    ts: "typescript",
    tsx: "typescript",
    html: "html",
    css: "css",
    json: "json",
  };
  return languageMap[ext || ""] || "javascript";
}

function FileIcon({ fileName }: { fileName: string }) {
  const ext = fileName.split(".").pop()?.toLowerCase();
  switch (ext) {
    case "js":
    case "jsx":
      return <Icons.javascript className="h-4 w-4" />;
    case "ts":
    case "tsx":
      return <Icons.typescript className="h-4 w-4" />;
    case "css":
      return <Icons.css className="h-4 w-4" />;
    default:
      return <Icons.file className="h-4 w-4" />;
  }
}


// --- Demo ---
import { CodeBlock } from "@/components/ui/code-block";

const files = [
  {
    title: "theme.ts",
    code: `export const theme = {
  colors: {
    primary: '#3b82f6',
    secondary: '#10b981',
    background: '#0f172a',
  },
  fonts: {
    body: 'Inter, sans-serif',
    code: 'Fira Code, monospace',
  }
}`,
    language: "typescript",
  },
  {
    title: "styles.css",
    code: `.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
}

.button {
  background: var(--primary);
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 0.5rem;
}`,
    language: "css",
  },
];

export function CodeBlockDemo() {
  return (
    <div className="p-4 size-[400px]">
      <CodeBlock
        files={files}
        defaultTitle="theme.ts"
        className="size-[400px]"
      />
    </div>
  );
}
