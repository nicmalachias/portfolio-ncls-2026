import { Node, mergeAttributes } from "@tiptap/react";

/** Vídeo curto que toca sozinho, sem som e em loop, com os controles para pausar. */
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
        controls: "",
        autoplay: "",
        muted: "",
        loop: "",
        playsinline: "",
      }),
    ];
  },
});
