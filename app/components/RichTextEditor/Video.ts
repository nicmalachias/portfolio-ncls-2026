import { Node, mergeAttributes } from "@tiptap/react";

/** Vídeo curto que toca sozinho, sem som e em loop, sem controles. */
export const Video = Node.create({
  name: "video",
  group: "block",
  atom: true,
  draggable: true,

  addAttributes() {
    return { src: { default: null } };
  },

  parseHTML() {
    return [{ tag: "video[src]" }];
  },

  renderHTML({ HTMLAttributes }) {
    return [
      "video",
      mergeAttributes(HTMLAttributes, {
        autoplay: "",
        muted: "",
        loop: "",
        playsinline: "",
      }),
    ];
  },
});
