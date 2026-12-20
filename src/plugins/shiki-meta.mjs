// 코드 블록 메타 지원
//   ```kotlin title="UserRepository.kt" {2-3}
// title  → 상단 파일 이름
// {2-3}  → 강조할 줄 번호
function parseLines(spec) {
  const set = new Set();
  for (const part of spec.split(',')) {
    const [a, b] = part.trim().split('-').map(Number);
    if (!a) continue;
    for (let i = a; i <= (b || a); i++) set.add(i);
  }
  return set;
}

export default function shikiMeta() {
  return {
    name: 'blog-meta',
    pre(node) {
      const raw = this.options.meta?.__raw ?? '';
      const title = raw.match(/title="([^"]+)"/);
      if (title) node.properties['data-title'] = title[1];
      node.properties['data-lang'] = this.options.lang;
    },
    line(node, line) {
      const raw = this.options.meta?.__raw ?? '';
      const m = raw.match(/\{([\d,\-\s]+)\}/);
      if (m && parseLines(m[1]).has(line)) this.addClassToHast(node, 'hl');
    },
  };
}
