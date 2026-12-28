import { Node, findParentNode, type Editor } from "@tiptap/react";
import { NodeSelection, TextSelection } from "@tiptap/pm/state";
import type { Node as ProseMirrorNode } from "@tiptap/pm/model";

/** Duas colunas lado a lado; no celular o site empilha uma sobre a outra. */
export const Columns = Node.create({
  name: "columns",
  group: "block",
  content: "column column",
  isolating: true,

  parseHTML() {
    return [{ tag: "div[data-columns]" }];
  },

  renderHTML() {
    return ["div", { "data-columns": "" }, 0];
  },
});

// Sem "block+" de propósito: evita colunas dentro de colunas.
export const Column = Node.create({
  name: "column",
  content: "(paragraph | image | video)+",
  isolating: true,

  parseHTML() {
    return [{ tag: "div[data-column]" }];
  },

  renderHTML() {
    return ["div", { "data-column": "" }, 0];
  },
});

/** Cria as colunas (a mídia selecionada vai para a esquerda) ou, dentro delas, desfaz e mantém o conteúdo. */
export function toggleColumns(editor: Editor) {
  const { state, view } = editor;
  const { selection, schema, tr } = state;

  const current = findParentNode((node) => node.type.name === "columns")(selection);
  if (current) {
    const content: ProseMirrorNode[] = [];
    current.node.forEach((column) => column.forEach((child) => content.push(child)));
    view.dispatch(tr.replaceWith(current.pos, current.pos + current.node.nodeSize, content));
    view.focus();
    return;
  }

  const media =
    selection instanceof NodeSelection && ["image", "video"].includes(selection.node.type.name)
      ? selection.node
      : null;
  const { column, columns, paragraph } = schema.nodes;
  const node = columns.create(null, [
    column.create(null, media ? [media, paragraph.create()] : paragraph.create()),
    column.create(null, paragraph.create()),
  ]);
  tr.replaceSelectionWith(node);

  // Cursor na primeira coluna vazia.
  tr.doc.descendants((child, pos) => {
    if (child !== node) return true;
    const target = media ? pos + 1 + node.child(0).nodeSize : pos + 1;
    tr.setSelection(TextSelection.near(tr.doc.resolve(target + 1)));
    return false;
  });
  view.dispatch(tr.scrollIntoView());
  view.focus();
}
