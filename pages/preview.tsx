
import { useEffect, useRef, useState } from 'react';

export default function FigmaMakeEmbed() {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [ready, setReady] = useState(false);

  // 你的 Figma OAuth App Client ID（已填入）
  const clientId = 'KutU9FoUSk02vCTvmWNnxi';

  // 本地占位；上线后改为你的 Vercel 子域名（不带 https）
  const embedHost = process.env.NEXT_PUBLIC_EMBED_HOST ?? 'localhost';

  // 来自你提供的 Figma Make 链接
  const fileKey = 'oQBBXIgJrMInicvCnRsDi0';
  const nodeId = 'fFB1UrQlznEtWSLg-1';

  // 正确的 Embed API 端点（必须携带 client-id 与 embed-host）
  const protoUrl =
    `https://embed.figma.com/proto/${fileKey}` +
    `?node-id=${encodeURIComponent(nodeId)}` +
    `&embed-host=${encodeURIComponent(embedHost)}` +
    `&client-id=${clientId}`;

  // 监听来自嵌入原型的事件消息
  useEffect(() => {
    const onMessage = (ev: MessageEvent) => {
      if (typeof ev.data === 'object' && ev.origin.includes('embed.figma.com')) {
        console.log('Figma event:', ev.data);
      }
    };
    window.addEventListener('message', onMessage);
    return () => {
      window.removeEventListener('message', onMessage);
    };
  }, []);

  // 示例：向原型发送控制消息（上一屏/重启/下一屏）
  const sendToProto = (msg: any) => {
    iframeRef.current?.contentWindow?.postMessage(msg, '*');
  };

  return (
    <div style={{ padding: 16, fontFamily: 'system-ui, -apple-system, Segoe UI, Roboto' }}>
      <h2>AI Sales Assistant — Figma Make 预览</h2>

      {embedHost === 'localhost' && (
        <div
          style={{
            marginBottom: 12,
            padding: '8px 12px',
            border: '1px solid #e5e5e5',
            borderRadius: 8,
            background: '#fffbe6',
          }}
        >
          <strong>提示：</strong>当前使用本地 <code>embedHost=localhost</code>。
          上线到 Vercel 后，请在 Figma <em>My apps</em> 的 OAuth App 中将你的线上域名加入
          <em>Allowed embed origins</em>，并在 Vercel 环境变量设置
          <code>NEXT_PUBLIC_EMBED_HOST</code> 为该子域名（不带 https），以启用完整双向通信。
        </div>
      )}

      <iframe
        ref={iframeRef}
        src={protoUrl}
        width={1100}
        height={760}
        allow="fullscreen"
        onLoad={() => setReady(true)}
        style={{ border: '1px solid #ddd', borderRadius: 8, background: '#fff' }}
      />

      <div style={{ marginTop: 12, display: 'flex', gap: 8 }}>
        <button disabled={!ready} onClick={() => sendToProto({ type: 'navigate', action: 'prev' })}>
          上一屏
        </button>
        <button disabled={!ready} onClick={() => sendToProto({ type: 'restart' })}>
          重启原型
        </button>
        <button disabled={!ready} onClick={() => sendToProto({ type: 'navigate', action: 'next' })}>
          下一屏
        </button>
      </div>
    </div>
  );
}
