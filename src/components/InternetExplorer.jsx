// import React, { useState } from 'react';
// import { Globe, ArrowLeft, ArrowRight, RotateCcw } from 'lucide-react';

// export const InternetExplorer = () => {
//   const [url, setUrl] = useState('https://www.google.com/search?igu=1');
//   const [inputUrl, setInputUrl] = useState(url);
//   const [error, setError] = useState(null);

//   const handleGo = (e) => {
//     e?.preventDefault();
//     let target = inputUrl;
//     if (!target.startsWith('http')) {
//       target = 'https://' + target;
//     }
//     setUrl(target);
//     setError(null);
//   };

//   return (
//     <div className="h-full flex flex-col bg-xp-window">
//       {/* Toolbar */}
//       <div className="flex items-center gap-1 p-1 border-b border-gray-300 bg-[#f1f1f1]">
//         <button className="p-1 hover:bg-gray-200 rounded"><ArrowLeft size={16} /></button>
//         <button className="p-1 hover:bg-gray-200 rounded"><ArrowRight size={16} /></button>
//         <button className="p-1 hover:bg-gray-200 rounded"><RotateCcw size={16} /></button>
//         <div className="flex-1 flex items-center xp-inset px-2 py-0.5 ml-2">
//           <Globe size={14} className="text-blue-600 mr-2" />
//           <form onSubmit={handleGo} className="flex-1">
//             <input 
//               type="text" 
//               value={inputUrl} 
//               onChange={(e) => setInputUrl(e.target.value)}
//               className="w-full text-xs outline-none bg-transparent"
//             />
//           </form>
//         </div>
//         <button onClick={() => handleGo()} className="xp-button ml-1 flex items-center gap-1">
//           Go
//         </button>
//       </div>

//       {/* Content */}
//       <div className="flex-1 bg-white relative">
//         <iframe 
//           src={url} 
//           className="w-full h-full border-none"
//           onError={() => setError('This site refused to connect (CORS/X-Frame-Options)')}
//           title="IE Browser"
//         />
//         {error && (
//           <div className="absolute inset-0 bg-white flex flex-col items-center justify-center p-8 text-center">
//             <Globe size={48} className="text-gray-300 mb-4" />
//             <h2 className="text-xl font-bold mb-2">The page cannot be displayed</h2>
//             <p className="text-sm text-gray-600 max-w-md">
//               The site you are trying to reach might be protected by security policies (CORS or X-Frame-Options) that prevent it from being loaded in an iframe.
//             </p>
//             <button onClick={() => setUrl(`https://www.google.com/search?q=${encodeURIComponent(query)}`)} className="xp-button mt-4">
//               Try another site
//             </button>
//           </div>
//         )}
//       </div>

//       {/* Status Bar */}
//       <div className="h-6 bg-[#f1f1f1] border-t border-gray-300 flex items-center px-2 text-[10px] text-gray-600">
//         <div className="flex-1 truncate">Done</div>
//         <div className="border-l border-gray-300 px-2 flex items-center gap-1">
//           <Globe size={10} /> Internet
//         </div>
//       </div>
//     </div>
//   );
// };
import React, { useState, useRef } from 'react';
import { Globe, ArrowLeft, ArrowRight, RotateCcw, Home, Star, X } from 'lucide-react';

export const InternetExplorer = () => {
  const [url, setUrl] = useState('https://www.google.com/search?igu=1');
  const [inputUrl, setInputUrl] = useState('https://www.google.com/search?igu=1');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showFav, setShowFav] = useState(false);
  const iframeRef = useRef(null);

  const handleGo = (e) => {
    e?.preventDefault();
    let target = inputUrl.trim();
    if (!target) return;
    if (!target.startsWith('http')) target = 'https://' + target;
    setUrl(target);
    setError(null);
    setLoading(true);
  };

  const handleRefresh = () => {
    setLoading(true);
    setError(null);
    if (iframeRef.current) iframeRef.current.src = url;
  };

  const favorites = [
    { name: 'MSN.com',          url: 'https://www.msn.com' },
    { name: 'Google',           url: 'https://www.google.com/search?igu=1' },
    { name: 'Yahoo!',           url: 'https://www.yahoo.com' },
    { name: 'Wikipedia',        url: 'https://www.wikipedia.org' },
    { name: 'Hacker News',      url: 'https://news.ycombinator.com' },
    { name: 'Internet Archive', url: 'https://archive.org' },
  ];

  const navTo = (u) => {
    setInputUrl(u);
    setUrl(u);
    setError(null);
    setLoading(true);
    setShowFav(false);
  };

  return (
    <div style={{
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      fontFamily: "'Tahoma', 'MS Sans Serif', sans-serif",
      fontSize: '11px',
      background: '#fff',
    }}>

      {/* ── Menu Bar ── */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        padding: '1px 4px',
        background: '#ece9d8',
        borderBottom: '1px solid #aca899',
        gap: '1px',
        flexShrink: 0,
      }}>
        {['File', 'Edit', 'View', 'Favorites', 'Tools', 'Help'].map(m => (
          <button key={m} style={{
            padding: '1px 6px',
            background: 'transparent',
            border: 'none',
            cursor: 'default',
            fontSize: '11px',
            fontFamily: "'Tahoma', sans-serif",
            color: '#000',
          }}
            onMouseEnter={e => { e.currentTarget.style.background = '#316ac5'; e.currentTarget.style.color = '#fff'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#000'; }}
          >{m}</button>
        ))}
      </div>

      {/* ── Main Toolbar ── */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        padding: '2px 4px',
        background: 'linear-gradient(180deg, #f5f3ee 0%, #ece9d8 100%)',
        borderBottom: '1px solid #aca899',
        gap: '1px',
        flexShrink: 0,
      }}>
        {/* Back */}
        <div style={{ display: 'flex', alignItems: 'stretch' }}>
          <button
            onClick={() => iframeRef.current?.contentWindow?.history.back()}
            style={toolBtnStyle(false)}
            onMouseEnter={e => applyHover(e, true)}
            onMouseLeave={e => applyHover(e, false)}
          >
            <ArrowLeft size={18} color="#1a3a6e" style={{ filter: 'drop-shadow(0 1px 0 rgba(255,255,255,0.8))' }}/>
            <span style={{ fontSize: '9px', color: '#222', marginTop: '1px' }}>Back</span>
          </button>
          <button style={{ ...toolBtnStyle(false), padding: '2px 3px', minWidth: 'auto', borderLeft: '1px solid rgba(0,0,0,0.1)' }}
            onMouseEnter={e => applyHover(e, true)}
            onMouseLeave={e => applyHover(e, false)}
          >
            <span style={{ fontSize: '7px', color: '#555' }}>▼</span>
          </button>
        </div>

        {/* Forward */}
        <button onClick={() => iframeRef.current?.contentWindow?.history.forward()} style={toolBtnStyle(false)}
          onMouseEnter={e => applyHover(e, true)} onMouseLeave={e => applyHover(e, false)}>
          <ArrowRight size={18} color="#1a3a6e" style={{ filter: 'drop-shadow(0 1px 0 rgba(255,255,255,0.8))' }}/>
          <span style={{ fontSize: '9px', color: '#222', marginTop: '1px' }}>Forward</span>
        </button>

        <div style={{ width: '1px', height: '38px', background: 'linear-gradient(180deg, transparent, #aca899, transparent)', margin: '0 1px' }}/>

        {/* Stop */}
        <button onClick={() => { setLoading(false); iframeRef.current?.contentWindow?.stop(); }}
          style={{ ...toolBtnStyle(!loading), opacity: loading ? 1 : 0.4 }}
          onMouseEnter={e => { if (loading) applyHover(e, true); }}
          onMouseLeave={e => applyHover(e, false)}>
          <X size={18} color={loading ? '#cc2200' : '#999'} style={{ filter: 'drop-shadow(0 1px 0 rgba(255,255,255,0.8))' }}/>
          <span style={{ fontSize: '9px', color: loading ? '#222' : '#999', marginTop: '1px' }}>Stop</span>
        </button>

        {/* Refresh */}
        <button onClick={handleRefresh} style={toolBtnStyle(false)}
          onMouseEnter={e => applyHover(e, true)} onMouseLeave={e => applyHover(e, false)}>
          <RotateCcw size={18} color="#1a6e1a" style={{ filter: 'drop-shadow(0 1px 0 rgba(255,255,255,0.8))' }}/>
          <span style={{ fontSize: '9px', color: '#222', marginTop: '1px' }}>Refresh</span>
        </button>

        {/* Home */}
        <button onClick={() => navTo('https://www.google.com/search?igu=1')} style={toolBtnStyle(false)}
          onMouseEnter={e => applyHover(e, true)} onMouseLeave={e => applyHover(e, false)}>
          <Home size={18} color="#1a3a8e" style={{ filter: 'drop-shadow(0 1px 0 rgba(255,255,255,0.8))' }}/>
          <span style={{ fontSize: '9px', color: '#222', marginTop: '1px' }}>Home</span>
        </button>

        <div style={{ width: '1px', height: '38px', background: 'linear-gradient(180deg, transparent, #aca899, transparent)', margin: '0 1px' }}/>

        {/* Favorites toggle */}
        <button onClick={() => setShowFav(f => !f)}
          style={{ ...toolBtnStyle(false), background: showFav ? 'linear-gradient(180deg,#dce8ff,#c8d8ff)' : 'transparent', border: showFav ? '1px solid #7aa7f0' : '1px solid transparent' }}
          onMouseEnter={e => applyHover(e, true)}
          onMouseLeave={e => { if (!showFav) applyHover(e, false); }}>
          <Star size={18} color={showFav ? '#e8a000' : '#886600'} fill={showFav ? '#ffd700' : 'none'} style={{ filter: 'drop-shadow(0 1px 0 rgba(255,255,255,0.8))' }}/>
          <span style={{ fontSize: '9px', color: '#222', marginTop: '1px' }}>Favorites</span>
        </button>

        {/* IE spinning globe — top right */}
        <div style={{ marginLeft: 'auto', marginRight: '4px' }}>
          <div style={{
            width: '26px', height: '26px',
            background: 'linear-gradient(135deg, #1560c8, #4d9bf0)',
            borderRadius: '50%',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 1px 3px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.3)',
            animation: loading ? 'iespin 1s linear infinite' : 'none',
          }}>
            <Globe size={16} color="#fff"/>
          </div>
          <style>{`@keyframes iespin{to{transform:rotate(360deg)}}`}</style>
        </div>
      </div>

      {/* ── Address Bar ── */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        padding: '2px 4px',
        background: '#ece9d8',
        borderBottom: '2px solid #aca899',
        gap: '4px',
        flexShrink: 0,
      }}>
        <span style={{ fontSize: '11px', color: '#333', fontWeight: 'bold', whiteSpace: 'nowrap' }}>Address</span>

        <div style={{
          display: 'flex', alignItems: 'center', flex: 1,
          background: '#fff',
          border: '1px solid #7f9db9',
          boxShadow: 'inset 1px 1px 3px rgba(0,0,0,0.15)',
          padding: '1px 4px', height: '22px', gap: '4px',
        }}>
          <div style={{
            width: '16px', height: '16px', flexShrink: 0,
            background: 'linear-gradient(135deg,#1560c8,#4d9bf0)',
            borderRadius: '2px', display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Globe size={10} color="#fff"/>
          </div>
          <form onSubmit={handleGo} style={{ flex: 1, display: 'flex' }}>
            <input type="text" value={inputUrl} onChange={e => setInputUrl(e.target.value)}
              style={{ flex: 1, border: 'none', outline: 'none', background: 'transparent', fontFamily: "'Tahoma',sans-serif", fontSize: '12px', color: '#000' }}
            />
          </form>
          <button style={{ border: 'none', background: 'transparent', cursor: 'default', color: '#666', fontSize: '9px', padding: '0 2px' }}>▼</button>
        </div>

        <button onClick={handleGo} style={{
          display: 'flex', alignItems: 'center', gap: '3px',
          padding: '2px 10px',
          background: 'linear-gradient(180deg,#f8f7f4,#e8e5d8)',
          border: '1px solid #aca899',
          boxShadow: '1px 1px 0 rgba(255,255,255,0.8) inset',
          fontFamily: "'Tahoma',sans-serif", fontSize: '11px', cursor: 'pointer', height: '22px',
        }}
          onMouseEnter={e => e.currentTarget.style.background = 'linear-gradient(180deg,#fdf9f0,#f0ebe0)'}
          onMouseLeave={e => e.currentTarget.style.background = 'linear-gradient(180deg,#f8f7f4,#e8e5d8)'}
        >
          <span style={{ color: '#1a3a8e', fontSize: '13px', lineHeight: 1 }}>→</span> Go
        </button>
      </div>

      {/* ── Links bar ── */}
      <div style={{
        display: 'flex', alignItems: 'center',
        padding: '1px 6px',
        background: 'linear-gradient(180deg,#f5f3ee,#ece9d8)',
        borderBottom: '1px solid #aca899',
        gap: '2px', flexShrink: 0, overflow: 'hidden',
      }}>
        <span style={{ fontSize: '10px', color: '#666', marginRight: '4px', whiteSpace: 'nowrap' }}>Links</span>
        <div style={{ width: '1px', height: '14px', background: '#aca899', marginRight: '4px' }}/>
        {['Google', 'Customize Links', 'Free Hotmail', 'Windows Media', 'Windows'].map(link => (
          <button key={link} style={{
            padding: '1px 6px', background: 'transparent', border: '1px solid transparent',
            fontSize: '10px', fontFamily: "'Tahoma',sans-serif", cursor: 'pointer',
            color: '#1a3a8e', whiteSpace: 'nowrap',
          }}
            onMouseEnter={e => { e.currentTarget.style.border = '1px solid #aca899'; e.currentTarget.style.background = 'linear-gradient(180deg,#fdf9f0,#f0ebe0)'; }}
            onMouseLeave={e => { e.currentTarget.style.border = '1px solid transparent'; e.currentTarget.style.background = 'transparent'; }}
          >{link}</button>
        ))}
      </div>

      {/* ── Body ── */}
      <div style={{ flex: 1, display: 'flex', overflow: 'hidden', position: 'relative' }}>

        {/* Favorites Panel */}
        {showFav && (
          <div style={{
            width: '200px', flexShrink: 0,
            background: 'linear-gradient(180deg,#c8dcf8,#dceeff)',
            borderRight: '1px solid #7da2ce',
            display: 'flex', flexDirection: 'column',
          }}>
            <div style={{
              background: 'linear-gradient(180deg,#4d9bf0,#1561c8)',
              color: '#fff', padding: '6px 8px', fontWeight: 'bold', fontSize: '12px',
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            }}>
              <span>⭐ Favorites</span>
              <button onClick={() => setShowFav(false)} style={{
                background: 'rgba(255,255,255,0.2)', border: '1px solid rgba(255,255,255,0.4)',
                color: '#fff', cursor: 'pointer', width: '16px', height: '16px',
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '10px',
              }}>✕</button>
            </div>
            <div style={{ display: 'flex', gap: '4px', padding: '4px 6px', borderBottom: '1px solid #7da2ce' }}>
              <button style={smallBtnStyle}>Add...</button>
              <button style={smallBtnStyle}>Organize...</button>
            </div>
            <div style={{ flex: 1, overflowY: 'auto' }}>
              {favorites.map(fav => (
                <button key={fav.name} onClick={() => navTo(fav.url)} style={{
                  display: 'flex', alignItems: 'center', gap: '6px', width: '100%',
                  padding: '4px 10px', background: 'transparent', border: 'none',
                  textAlign: 'left', fontFamily: "'Tahoma',sans-serif", fontSize: '11px',
                  cursor: 'pointer', color: '#000', borderBottom: '1px solid rgba(0,0,0,0.05)',
                }}
                  onMouseEnter={e => { e.currentTarget.style.background = '#316ac5'; e.currentTarget.style.color = '#fff'; }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#000'; }}
                >
                  <Globe size={12} color="#1e90ff"/> {fav.name}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* iframe area */}
        <div style={{ flex: 1, position: 'relative', overflow: 'hidden' }}>

          {/* Loading bar */}
          {loading && (
            <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '4px', background: '#dde8ff', zIndex: 5, overflow: 'hidden' }}>
              <div style={{ height: '100%', width: '30%', background: 'linear-gradient(90deg,#1561c8,#4d9bf0,#1561c8)', animation: 'iebar 1.2s ease-in-out infinite' }}/>
              <style>{`@keyframes iebar{0%{transform:translateX(-100%)}100%{transform:translateX(450%)}}`}</style>
            </div>
          )}

          <iframe
            ref={iframeRef}
            src={url}
            style={{ width: '100%', height: '100%', border: 'none', display: error ? 'none' : 'block' }}
            title="IE Browser"
            onLoad={() => setLoading(false)}
            onError={() => { setError(true); setLoading(false); }}
          />

          {/* Authentic IE error page */}
          {error && (
            <div style={{ position: 'absolute', inset: 0, background: '#fff', fontFamily: "'Tahoma',sans-serif", overflow: 'auto' }}>
              <div style={{ background: 'linear-gradient(180deg,#4d9bf0,#1561c8)', color: '#fff', padding: '8px 16px', fontSize: '13px', fontWeight: 'bold' }}>
                ⚠️ The page cannot be displayed
              </div>
              <div style={{ padding: '20px 32px' }}>
                <p style={{ fontSize: '13px', marginBottom: '16px', lineHeight: 1.6 }}>
                  The page you are looking for is currently unavailable. The Web site might be experiencing
                  technical difficulties, or you may need to adjust your browser settings.
                </p>
                <hr style={{ border: 'none', borderTop: '1px solid #ddd', margin: '12px 0' }}/>
                <p style={{ fontSize: '11px', fontWeight: 'bold', marginBottom: '8px' }}>Please try the following:</p>
                <ul style={{ fontSize: '11px', paddingLeft: '20px', lineHeight: 2.2, color: '#333' }}>
                  <li>Click the <strong>Refresh</strong> button, or try again later.</li>
                  <li>Check that the address is typed correctly.</li>
                  <li>The site may have blocked iframe loading (X-Frame-Options).</li>
                </ul>
                <div style={{ display: 'flex', gap: '8px', marginTop: '20px', flexWrap: 'wrap' }}>
                  <button onClick={handleRefresh} style={errBtnStyle('primary')}>🔄 Refresh</button>
                  <button onClick={() => navTo('https://www.google.com/search?igu=1')} style={errBtnStyle()}>🏠 Home</button>
                  <button onClick={() => window.open(url, '_blank')} style={errBtnStyle()}>🔗 Open in New Tab</button>
                </div>
                <hr style={{ border: 'none', borderTop: '1px solid #ddd', margin: '20px 0' }}/>
                <p style={{ fontSize: '10px', color: '#888' }}>
                  <strong>Technical Information</strong><br/>
                  HTTP 403 / Connection refused — the remote server blocked this request.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ── Status Bar ── */}
      <div style={{
        height: '22px', background: '#ece9d8', borderTop: '1px solid #aca899',
        display: 'flex', alignItems: 'center', padding: '0 4px',
        fontSize: '10px', color: '#444', flexShrink: 0,
      }}>
        <div style={{ flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', paddingRight: '8px' }}>
          {loading
            ? <span style={{ color: '#0040c0' }}>Opening page {url}...</span>
            : error ? 'Error: The page cannot be displayed'
            : 'Done'}
        </div>
        <div style={{ display: 'flex', alignItems: 'stretch', height: '100%' }}>
          <div style={{ padding: '0 10px', display: 'flex', alignItems: 'center', gap: '4px', borderLeft: '1px solid #aca899', borderRight: '1px solid #aca899' }}>
            <Globe size={10} color="#1e90ff"/> Internet
          </div>
          <div style={{ padding: '0 8px', display: 'flex', alignItems: 'center', gap: '3px', borderRight: '1px solid #aca899', fontSize: '10px', color: '#666' }}>
            🔒 Protected Mode: Off
          </div>
          <div style={{ padding: '0 8px', display: 'flex', alignItems: 'center', fontSize: '10px', color: '#666' }}>
            100%
          </div>
        </div>
      </div>

    </div>
  );
};

// ── Shared helper styles ──────────────────────────────────────────────────────
const toolBtnStyle = (disabled) => ({
  display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
  gap: '1px', padding: '3px 7px', minWidth: '44px', height: '46px',
  background: 'transparent', border: '1px solid transparent',
  cursor: disabled ? 'default' : 'pointer', borderRadius: '2px', outline: 'none',
});

const applyHover = (e, on) => {
  e.currentTarget.style.background = on ? 'linear-gradient(180deg,#fdf9f0,#f0ebe0)' : 'transparent';
  e.currentTarget.style.border = on ? '1px solid #aca899' : '1px solid transparent';
};

const smallBtnStyle = {
  padding: '2px 8px',
  background: 'linear-gradient(180deg,#f8f7f4,#e8e5d8)',
  border: '1px solid #aca899',
  fontSize: '10px',
  fontFamily: "'Tahoma',sans-serif",
  cursor: 'pointer',
};

const errBtnStyle = (variant) => ({
  padding: '4px 14px',
  background: variant === 'primary' ? 'linear-gradient(180deg,#4d9bf0,#1561c8)' : 'linear-gradient(180deg,#f8f7f4,#e8e5d8)',
  border: variant === 'primary' ? '1px solid #0040a0' : '1px solid #aca899',
  color: variant === 'primary' ? '#fff' : '#000',
  fontFamily: "'Tahoma',sans-serif", fontSize: '11px', cursor: 'pointer',
  boxShadow: '1px 1px 0 rgba(255,255,255,0.8) inset',
});
// import React, { useState, useRef, useEffect } from "react";
// import {
//   Globe,
//   ArrowLeft,
//   ArrowRight,
//   RotateCcw,
//   Star,
//   Home,
//   X,
//   AlertTriangle,
// } from "lucide-react";

// const XP = {
//   menuBar:       "#ece9d8",
//   menuBarBorder: "#aca899",
//   buttonFace:    "linear-gradient(180deg, #f8f7f4 0%, #e8e5d8 100%)",
//   buttonBorder:  "#aca899",
//   buttonHover:   "linear-gradient(180deg, #fdf9f0 0%, #f0ebe0 100%)",
//   buttonActive:  "linear-gradient(180deg, #e0dbd0 0%, #ece8de 100%)",
//   insetBorder:   "#7f9db9",
//   toolbarBg:     "#f5f3ee",
//   sidebarBg:     "linear-gradient(180deg, #b8d4f8 0%, #d0e4fb 100%)",
//   statusBarBg:   "#ece9d8",
// };

// const HOME_HTML = `<!DOCTYPE html>
// <html>
// <head>
// <meta charset="UTF-8"/>
// <style>
// *{margin:0;padding:0;box-sizing:border-box;}
// body{font-family:'Tahoma',sans-serif;background:linear-gradient(180deg,#fff,#e8f0ff);min-height:100vh;}
// .banner{background:linear-gradient(180deg,#4d9bf0,#1561c8);padding:10px 16px;color:#fff;}
// .logo{font-size:22px;font-weight:bold;letter-spacing:-1px;}
// .logo span{color:#ffdd44;}
// .tag{font-size:10px;opacity:.8;margin-top:2px;}
// .body{padding:16px;max-width:720px;margin:0 auto;}
// .sbox{background:#fff;border:1px solid #c0c0c0;padding:14px;margin-bottom:14px;box-shadow:0 1px 4px rgba(0,0,0,.1);}
// .sbox h3{font-size:12px;color:#003399;margin-bottom:8px;font-weight:bold;}
// .row{display:flex;gap:6px;}
// input{flex:1;padding:3px 6px;border:1px solid #7f9db9;box-shadow:inset 1px 1px 2px rgba(0,0,0,.12);font-family:'Tahoma',sans-serif;font-size:12px;outline:none;}
// .btn{padding:3px 12px;background:linear-gradient(180deg,#f8f7f4,#e8e5d8);border:1px solid #aca899;font-family:'Tahoma',sans-serif;font-size:11px;cursor:pointer;}
// .btn:hover{background:linear-gradient(180deg,#fdf9f0,#f0ebe0);}
// .ebtn{padding:2px 8px;font-size:10px;background:linear-gradient(180deg,#eef4ff,#dce8ff);border:1px solid #7aa7f0;color:#003399;cursor:pointer;font-family:'Tahoma',sans-serif;}
// .ebtn:hover{background:linear-gradient(180deg,#dce8ff,#c8d8ff);}
// .engs{margin-top:6px;display:flex;gap:4px;flex-wrap:wrap;align-items:center;}
// .engs span{font-size:10px;color:#666;}
// .cols{display:grid;grid-template-columns:1fr 1fr;gap:12px;}
// .card{background:#fff;border:1px solid #c0c0c0;box-shadow:0 1px 3px rgba(0,0,0,.1);}
// .ch{background:linear-gradient(180deg,#4d9bf0,#1561c8);color:#fff;font-size:11px;font-weight:bold;padding:3px 8px;}
// .cb{padding:6px;}
// a.lnk{display:block;color:#1560c8;font-size:11px;padding:3px 4px;text-decoration:none;border-bottom:1px solid #f0f0f0;cursor:pointer;}
// a.lnk:hover{background:#e8f0ff;text-decoration:underline;}
// a.lnk:last-child{border-bottom:none;}
// .tip{background:#ffffc0;border:1px solid #e0e060;padding:8px;font-size:10px;color:#444;line-height:1.6;margin-top:12px;}
// .tip b{color:#003399;}
// footer{margin-top:14px;font-size:10px;color:#999;text-align:center;border-top:1px solid #ddd;padding-top:8px;}
// </style>
// </head>
// <body>
// <div class="banner">
//   <div class="logo">Internet <span>Explorer</span></div>
//   <div class="tag">Windows XP — Microsoft Internet Explorer 6.0</div>
// </div>
// <div class="body">
//   <div class="sbox">
//     <h3>🔍 Search the Web</h3>
//     <div class="row">
//       <input id="q" placeholder="Type a URL or search query..." onkeydown="if(event.key==='Enter')go()"/>
//       <button class="btn" onclick="go()">Go</button>
//     </div>
//     <div class="engs">
//       <span>Search with:</span>
//       <button class="ebtn" onclick="se('https://duckduckgo.com/?q=')">DuckDuckGo</button>
//       <button class="ebtn" onclick="se('https://www.google.com/search?q=')">Google</button>
//       <button class="ebtn" onclick="se('https://www.bing.com/search?q=')">Bing</button>
//       <button class="ebtn" onclick="se('https://en.wikipedia.org/wiki/Special:Search?search=')">Wikipedia</button>
//     </div>
//   </div>
//   <div class="cols">
//     <div class="card">
//       <div class="ch">⭐ Favorites</div>
//       <div class="cb">
//         <a class="lnk" onclick="nav('https://www.reddit.com')">🔴 Reddit</a>
//         <a class="lnk" onclick="nav('https://www.google.com')">🔍 Google</a>
//         <a class="lnk" onclick="nav('https://www.wikipedia.org')">📖 Wikipedia</a>
//         <a class="lnk" onclick="nav('https://news.ycombinator.com')">🗞️ Hacker News</a>
//         <a class="lnk" onclick="nav('https://github.com')">🐙 GitHub</a>
//         <a class="lnk" onclick="nav('https://www.youtube.com')">▶️ YouTube</a>
//       </div>
//     </div>
//     <div class="card">
//       <div class="ch">🌐 Useful Sites</div>
//       <div class="cb">
//         <a class="lnk" onclick="nav('https://www.twitter.com')">🐦 Twitter/X</a>
//         <a class="lnk" onclick="nav('https://translate.google.com')">🌍 Translate</a>
//         <a class="lnk" onclick="nav('https://www.wolframalpha.com')">🧮 Wolfram Alpha</a>
//         <a class="lnk" onclick="nav('https://stackoverflow.com')">💻 Stack Overflow</a>
//         <a class="lnk" onclick="nav('https://www.imdb.com')">🎬 IMDb</a>
//         <a class="lnk" onclick="nav('https://archive.org')">📦 Internet Archive</a>
//       </div>
//     </div>
//   </div>
//   <div class="tip">
//     <b>💡 Proxy Active:</b> Yeh browser server-side proxy use karta hai — Reddit, Google, YouTube sab load honge!
//   </div>
//   <footer>Windows XP Web Edition &nbsp;|&nbsp; © 2026 Microsoft Corporation</footer>
// </div>
// <script>
// function go(){
//   var q=document.getElementById('q').value.trim();
//   if(!q)return;
//   var url=q;
//   if(!/^https?:\/\//i.test(q)){
//     if(/^[\w-]+\.(com|org|net|io|dev|co|in|uk|edu|gov|me)/i.test(q))url='https://'+q;
//     else url='https://duckduckgo.com/?q='+encodeURIComponent(q);
//   }
//   window.parent.postMessage({type:'IE_NAVIGATE',url:url},'*');
// }
// function se(base){
//   var q=document.getElementById('q').value.trim();
//   var url=q?base+encodeURIComponent(q):base.split('?')[0];
//   window.parent.postMessage({type:'IE_NAVIGATE',url:url},'*');
// }
// function nav(url){window.parent.postMessage({type:'IE_NAVIGATE',url:url},'*');}
// </script>
// </body>
// </html>`;

// const FAVORITES = [
//   { name: "Reddit",           url: "https://www.reddit.com" },
//   { name: "Google",           url: "https://www.google.com" },
//   { name: "YouTube",          url: "https://www.youtube.com" },
//   { name: "Wikipedia",        url: "https://www.wikipedia.org" },
//   { name: "GitHub",           url: "https://github.com" },
//   { name: "Hacker News",      url: "https://news.ycombinator.com" },
//   { name: "Twitter/X",        url: "https://www.twitter.com" },
//   { name: "DuckDuckGo",       url: "https://duckduckgo.com" },
//   { name: "Internet Archive", url: "https://archive.org" },
//   { name: "Stack Overflow",   url: "https://stackoverflow.com" },
//   { name: "IMDb",             url: "https://www.imdb.com" },
// ];

// export const InternetExplorer = () => {
//   const [history, setHistory]       = useState([{ type: "home", url: null }]);
//   const [histIdx, setHistIdx]       = useState(0);
//   const [inputUrl, setInputUrl]     = useState("");
//   const [loading, setLoading]       = useState(false);
//   const [status, setStatus]         = useState("Done");
//   const [showFav, setShowFav]       = useState(false);
//   const [proxyError, setProxyError] = useState(null);
//   const [iframeKey, setIframeKey]   = useState(0);
//   const loadTimer                   = useRef(null);

//   const current = history[histIdx];

//   // ── postMessage: homepage ya proxied page ke links ────────────────────────
//   useEffect(() => {
//     const handler = (e) => {
//       if (!e.data?.type) return;
//       if (e.data.type === "IE_NAVIGATE") navigateTo(e.data.url);
//       if (e.data.type === "IE_HOME")     goHome();
//     };
//     window.addEventListener("message", handler);
//     return () => window.removeEventListener("message", handler);
//   }, [histIdx, history]);

//   useEffect(() => () => clearTimeout(loadTimer.current), []);

//   // ── URL ko proper https:// format mein resolve karo ──────────────────────
//   const resolveUrl = (raw) => {
//     const t = raw.trim();
//     if (!t) return null;
//     if (/^https?:\/\//i.test(t)) return t;
//     if (/^[\w-]+\.(com|org|net|io|dev|co|in|uk|edu|gov|me)/i.test(t)) return `https://${t}`;
//     return `https://duckduckgo.com/?q=${encodeURIComponent(t)}`;
//   };

//   // ── PROXY URL — yahi sabse important hai ─────────────────────────────────
//   // Vite proxy: /api/* → http://localhost:3001/api/*
//   // Backend:    GET /api/proxy?url=... → site fetch karke return karta hai
//   const toProxyUrl = (url) => `/api/proxy?url=${encodeURIComponent(url)}`;

//   const pushHistory = (entry) => {
//     const newHist = [...history.slice(0, histIdx + 1), entry];
//     setHistory(newHist);
//     setHistIdx(newHist.length - 1);
//   };

//   const navigateTo = (raw) => {
//     const url = resolveUrl(raw);
//     if (!url) return;
//     setInputUrl(raw);
//     setProxyError(null);
//     setLoading(true);
//     setStatus(`Connecting to ${url}…`);
//     pushHistory({ type: "url", url });
//     setIframeKey((k) => k + 1);

//     clearTimeout(loadTimer.current);
//     loadTimer.current = setTimeout(() => {
//       setProxyError(url);
//       setLoading(false);
//       setStatus("Error: Request timed out");
//     }, 20000);
//   };

//   const goHome = () => {
//     clearTimeout(loadTimer.current);
//     setInputUrl("");
//     setProxyError(null);
//     setLoading(false);
//     setStatus("Done");
//     pushHistory({ type: "home", url: null });
//     setIframeKey((k) => k + 1);
//   };

//   const goBack = () => {
//     if (histIdx > 0) {
//       const prev = history[histIdx - 1];
//       setHistIdx(histIdx - 1);
//       setInputUrl(prev.url || "");
//       setProxyError(null);
//       setLoading(prev.type !== "home");
//       setIframeKey((k) => k + 1);
//     }
//   };

//   const goForward = () => {
//     if (histIdx < history.length - 1) {
//       const next = history[histIdx + 1];
//       setHistIdx(histIdx + 1);
//       setInputUrl(next.url || "");
//       setProxyError(null);
//       setLoading(next.type !== "home");
//       setIframeKey((k) => k + 1);
//     }
//   };

//   const handleGo = (e) => {
//     e?.preventDefault();
//     if (inputUrl.trim()) navigateTo(inputUrl);
//   };

//   const handleLoad = () => {
//     clearTimeout(loadTimer.current);
//     setLoading(false);
//     setStatus("Done");
//   };

//   const handleError = () => {
//     clearTimeout(loadTimer.current);
//     setLoading(false);
//     setProxyError(current.url);
//     setStatus("Error: Page cannot be displayed");
//   };

//   const canBack = histIdx > 0;
//   const canFwd  = histIdx < history.length - 1;

//   const navBtnStyle = (disabled) => ({
//     display: "flex", flexDirection: "column", alignItems: "center",
//     gap: "1px", padding: "2px 6px", minWidth: "38px",
//     background: "transparent", border: "1px solid transparent",
//     cursor: disabled ? "default" : "pointer",
//     color: disabled ? "#aaa" : "#222",
//     fontFamily: "'Tahoma', sans-serif", fontSize: "9px",
//     borderRadius: "2px", outline: "none",
//   });

//   return (
//     <div style={{ height: "100%", display: "flex", flexDirection: "column", background: "#fff", fontFamily: "'Tahoma', sans-serif", fontSize: "11px" }}>

//       {/* Menu Bar */}
//       <div style={{ display: "flex", gap: "1px", padding: "1px 4px", background: XP.menuBar, borderBottom: `1px solid ${XP.menuBarBorder}`, flexShrink: 0 }}>
//         {["File","Edit","View","Favorites","Tools","Help"].map((m) => (
//           <button key={m} style={{ padding: "1px 6px", background: "transparent", border: "none", cursor: "default", fontFamily: "'Tahoma', sans-serif", fontSize: "11px" }}
//             onMouseEnter={(e) => { e.currentTarget.style.background = "#316ac5"; e.currentTarget.style.color = "#fff"; }}
//             onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "#000"; }}
//           >{m}</button>
//         ))}
//       </div>

//       {/* Toolbar */}
//       <div style={{ display: "flex", alignItems: "center", gap: "1px", padding: "2px 4px", background: XP.toolbarBg, borderBottom: `1px solid ${XP.menuBarBorder}`, flexShrink: 0 }}>
//         {[
//           { icon: <ArrowLeft size={14}/>,  label: "Back",    fn: goBack,                      dis: !canBack },
//           { icon: <ArrowRight size={14}/>, label: "Forward", fn: goForward,                   dis: !canFwd  },
//           { icon: <RotateCcw size={14}/>,  label: "Refresh", fn: ()=>setIframeKey(k=>k+1),   dis: false    },
//           { icon: <Home size={14}/>,       label: "Home",    fn: goHome,                      dis: false    },
//         ].map((b) => (
//           <button key={b.label} onClick={b.fn} disabled={b.dis} style={navBtnStyle(b.dis)}
//             onMouseEnter={(e) => { if (!b.dis) { e.currentTarget.style.background = XP.buttonHover; e.currentTarget.style.border = `1px solid ${XP.buttonBorder}`; }}}
//             onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.border = "1px solid transparent"; }}
//           >{b.icon}{b.label}</button>
//         ))}
//         <div style={{ width: "1px", height: "30px", background: XP.menuBarBorder, margin: "0 2px" }} />
//         <button onClick={() => setShowFav(f => !f)}
//           style={{ ...navBtnStyle(false), background: showFav ? XP.buttonActive : "transparent", border: showFav ? `1px solid ${XP.buttonBorder}` : "1px solid transparent" }}
//           onMouseEnter={(e) => { e.currentTarget.style.background = XP.buttonHover; e.currentTarget.style.border = `1px solid ${XP.buttonBorder}`; }}
//           onMouseLeave={(e) => { e.currentTarget.style.background = showFav ? XP.buttonActive : "transparent"; e.currentTarget.style.border = showFav ? `1px solid ${XP.buttonBorder}` : "1px solid transparent"; }}
//         >
//           <Star size={14} color={showFav ? "#f5c842" : "#777"}/> Favorites
//         </button>
//         {loading && (
//           <div style={{ marginLeft: "auto", marginRight: "6px", display: "flex", alignItems: "center", gap: "6px" }}>
//             <div style={{ width: "14px", height: "14px", border: "2px solid #c0d8f0", borderTop: "2px solid #1561c8", borderRadius: "50%", animation: "iespin .7s linear infinite" }}/>
//             <style>{`@keyframes iespin{to{transform:rotate(360deg)}}`}</style>
//             <span style={{ fontSize: "10px", color: "#1561c8" }}>Loading…</span>
//           </div>
//         )}
//       </div>

//       {/* Address Bar */}
//       <div style={{ display: "flex", alignItems: "center", gap: "4px", padding: "2px 4px", background: XP.menuBar, borderBottom: `1px solid ${XP.menuBarBorder}`, flexShrink: 0 }}>
//         <span style={{ color: "#444", whiteSpace: "nowrap" }}>Address</span>
//         <div style={{ display: "flex", alignItems: "center", flex: 1, background: "#fff", border: `1px solid ${XP.insetBorder}`, boxShadow: "inset 1px 1px 2px rgba(0,0,0,.12)", height: "21px", padding: "0 4px", gap: "4px", overflow: "hidden" }}>
//           <Globe size={12} color="#1e90ff" style={{ flexShrink: 0 }}/>
//           <form onSubmit={handleGo} style={{ flex: 1, display: "flex" }}>
//             <input type="text" value={inputUrl} onChange={(e) => setInputUrl(e.target.value)}
//               placeholder="Type address or search…"
//               style={{ flex: 1, border: "none", outline: "none", background: "transparent", fontFamily: "'Tahoma', sans-serif", fontSize: "11px", color: "#000" }}
//             />
//           </form>
//           {inputUrl && (
//             <button onClick={() => setInputUrl("")} style={{ border: "none", background: "transparent", cursor: "pointer", color: "#888", padding: 0, lineHeight: 1, flexShrink: 0 }}>
//               <X size={10}/>
//             </button>
//           )}
//         </div>
//         <button onClick={handleGo}
//           style={{ padding: "2px 10px", background: XP.buttonFace, border: `1px solid ${XP.buttonBorder}`, boxShadow: "1px 1px 0 rgba(255,255,255,.8) inset", fontFamily: "'Tahoma', sans-serif", fontSize: "11px", cursor: "pointer" }}
//           onMouseEnter={(e) => e.currentTarget.style.background = XP.buttonHover}
//           onMouseLeave={(e) => e.currentTarget.style.background = XP.buttonFace}
//         >Go</button>
//       </div>

//       {/* Body */}
//       <div style={{ flex: 1, display: "flex", overflow: "hidden", position: "relative" }}>

//         {/* Loading bar */}
//         {loading && (
//           <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "3px", background: "#dde8ff", zIndex: 20, overflow: "hidden" }}>
//             <div style={{ height: "100%", width: "35%", background: "linear-gradient(90deg,#4d9bf0,#1561c8,#4d9bf0)", animation: "iebar 1.4s ease-in-out infinite" }}/>
//             <style>{`@keyframes iebar{0%{transform:translateX(-100%)}100%{transform:translateX(400%)}}`}</style>
//           </div>
//         )}

//         {/* Favorites Panel */}
//         {showFav && (
//           <div style={{ width: "180px", flexShrink: 0, background: XP.sidebarBg, borderRight: "1px solid #7da2ce", display: "flex", flexDirection: "column" }}>
//             <div style={{ background: "linear-gradient(180deg,#4d9bf0,#1561c8)", color: "#fff", padding: "4px 8px", fontSize: "11px", fontWeight: "bold", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
//               <span>⭐ Favorites</span>
//               <button onClick={() => setShowFav(false)} style={{ background: "transparent", border: "none", color: "#fff", cursor: "pointer", fontSize: "14px", lineHeight: 1 }}>×</button>
//             </div>
//             <div style={{ overflowY: "auto", flex: 1 }}>
//               {FAVORITES.map((fav) => (
//                 <button key={fav.name} onClick={() => navigateTo(fav.url)}
//                   style={{ display: "flex", alignItems: "center", gap: "6px", width: "100%", padding: "4px 8px", background: "transparent", border: "none", borderBottom: "1px solid rgba(255,255,255,.4)", textAlign: "left", fontFamily: "'Tahoma', sans-serif", fontSize: "11px", cursor: "pointer", color: "#003399" }}
//                   onMouseEnter={(e) => e.currentTarget.style.background = "rgba(49,106,197,.25)"}
//                   onMouseLeave={(e) => e.currentTarget.style.background = "transparent"}
//                 >
//                   <Globe size={11} color="#1e90ff"/> {fav.name}
//                 </button>
//               ))}
//             </div>
//           </div>
//         )}

//         {/* Iframe area */}
//         <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden", position: "relative" }}>

//           {/* Error overlay */}
//           {proxyError && (
//             <div style={{ position: "absolute", inset: 0, background: "#fff", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "32px", textAlign: "center", zIndex: 10 }}>
//               <AlertTriangle size={48} color="#cc0000" style={{ marginBottom: "12px" }}/>
//               <h2 style={{ fontSize: "18px", color: "#cc0000", marginBottom: "8px" }}>The page cannot be displayed</h2>
//               <p style={{ fontSize: "11px", color: "#555", marginBottom: "8px", lineHeight: 1.7 }}>
//                 Proxy request fail hua. Backend server running hai?
//               </p>
//               <div style={{ background: "#f8f8f8", border: "1px solid #ccc", padding: "4px 10px", fontSize: "10px", color: "#666", fontFamily: "monospace", marginBottom: "16px", maxWidth: "360px", wordBreak: "break-all" }}>
//                 {proxyError}
//               </div>
//               <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", justifyContent: "center" }}>
//                 <button onClick={() => window.open(current.url, "_blank")}
//                   style={{ padding: "4px 14px", background: "linear-gradient(180deg,#4d9bf0,#1561c8)", border: "1px solid #0040a0", color: "#fff", fontFamily: "'Tahoma', sans-serif", fontSize: "11px", cursor: "pointer" }}>
//                   🔗 Open in New Tab
//                 </button>
//                 <button onClick={goHome}
//                   style={{ padding: "4px 14px", background: XP.buttonFace, border: `1px solid ${XP.buttonBorder}`, fontFamily: "'Tahoma', sans-serif", fontSize: "11px", cursor: "pointer" }}>
//                   🏠 Home
//                 </button>
//                 <button onClick={() => { setProxyError(null); navigateTo(`https://duckduckgo.com/?q=${encodeURIComponent(proxyError)}`); }}
//                   style={{ padding: "4px 14px", background: XP.buttonFace, border: `1px solid ${XP.buttonBorder}`, fontFamily: "'Tahoma', sans-serif", fontSize: "11px", cursor: "pointer" }}>
//                   🔍 Search Instead
//                 </button>
//               </div>
//             </div>
//           )}

//           {/* HOME — srcDoc, proxy ki zaroorat nahi */}
//           {current.type === "home" && (
//             <iframe
//               key={`home-${iframeKey}`}
//               srcDoc={HOME_HTML}
//               style={{ flex: 1, border: "none", width: "100%", height: "100%" }}
//               title="Home"
//               onLoad={handleLoad}
//             />
//           )}

//           {/* PROXIED PAGE — /api/proxy?url=TARGET_URL */}
//           {current.type === "url" && !proxyError && (
//             <iframe
//               key={`proxy-${iframeKey}`}
//               src={toProxyUrl(current.url)}
//               style={{ flex: 1, border: "none", width: "100%", height: "100%" }}
//               title="Browser"
//               onLoad={handleLoad}
//               onError={handleError}
//               sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-top-navigation-by-user-activation"
//             />
//           )}
//         </div>
//       </div>

//       {/* Status Bar */}
//       <div style={{ height: "22px", background: XP.statusBarBg, borderTop: `1px solid ${XP.menuBarBorder}`, display: "flex", alignItems: "center", padding: "0 4px", fontSize: "10px", color: "#444", flexShrink: 0 }}>
//         <div style={{ flex: 1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", paddingRight: "8px" }}>
//           <span style={{ color: loading ? "#0040c0" : proxyError ? "#cc0000" : "#444" }}>{status}</span>
//         </div>
//         <div style={{ borderLeft: `1px solid ${XP.menuBarBorder}`, padding: "0 8px", display: "flex", alignItems: "center", gap: "4px", whiteSpace: "nowrap" }}>
//           <Globe size={10} color="#1e90ff"/> Internet
//         </div>
//       </div>
//     </div>
//   );
// };