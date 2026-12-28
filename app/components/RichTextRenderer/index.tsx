"use client";

import { useEffect, useState } from "react";
import DOMPurify from "dompurify";

interface RichTextRendererProps {
  content: string;
  className?: string;
  maxLines?: number; // Para truncar texto em cards
}

export function RichTextRenderer({
  content,
  className = "",
  maxLines
}: RichTextRendererProps) {
  const [sanitizedContent, setSanitizedContent] = useState("");

  useEffect(() => {
    // Sanitiza o HTML para prevenir XSS
    if (content) {
      const clean = DOMPurify.sanitize(content, {
        ALLOWED_TAGS: [
          'p', 'strong', 'em', 'u', 'code', 'pre',
          'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
          'ul', 'ol', 'li', 'blockquote', 'a', 'br',
          'img', 'video', 'hr', 'div'
        ],
        ALLOWED_ATTR: [
          'href', 'target', 'rel', 'src', 'alt', 'width',
          'autoplay', 'muted', 'loop', 'playsinline'
        ],
        RETURN_DOM: true
      }) as HTMLElement;
      // O CSS não enxerga texto solto ao lado de <strong>/<em>, então a marcação é feita aqui.
      clean.querySelectorAll("p").forEach((p) => {
        const only = p.childNodes.length === 1 ? p.firstElementChild?.tagName : null;
        if (only === "STRONG" && p.parentElement === clean) p.className = "rich-text-sub";
        if (only === "EM" && p.previousElementSibling?.matches("img, video")) p.className = "rich-text-caption";
      });
      setSanitizedContent(clean.innerHTML);
    }
  }, [content]);

  if (!sanitizedContent) {
    return null;
  }

  const truncateClasses = maxLines ? `
    overflow-hidden
    [&_p]:!mb-0 [&_p]:!mt-0
    [&_ul]:!mb-0 [&_ul]:!mt-0
    [&_li]:!mb-0
  ` : "";

  const truncateStyle = maxLines ? {
    display: "-webkit-box",
    WebkitLineClamp: maxLines,
    WebkitBoxOrient: "vertical" as const,
    overflow: "hidden",
  } : undefined;

  return (
    <div
      className={`rich-text ${truncateClasses} ${className}`}
      style={truncateStyle}
      dangerouslySetInnerHTML={{ __html: sanitizedContent }}
    />
  );
}