/**
 * HMR WebSocket Proxy Script
 *
 * 開發環境下，當透過 proxy domain (如 dev.beta.cnyes.cool) 存取時，
 * HMR WebSocket 會嘗試連接到 proxy domain，導致連線失敗。
 * 此 script 會攔截 WebSocket 連線，將 HMR 請求導向 localhost。
 *
 * 需配合 next.config.ts 中的 assetPrefix 設定使用。
 */

const ASSET_PREFIX = process.env.NEXT_PUBLIC_ASSET_PREFIX || "";
const DEV_SERVER_URL = "ws://localhost:3000";

const hmrProxyScript = `
  if (typeof window !== 'undefined') {
    const OriginalWebSocket = window.WebSocket;
    window.WebSocket = function(url, protocols) {
      if (url && url.includes('/_next/webpack-hmr')) {
        const queryString = url.includes('?') ? url.substring(url.indexOf('?')) : '';
        const newUrl = '${DEV_SERVER_URL}${ASSET_PREFIX}/_next/webpack-hmr' + queryString;
        console.log('[HMR Proxy] Redirecting WebSocket from', url, 'to', newUrl);
        return new OriginalWebSocket(newUrl, protocols);
      }
      return new OriginalWebSocket(url, protocols);
    };
    window.WebSocket.prototype = OriginalWebSocket.prototype;
    window.WebSocket.CONNECTING = OriginalWebSocket.CONNECTING;
    window.WebSocket.OPEN = OriginalWebSocket.OPEN;
    window.WebSocket.CLOSING = OriginalWebSocket.CLOSING;
    window.WebSocket.CLOSED = OriginalWebSocket.CLOSED;
  }
`;

export default hmrProxyScript;
