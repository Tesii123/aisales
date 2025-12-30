import Link from 'next/link';

export default function Home() {
  return (
    <main style={{ padding: 24, fontFamily: 'system-ui, -apple-system, Segoe UI, Roboto' }}>
      <h1>AI Sales — 本地首页（Pages Router）</h1>
      <p>点击下方链接进入预览页：</p>
      <p>
        <Link href="/preview">进入 /preview</Link>
      </p>
    </main>
  );
}
