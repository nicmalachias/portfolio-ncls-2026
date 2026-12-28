"use client";

import { useRef } from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Placeholder from "@tiptap/extension-placeholder";
import Link from "@tiptap/extension-link";
import { toast } from "sonner";
import { ResizableImage } from "./ResizableImage";
import { Video } from "./Video";
import { Column, Columns, toggleColumns } from "./Columns";
import { BoldIcon, CodeIcon, Columns2Icon, Heading2Icon, Heading3Icon, ImageIcon, ItalicIcon, LinkIcon, ListIcon, ListOrderedIcon, MinusIcon, PilcrowIcon, QuoteIcon } from "lucide-react";

interface RichTextEditorProps {
  content: string;
  onChange: (content: string) => void;
  placeholder?: string;
  onImageUpload?: (file: File) => Promise<string>;
}

export function RichTextEditor({ content, onChange, placeholder = "Digite a descrição do projeto...", onImageUpload }: RichTextEditorProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const editor = useEditor({
    extensions: [
      StarterKit,
      Placeholder.configure({
        placeholder,
      }),
      Link.configure({
        openOnClick: false,
      }),
      ResizableImage.configure({
        HTMLAttributes: {
          class: "rounded-xl",
        },
      }),
      Video,
      Columns,
      Column,
    ],
    content,
    immediatelyRender: false,
    editorProps: { attributes: { class: "rich-text" } },
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
    },
  });

  if (!editor) {
    return null;
  }

  const addLink = () => {
    const url = window.prompt("Digite a URL do link:");
    if (url) {
      editor.chain().focus().extendMarkRange("link").setLink({ href: url }).run();
    }
  };

  const handleImageButtonClick = () => {
    if (!onImageUpload) return;
    fileInputRef.current?.click();
  };

  const handleImageFileSelected = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file || !onImageUpload) return;

    try {
      toast.loading("Fazendo upload do arquivo...", { id: "editor-image-upload" });
      const url = await onImageUpload(file);
      if (file.type.startsWith("video/")) {
        editor.chain().focus().insertContent({ type: "video", attrs: { src: url } }).run();
      } else {
        editor.chain().focus().setImage({ src: url }).run();
      }
      toast.success("Arquivo inserido!", { id: "editor-image-upload" });
    } catch (error) {
      console.error("Erro ao inserir arquivo:", error);
      toast.error("Falha no upload do arquivo.", { id: "editor-image-upload" });
    }
  };

  const MenuButton = ({
    onClick,
    isActive,
    disabled,
    label,
    children
  }: {
    onClick: () => void;
    isActive?: boolean;
    disabled?: boolean;
    label?: string;
    children: React.ReactNode
  }) => (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-pressed={isActive}
      aria-label={label}
      title={label}
      className={`grid size-9 place-items-center rounded-full transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-30 ${
        isActive ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-secondary hover:text-foreground"
      }`}
    >
      {children}
    </button>
  );

  return (
    <div className="rounded-2xl border border-input bg-background/40 transition-colors duration-300 focus-within:border-primary focus-within:ring-[3px] focus-within:ring-ring/25">
      {/* Toolbar */}
      <div className="sticky top-20 z-10 rounded-t-2xl border-b border-border bg-background/90 px-2 py-2 backdrop-blur-md">
        <div className="flex flex-wrap items-center gap-0.5">
          <MenuButton
            onClick={() => editor.chain().focus().toggleBold().run()}
            isActive={editor.isActive("bold")}
          >
            <BoldIcon className="h-4 w-4" />
          </MenuButton>

          <MenuButton
            onClick={() => editor.chain().focus().toggleItalic().run()}
            isActive={editor.isActive("italic")}
          >
            <ItalicIcon className="h-4 w-4" />
          </MenuButton>

          <MenuButton
            onClick={() => editor.chain().focus().toggleCode().run()}
            isActive={editor.isActive("code")}
          >
            <CodeIcon className="h-4 w-4" />
          </MenuButton>

          <div className="mx-1.5 h-5 w-px bg-border"></div>

          <MenuButton
            onClick={() => editor.chain().focus().setParagraph().run()}
            isActive={editor.isActive("paragraph")}
          >
            <PilcrowIcon className="h-4 w-4" />
          </MenuButton>

          <MenuButton
            onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
            isActive={editor.isActive("heading", { level: 2 })}
          >
            <Heading2Icon className="h-4 w-4" />
          </MenuButton>

          <MenuButton
            onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
            isActive={editor.isActive("heading", { level: 3 })}
          >
            <Heading3Icon className="h-4 w-4" />
          </MenuButton>

          <MenuButton
            onClick={() => editor.chain().focus().toggleBulletList().run()}
            isActive={editor.isActive("bulletList")}
          >
            <ListIcon className="h-4 w-4" />
          </MenuButton>

          <MenuButton
            onClick={() => editor.chain().focus().toggleOrderedList().run()}
            isActive={editor.isActive("orderedList")}
          >
            <ListOrderedIcon className="h-4 w-4" />
          </MenuButton>

          <MenuButton
            onClick={() => editor.chain().focus().toggleBlockquote().run()}
            isActive={editor.isActive("blockquote")}
          >
            <QuoteIcon className="h-4 w-4" />
          </MenuButton>

          <div className="w-px h-6 bg-beige/30 mx-1"></div>

          <MenuButton onClick={addLink}>
            <LinkIcon className="h-4 w-4" />
          </MenuButton>

          <MenuButton
            onClick={() => editor.chain().focus().setHorizontalRule().run()}
          >
            <MinusIcon className="h-4 w-4" />
          </MenuButton>

          {onImageUpload && (
            <MenuButton onClick={handleImageButtonClick}>
              <ImageIcon className="h-4 w-4" />
            </MenuButton>
          )}

          <MenuButton
            onClick={() => toggleColumns(editor)}
            isActive={editor.isActive("columns")}
            label="Lado a lado"
          >
            <Columns2Icon className="h-4 w-4" />
          </MenuButton>
        </div>
      </div>

      {onImageUpload && (
        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/jpg,video/mp4"
          className="hidden"
          onChange={handleImageFileSelected}
        />
      )}

      {/* Editor */}
      <div className="px-5 py-6 md:px-8 md:py-8">
        <EditorContent
          editor={editor}
          className="max-w-none focus:outline-none min-h-60
            [&_.ProseMirror]:outline-none
            [&_.ProseMirror]:min-h-60
            [&_.ProseMirror_p.is-editor-empty:first-child::before]:content-[attr(data-placeholder)]
            [&_.ProseMirror_p.is-editor-empty:first-child::before]:text-muted-foreground/60
            [&_.ProseMirror_p.is-editor-empty:first-child::before]:float-left
            [&_.ProseMirror_p.is-editor-empty:first-child::before]:pointer-events-none
            [&_.ProseMirror_p.is-editor-empty:first-child::before]:h-0
            [&_.ProseMirror]:text-foreground
            [&_.ProseMirror]:text-base
            [&_.ProseMirror]:leading-relaxed
            [&_[data-column]]:rounded-xl [&_[data-column]]:border [&_[data-column]]:border-dashed [&_[data-column]]:border-border [&_[data-column]]:p-2
            [&_p:empty]:!block [&_img]:!my-0 [&_span:has(>img)]:my-6 [&_[data-column]_span:has(>img)]:!mt-0
            [&_:is(video,span:has(>img))+p:has(>em:only-child)]:text-sm [&_:is(video,span:has(>img))+p:has(>em:only-child)]:text-muted-foreground"
        />
      </div>
    </div>
  );
}
