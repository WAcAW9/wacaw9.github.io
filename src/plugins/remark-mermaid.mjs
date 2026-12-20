import { visit } from 'unist-util-visit';

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// ```mermaid 코드 블록을 그대로 두고, 브라우저에서 다이어그램으로 그려지게 바꿔요.
export default function remarkMermaid() {
  return (tree) => {
    visit(tree, 'code', (node, index, parent) => {
      if (node.lang !== 'mermaid' || !parent) return;
      parent.children[index] = {
        type: 'html',
        value: `<figure class="diagram"><pre class="mermaid">${esc(node.value)}</pre></figure>`,
      };
    });
  };
}
