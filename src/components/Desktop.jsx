// import React, { useState, useEffect, memo, useRef } from "react";
// import { Window } from "./Window.jsx";
// import { Taskbar } from "./Taskbar.jsx";
// import { StartMenu } from "./StartMenu.jsx";
// import {
//   FileText,
//   Folder,
//   HelpCircle,
//   Settings,
//   Plus,
//   Trash2,
//   Globe,
//   Grid3X3,
//   Monitor,
//   User as UserIcon,
//   Shield,
//   Volume2,
//   MousePointer,
//   Keyboard,
//   Clock,
//   Search,
//   RefreshCw,
//   Network,
//   PlayCircle,
//   FileCode,
//   Image as ImageIcon,
//   Music,
//   Video,
//   FileDigit,
//   Archive,
// } from "lucide-react";
// import { getClippyResponse } from "../services/geminiService.js";
// import { Minesweeper } from "./Minesweeper.jsx";
// import { InternetExplorer } from "./InternetExplorer.jsx";

// export const Desktop = ({ user, onLogout, onUpdateUser }) => {
//   const [windows, setWindows] = useState([]);
//   const [files, setFiles] = useState([]);
//   const [isStartOpen, setIsStartOpen] = useState(false);
//   const [nextZIndex, setNextZIndex] = useState(100);
//   const [clippyChat, setClippyChat] = useState([]);
//   const [clippyInput, setClippyInput] = useState("");
//   const [isClippyLoading, setIsClippyLoading] = useState(false);
//   const [contextMenu, setContextMenu] = useState(null);

//   useEffect(() => {
//     fetchFiles();
//   }, []);

//   const handleContextMenu = (e) => {
//     e.preventDefault();
//     setContextMenu({ x: e.clientX, y: e.clientY });
//   };

//   const handleWallpaperChange = async (e) => {
//     const file = e.target.files?.[0];
//     if (!file) return;

//     const reader = new FileReader();
//     reader.onload = async (event) => {
//       const base64 = event.target?.result;
//       const res = await fetch("/api/auth/wallpaper", {
//         method: "PUT",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ wallpaper: base64 }),
//       });
//       if (res.ok) {
//         onUpdateUser({ ...user, wallpaper: base64 });
//       }
//     };
//     reader.readAsDataURL(file);
//   };

//   const fetchFiles = async () => {
//     const res = await fetch("/api/files");
//     if (res.ok) setFiles(await res.json());
//   };

//   const openWindow = (type, fileId) => {
//     const id = Math.random().toString(36).substr(2, 9);
//     const titleMap = {
//       notepad: "Notepad",
//       explorer: "My Documents",
//       clippy: "Clippy AI",
//       settings: "Settings",
//       ie: "Internet Explorer",
//       minesweeper: "Minesweeper",
//       display: "Display Properties",
//       "control-panel": "Control Panel",
//     };

//     const newWindow = {
//       id,
//       title: fileId
//         ? files.find((f) => f.id === fileId)?.name || titleMap[type]
//         : titleMap[type],
//       type,
//       isOpen: true,
//       isMinimized: false,
//       isMaximized: false,
//       zIndex: nextZIndex,
//       fileId,
//     };

//     setWindows([...windows, newWindow]);
//     setNextZIndex(nextZIndex + 1);

//     // Context-aware Clippy
//     if (type === "notepad") {
//       setClippyChat((prev) => [
//         ...prev,
//         {
//           role: "clippy",
//           text: "It looks like you're writing! Need some tips for your document?",
//         },
//       ]);
//     } else if (type === "explorer") {
//       setClippyChat((prev) => [
//         ...prev,
//         {
//           role: "clippy",
//           text: "Organizing files? I can help you find where you put things!",
//         },
//       ]);
//     }
//   };

//   const closeWindow = (id) => {
//     setWindows(windows.filter((w) => w.id !== id));
//   };

//   const toggleMinimize = (id) => {
//     setWindows(
//       windows.map((w) =>
//         w.id === id ? { ...w, isMinimized: !w.isMinimized } : w,
//       ),
//     );
//   };

//   const focusWindow = (id) => {
//     setWindows((prevWindows) => {
//       const activeWindow = prevWindows.find((w) => w.id === id);
//       if (!activeWindow) return prevWindows;

//       const otherWindows = prevWindows
//         .filter((w) => w.id !== id)
//         .sort((a, b) => a.zIndex - b.zIndex);

//       const updatedWindows = otherWindows.map((w, index) => ({
//         ...w,
//         zIndex: index + 10,
//       }));

//       return [
//         ...updatedWindows,
//         {
//           ...activeWindow,
//           zIndex: updatedWindows.length + 11,
//           isMinimized: false,
//         },
//       ];
//     });
//   };

//   const handleCreateFile = async (name, type, parentId = null) => {
//     const res = await fetch("/api/files", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ name, content: "", type, parent_id: parentId }),
//     });
//     if (res.ok) fetchFiles();
//   };

//   const handleSaveFile = async (id, content) => {
//     const file = files.find((f) => f.id === id);
//     if (!file) return;
//     await fetch(`/api/files/${id}`, {
//       method: "PUT",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ name: file.name, content }),
//     });
//     fetchFiles();
//   };

//   const handleRenameFile = async (id, name) => {
//     const res = await fetch(`/api/files/${id}`, {
//       method: "PUT",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ name }),
//     });
//     if (res.ok) {
//       fetchFiles();
//     }
//   };

//   const handleCopyFile = async (id) => {
//     await fetch(`/api/files/${id}/copy`, { method: "POST" });
//     fetchFiles();
//   };

//   const handleDeleteFile = async (id) => {
//     await fetch(`/api/files/${id}`, { method: "DELETE" });
//     fetchFiles();
//   };

//   const handleClippySubmit = async (e) => {
//     e.preventDefault();
//     if (!clippyInput.trim() || isClippyLoading) return;

//     const userMsg = clippyInput;
//     setClippyInput("");
//     setClippyChat((prev) => [...prev, { role: "user", text: userMsg }]);
//     setIsClippyLoading(true);

//     const response = await getClippyResponse(userMsg);
//     setClippyChat((prev) => [
//       ...prev,
//       { role: "clippy", text: response || "" },
//     ]);
//     setIsClippyLoading(false);
//   };

//   return (
//     <div
//       className="fixed inset-0 bg-[#008080] overflow-hidden flex flex-col font-sans"
//       onContextMenu={handleContextMenu}
//       onClick={() => setContextMenu(null)}
//       style={{
//         backgroundImage: `url("${user.wallpaper || "https://th.bing.com/th/id/OIP.oieqbS5sMpXqb9yKlD67kwHaEK?w=209&h=150&c=6&o=7&dpr=1.3&pid=1.7&rm=3"}")`,
//         backgroundSize: 'cover',
//         backgroundPosition: 'center'
//       }}
//     >
//       {/* Context Menu */}
//       {contextMenu && (
//         <div
//           className="absolute bg-[#ece9d8] border border-gray-400 shadow-md z-[10001] py-1 min-w-[150px]"
//           style={{ top: contextMenu.y, left: contextMenu.x }}
//         >
//           <button className="w-full text-left px-4 py-1 hover:bg-[#316ac5] hover:text-white text-xs">
//             Arrange Icons By
//           </button>
//           <button className="w-full text-left px-4 py-1 hover:bg-[#316ac5] hover:text-white text-xs">
//             Refresh
//           </button>
//           <div className="h-[1px] bg-gray-300 my-1 mx-1" />
//           <button className="w-full text-left px-4 py-1 hover:bg-[#316ac5] hover:text-white text-xs">
//             Paste
//           </button>
//           <button className="w-full text-left px-4 py-1 hover:bg-[#316ac5] hover:text-white text-xs">
//             Paste Shortcut
//           </button>
//           <div className="h-[1px] bg-gray-300 my-1 mx-1" />
//           <button className="w-full text-left px-4 py-1 hover:bg-[#316ac5] hover:text-white text-xs">
//             New
//           </button>
//           <div className="h-[1px] bg-gray-300 my-1 mx-1" />
//           <button
//             onClick={() => openWindow("display")}
//             className="w-full text-left px-4 py-1 hover:bg-[#316ac5] hover:text-white text-xs"
//           >
//             Properties
//           </button>
//         </div>
//       )}
//       {/* Desktop Icons */}
//       <div className="flex-1 p-2 sm:p-4 grid grid-cols-[repeat(auto-fill,70px)] sm:grid-cols-[repeat(auto-fill,80px)] grid-rows-[repeat(auto-fill,70px)] sm:grid-rows-[repeat(auto-fill,80px)] gap-2 sm:gap-4 content-start justify-items-start">
//         <DesktopIcon
//           icon={<Monitor className="text-blue-400" size={40} />}
//           label="My Computer"
//           onDoubleClick={() => openWindow("explorer")}
//         />
//         <DesktopIcon
//           icon={<Folder className="text-yellow-400" size={40} />}
//           label="My Documents"
//           onDoubleClick={() => openWindow("explorer")}
//         />
//         <DesktopIcon
//           icon={<Network className="text-green-500" size={40} />}
//           label="My Network Places"
//           onDoubleClick={() => {}}
//         />
//         <DesktopIcon
//           icon={<Trash2 className="text-gray-400" size={40} />}
//           label="Recycle Bin"
//           onDoubleClick={() => {}}
//         />
//         <DesktopIcon
//           icon={<Globe className="text-blue-500" size={40} />}
//           label="Internet Explorer"
//           onDoubleClick={() => openWindow("ie")}
//         />
//         <DesktopIcon
//           icon={<PlayCircle className="text-orange-500" size={40} />}
//           label="Windows Media Player"
//           onDoubleClick={() => {}}
//         />
//         <DesktopIcon
//           icon={<Grid3X3 className="text-gray-200" size={40} />}
//           label="Minesweeper"
//           onDoubleClick={() => openWindow("minesweeper")}
//         />
//         <DesktopIcon
//           icon={<HelpCircle className="text-blue-400" size={40} />}
//           label="Clippy AI"
//           onDoubleClick={() => openWindow("clippy")}
//         />
//         <DesktopIcon
//           icon={<FileText className="text-blue-200" size={40} />}
//           label="New Note"
//           onDoubleClick={() => openWindow("notepad")}
//         />
//       </div>

//       {/* Windows */}
//       {windows.map(
//         (win) =>
//           !win.isMinimized && (
//             <Window
//               key={win.id}
//               title={win.title}
//               onClose={() => closeWindow(win.id)}
//               onMinimize={() => toggleMinimize(win.id)}
//               onMaximize={() => {}}
//               isActive={win.zIndex === nextZIndex - 1}
//               zIndex={win.zIndex}
//               onClick={() => focusWindow(win.id)}
//             >
//               {win.type === "notepad" && (
//                 <NotepadContent
//                   fileId={win.fileId}
//                   files={files}
//                   onSave={handleSaveFile}
//                   onClose={() => closeWindow(win.id)}
//                 />
//               )}
//               {win.type === "explorer" && (
//                 <ExplorerContent
//                   files={files}
//                   onOpenFile={(id) => openWindow("notepad", id)}
//                   onCreateFile={handleCreateFile}
//                   onDeleteFile={handleDeleteFile}
//                   onRenameFile={handleRenameFile}
//                   onMoveFile={async (id, pid) => {
//                     await fetch(`/api/files/${id}`, {
//                       method: "PUT",
//                       headers: { "Content-Type": "application/json" },
//                       body: JSON.stringify({ parent_id: pid }),
//                     });
//                     fetchFiles();
//                   }}
//                   onCopyFile={handleCopyFile}
//                   onRefresh={fetchFiles}
//                   onClose={() => closeWindow(win.id)}
//                 />
//               )}
//               {win.type === "clippy" && (
//                 <ClippyContent
//                   chat={clippyChat}
//                   input={clippyInput}
//                   setInput={setClippyInput}
//                   onSubmit={handleClippySubmit}
//                   isLoading={isClippyLoading}
//                 />
//               )}
//               {win.type === "ie" && <InternetExplorer />}
//               {win.type === "minesweeper" && (
//                 <Minesweeper onWin={(s) => alert(`You won in ${s} seconds!`)} />
//               )}
//               {win.type === "control-panel" && (
//                 <ControlPanelContent onOpenApp={openWindow} />
//               )}
//               {win.type === "display" && (
//                 <div className="h-full bg-xp-window p-4 flex flex-col gap-4">
//                   <div className="flex items-center gap-4">
//                     <Monitor size={48} className="text-blue-600" />
//                     <div>
//                       <h3 className="font-bold text-sm">Display Properties</h3>
//                       <p className="text-xs text-gray-600">
//                         Change your desktop background
//                       </p>
//                     </div>
//                   </div>
//                   <div className="flex-1 xp-inset p-4 flex flex-col items-center justify-center gap-4">
//                     <div
//                       className="w-48 h-32 border-4 border-gray-800 rounded shadow-inner bg-cover bg-center"
//                       style={{
//                         backgroundImage: `url("${user.wallpaper || "https://upload.wikimedia.org/wikipedia/en/2/27/Bliss_%28Windows_XP%29.png"}")`,
//                       }}
//                     />
//                     <label className="xp-button cursor-pointer flex items-center gap-2">
//                       <Plus size={14} />
//                       Browse for Wallpaper
//                       <input
//                         type="file"
//                         accept="image/*"
//                         className="hidden"
//                         onChange={handleWallpaperChange}
//                       />
//                     </label>
//                   </div>
//                   <div className="flex justify-end gap-2">
//                     <button
//                       onClick={() => closeWindow(win.id)}
//                       className="xp-button w-20"
//                     >
//                       OK
//                     </button>
//                     <button
//                       onClick={() => closeWindow(win.id)}
//                       className="xp-button w-20"
//                     >
//                       Cancel
//                     </button>
//                   </div>
//                 </div>
//               )}
//             </Window>
//           ),
//       )}

//       {/* Start Menu & Taskbar */}
//       <StartMenu
//         isOpen={isStartOpen}
//         onClose={() => setIsStartOpen(false)}
//         onLogout={onLogout}
//         onOpenApp={openWindow}
//         username={user.username}
//       />
//       <Taskbar
//         onStartClick={() => setIsStartOpen(!isStartOpen)}
//         windows={windows}
//         onWindowClick={focusWindow}
//         activeWindowId={
//           windows.find((w) => w.zIndex === nextZIndex - 1)?.id || null
//         }
//       />
//     </div>
//   );
// };

// const DesktopIcon = ({ icon, label, onDoubleClick }) => (
//   <div
//     onDoubleClick={onDoubleClick}
//     onContextMenu={(e) => e.stopPropagation()}
//     className="w-16 sm:w-20 flex flex-col items-center gap-1 p-1 hover:bg-white/20 rounded cursor-default group"
//   >
//     <div className="drop-shadow-md group-active:opacity-50 scale-75 sm:scale-100">
//       {icon}
//     </div>
//     <span className="text-white text-[9px] sm:text-[11px] text-center leading-tight drop-shadow-md font-medium px-1 bg-transparent group-hover:bg-blue-800 line-clamp-2">
//       {label}
//     </span>
//   </div>
// );

// const NotepadContent = memo(({ fileId, files, onSave, onClose }) => {
//   const file = fileId ? files.find((f) => f.id === fileId) : null;
//   const [content, setContent] = useState(file?.content || "");
//   const [isDirty, setIsDirty] = useState(false);
//   const [activeMenu, setActiveMenu] = useState(null);
//   const textareaRef = useRef(null);
//   const [history, setHistory] = useState([file?.content || ""]);

//   useEffect(() => {
//     const handleKeyDown = (e) => {
//       if (e.ctrlKey && e.key === "s") {
//         e.preventDefault();
//         handleSave();
//       }
//       if (e.ctrlKey && e.key === "z") {
//         e.preventDefault();
//         handleUndo();
//       }
//     };
//     window.addEventListener("keydown", handleKeyDown);
//     return () => window.removeEventListener("keydown", handleKeyDown);
//   }, [content, fileId, history]);

//   useEffect(() => {
//     if (file && file.content !== content) {
//       setIsDirty(true);
//     } else {
//       setIsDirty(false);
//     }
//   }, [content, file]);

//   const handleUndo = () => {
//     if (history.length > 1) {
//       const newHistory = [...history];
//       newHistory.pop();
//       const previousState = newHistory[newHistory.length - 1];
//       setContent(previousState);
//       setHistory(newHistory);
//     }
//   };

//   const addToHistory = (newContent) => {
//     if (newContent !== history[history.length - 1]) {
//       setHistory((prev) => [...prev.slice(-19), newContent]);
//     }
//   };

//   const handleContentChange = (newVal) => {
//     setContent(newVal);
//     addToHistory(newVal);
//   };

//   const handleEditAction = async (action) => {
//     const el = textareaRef.current;
//     if (!el) return;

//     const start = el.selectionStart;
//     const end = el.selectionEnd;
//     const selectedText = content.substring(start, end);

//     switch (action) {
//       case "Undo":
//         handleUndo();
//         break;
//       case "Cut":
//         if (selectedText) {
//           await navigator.clipboard.writeText(selectedText);
//           const newContent =
//             content.substring(0, start) + content.substring(end);
//           handleContentChange(newContent);
//           setTimeout(() => {
//             el.focus();
//             el.setSelectionRange(start, start);
//           }, 0);
//         }
//         break;
//       case "Copy":
//         if (selectedText) {
//           await navigator.clipboard.writeText(selectedText);
//         }
//         break;
//       case "Paste":
//         try {
//           const text = await navigator.clipboard.readText();
//           const newContent =
//             content.substring(0, start) + text + content.substring(end);
//           handleContentChange(newContent);
//           setTimeout(() => {
//             el.focus();
//             el.setSelectionRange(start + text.length, start + text.length);
//           }, 0);
//         } catch (err) {
//           console.error("Clipboard access denied", err);
//         }
//         break;
//       case "Delete":
//         if (start !== end) {
//           const newContent =
//             content.substring(0, start) + content.substring(end);
//           handleContentChange(newContent);
//           setTimeout(() => {
//             el.focus();
//             el.setSelectionRange(start, start);
//           }, 0);
//         }
//         break;
//       case "Select All":
//         el.focus();
//         el.select();
//         break;
//       case "Time/Date":
//         const now = new Date().toLocaleString();
//         const newContent =
//           content.substring(0, start) + now + content.substring(end);
//         handleContentChange(newContent);
//         setTimeout(() => {
//           el.focus();
//           el.setSelectionRange(start + now.length, start + now.length);
//         }, 0);
//         break;
//     }
//   };

//   const handleSave = () => {
//     if (fileId) {
//       onSave(fileId, content);
//       setIsDirty(false);
//     }
//   };

//   const handleClose = () => {
//     if (isDirty) {
//       if (
//         confirm(
//           "Do you want to save changes to " + (file?.name || "Untitled") + "?",
//         )
//       ) {
//         handleSave();
//       }
//     }
//     onClose();
//   };

//   const handleOpen = () => {
//     const textFiles = files.filter(
//       (f) => f.type === "file" && f.name.toLowerCase().endsWith(".txt"),
//     );
//     if (textFiles.length === 0) {
//       alert("No text files found.");
//       return;
//     }
//     const fileList = textFiles.map((f) => `${f.id}: ${f.name}`).join("\n");
//     const idStr = prompt(`Enter the ID of the file to open:\n\n${fileList}`);
//     if (idStr) {
//       const id = parseInt(idStr);
//       const targetFile = textFiles.find((f) => f.id === id);
//       if (targetFile) {
//         if (isDirty) {
//           if (confirm("Save changes to current file first?")) {
//             handleSave();
//           }
//         }
//         setContent(targetFile.content || "");
//         setIsDirty(false);
//         setHistory([targetFile.content || ""]);
//         alert(
//           `Opened ${targetFile.name}. Note: This view is temporary unless you save.`,
//         );
//       } else {
//         alert("Invalid File ID.");
//       }
//     }
//   };

//   const menuItems = {
//     File: [
//       {
//         label: "New",
//         action: () => {
//           handleContentChange("");
//           setIsDirty(false);
//         },
//       },
//       { label: "Open...", action: handleOpen },
//       { label: "Save", action: handleSave, disabled: !fileId },
//       { label: "Save As...", disabled: true },
//       { label: "Separator", disabled: true },
//       { label: "Page Setup...", disabled: true },
//       { label: "Print...", disabled: true },
//       { label: "Separator", disabled: true },
//       { label: "Exit", action: handleClose },
//     ],
//     Edit: [
//       {
//         label: "Undo",
//         action: () => handleEditAction("Undo"),
//         disabled: history.length <= 1,
//       },
//       { label: "Separator", disabled: true },
//       { label: "Cut", action: () => handleEditAction("Cut") },
//       { label: "Copy", action: () => handleEditAction("Copy") },
//       { label: "Paste", action: () => handleEditAction("Paste") },
//       { label: "Delete", action: () => handleEditAction("Delete") },
//       { label: "Separator", disabled: true },
//       { label: "Save", action: handleSave, disabled: !fileId },
//       { label: "Separator", disabled: true },
//       { label: "Find...", disabled: true },
//       { label: "Find Next", disabled: true },
//       { label: "Replace...", disabled: true },
//       { label: "Go To...", disabled: true },
//       { label: "Separator", disabled: true },
//       { label: "Select All", action: () => handleEditAction("Select All") },
//       { label: "Time/Date", action: () => handleEditAction("Time/Date") },
//     ],
//     Format: [
//       { label: "Word Wrap", action: () => {}, disabled: true },
//       { label: "Font...", action: () => {}, disabled: true },
//     ],
//     View: [{ label: "Status Bar", action: () => {}, disabled: true }],
//     Help: [
//       { label: "Help Topics", action: () => alert("Notepad Help: Just type!") },
//       {
//         label: "About Notepad",
//         action: () => alert("Notepad\nWindows XP Web Edition"),
//       },
//     ],
//   };

//   return (
//     <div
//       className="h-full flex flex-col bg-white select-none"
//       onClick={() => setActiveMenu(null)}
//     >
//       {/* Menu Bar */}
//       <div className="flex items-center gap-1 px-1 py-0.5 bg-[#f1f1f1] border-b border-gray-300 text-[10px] sm:text-xs whitespace-nowrap relative z-[200]">
//         {Object.keys(menuItems).map((menu) => (
//           <div key={menu} className="relative">
//             <button
//               onClick={(e) => {
//                 e.stopPropagation();
//                 setActiveMenu(activeMenu === menu ? null : menu);
//               }}
//               className={`px-1 sm:px-2 py-0.5 rounded transition-colors shrink-0 ${activeMenu === menu ? "bg-[#316ac5] text-white" : "hover:bg-[#316ac5] hover:text-white"}`}
//             >
//               {menu}
//             </button>
//             {activeMenu === menu && (
//               <div
//                 className="absolute left-0 top-full mt-0.5 bg-[#ece9d8] border border-gray-400 shadow-lg min-w-[120px] sm:min-w-[150px] py-1 z-50"
//                 onClick={(e) => e.stopPropagation()}
//               >
//                 {menuItems[menu].map((item, i) =>
//                   item.label === "Separator" ? (
//                     <div key={i} className="h-[1px] bg-gray-300 my-1 mx-1" />
//                   ) : (
//                     <button
//                       key={i}
//                       disabled={item.disabled}
//                       onClick={() => {
//                         item.action?.();
//                         setActiveMenu(null);
//                       }}
//                       className={`w-full text-left px-3 sm:px-4 py-1 text-[10px] sm:text-[11px] ${item.disabled ? "text-gray-400 cursor-default" : "hover:bg-[#316ac5] hover:text-white"}`}
//                     >
//                       {item.label}
//                     </button>
//                   ),
//                 )}
//               </div>
//             )}
//           </div>
//         ))}
//       </div>
//       <textarea
//         ref={textareaRef}
//         value={content}
//         onChange={(e) => handleContentChange(e.target.value)}
//         className="flex-1 p-2 outline-none font-mono text-xs sm:text-sm resize-none select-text"
//         spellCheck={false}
//         onClick={(e) => e.stopPropagation()}
//       />
//     </div>
//   );
// });

// const ExplorerContent = ({
//   files,
//   onOpenFile,
//   onCreateFile,
//   onDeleteFile,
//   onRenameFile,
//   onMoveFile,
//   onCopyFile,
//   onRefresh,
//   onClose,
// }) => {
//   const [currentDir, setCurrentDir] = useState(null);
//   const [selectedId, setSelectedId] = useState(null);
//   const [renamingId, setRenamingId] = useState(null);
//   const [tempName, setTempName] = useState("");
//   const [searchQuery, setSearchQuery] = useState("");
//   const [activeMenu, setActiveMenu] = useState(null);
//   const [draggedId, setDraggedId] = useState(null);

//   const startRename = (id, currentName) => {
//     setRenamingId(id);
//     setTempName(currentName);
//   };

//   const submitRename = () => {
//     if (renamingId !== null && tempName.trim()) {
//       onRenameFile(renamingId, tempName.trim());
//     }
//     setRenamingId(null);
//   };

//   useEffect(() => {
//     const handleKeyDown = (e) => {
//       if (e.key === "F2" && selectedId !== null) {
//         e.preventDefault();
//         const file = files.find((f) => f.id === selectedId);
//         if (file) startRename(selectedId, file.name);
//       }
//       if (e.key === "Delete" && selectedId !== null && renamingId === null) {
//         onDeleteFile(selectedId);
//       }
//     };
//     window.addEventListener("keydown", handleKeyDown);
//     return () => window.removeEventListener("keydown", handleKeyDown);
//   }, [selectedId, files, renamingId]);

//   const handleDragStart = (e, id) => {
//     setDraggedId(id);
//     e.dataTransfer.setData("text/plain", id.toString());
//     e.dataTransfer.effectAllowed = "move";
//   };

//   const handleDragOver = (e) => {
//     e.preventDefault();
//     e.dataTransfer.dropEffect = "move";
//   };

//   const handleDrop = (e, targetParentId) => {
//     e.preventDefault();
//     const id = parseInt(e.dataTransfer.getData("text/plain"));
//     if (!isNaN(id) && id !== targetParentId) {
//       if (id === targetParentId) return;
//       onMoveFile(id, targetParentId);
//     }
//     setDraggedId(null);
//   };

//   const getFileIcon = (file, size = 32) => {
//     const isSelected = selectedId === file.id;
//     const colorClass = isSelected ? "text-white" : "";

//     if (file.type === "folder") {
//       return (
//         <Folder className={`${colorClass || "text-yellow-400"}`} size={size} />
//       );
//     }

//     const name = file.name.toLowerCase();
//     if (
//       name.endsWith(".txt") ||
//       name.endsWith(".doc") ||
//       name.endsWith(".docx")
//     ) {
//       return (
//         <FileText className={`${colorClass || "text-blue-400"}`} size={size} />
//       );
//     }
//     if (
//       name.endsWith(".js") ||
//       name.endsWith(".ts") ||
//       name.endsWith(".tsx") ||
//       name.endsWith(".html") ||
//       name.endsWith(".css") ||
//       name.endsWith(".json")
//     ) {
//       return (
//         <FileCode
//           className={`${colorClass || "text-emerald-500"}`}
//           size={size}
//         />
//       );
//     }
//     if (
//       name.endsWith(".jpg") ||
//       name.endsWith(".jpeg") ||
//       name.endsWith(".png") ||
//       name.endsWith(".gif") ||
//       name.endsWith(".svg")
//     ) {
//       return (
//         <ImageIcon
//           className={`${colorClass || "text-purple-500"}`}
//           size={size}
//         />
//       );
//     }
//     if (
//       name.endsWith(".mp3") ||
//       name.endsWith(".wav") ||
//       name.endsWith(".ogg")
//     ) {
//       return (
//         <Music className={`${colorClass || "text-pink-500"}`} size={size} />
//       );
//     }
//     if (
//       name.endsWith(".mp4") ||
//       name.endsWith(".webm") ||
//       name.endsWith(".mov")
//     ) {
//       return (
//         <Video className={`${colorClass || "text-red-500"}`} size={size} />
//       );
//     }
//     if (
//       name.endsWith(".exe") ||
//       name.endsWith(".bat") ||
//       name.endsWith(".sh")
//     ) {
//       return (
//         <FileDigit className={`${colorClass || "text-gray-600"}`} size={size} />
//       );
//     }
//     if (
//       name.endsWith(".zip") ||
//       name.endsWith(".rar") ||
//       name.endsWith(".7z") ||
//       name.endsWith(".tar") ||
//       name.endsWith(".gz")
//     ) {
//       return (
//         <Archive className={`${colorClass || "text-orange-600"}`} size={size} />
//       );
//     }

//     return (
//       <FileText className={`${colorClass || "text-blue-300"}`} size={size} />
//     );
//   };

//   const currentFiles = files.filter((f) => {
//     const matchesDir = f.parent_id === currentDir;
//     const matchesSearch = searchQuery
//       ? f.name.toLowerCase().includes(searchQuery.toLowerCase())
//       : true;
//     return searchQuery ? matchesSearch : matchesDir;
//   });

//   const breadcrumbs = [];
//   let tempDir = currentDir;
//   while (tempDir !== null) {
//     const dir = files.find((f) => f.id === tempDir);
//     if (dir) {
//       breadcrumbs.unshift(dir);
//       tempDir = dir.parent_id;
//     } else break;
//   }

//   const menuItems = {
//     File: [
//       {
//         label: "New Folder",
//         action: () => onCreateFile("New Folder", "folder", currentDir),
//       },
//       {
//         label: "New Text Document",
//         action: () => onCreateFile("New Text Document.txt", "file", currentDir),
//       },
//       { label: "Separator", disabled: true },
//       { label: "Close", action: onClose },
//     ],
//     Edit: [
//       {
//         label: "Copy",
//         action: () => selectedId && onCopyFile(selectedId),
//         disabled: !selectedId,
//       },
//       {
//         label: "Rename",
//         action: () => {
//           if (selectedId) {
//             const file = files.find((f) => f.id === selectedId);
//             if (file) startRename(selectedId, file.name);
//           }
//         },
//         disabled: !selectedId,
//       },
//       {
//         label: "Delete",
//         action: () => selectedId && onDeleteFile(selectedId),
//         disabled: !selectedId,
//       },
//     ],
//     View: [
//       { label: "Refresh", action: onRefresh },
//       { label: "Icons", action: () => {}, disabled: true },
//       { label: "List", action: () => {}, disabled: true },
//     ],
//     Favorites: [
//       { label: "Add to Favorites", action: () => {}, disabled: true },
//     ],
//     Tools: [{ label: "Folder Options", action: () => {}, disabled: true }],
//     Help: [
//       {
//         label: "Help Topics",
//         action: () => alert("Windows XP Help: Just ask Clippy!"),
//       },
//       {
//         label: "About Windows",
//         action: () => alert("Windows XP Web Edition\nVersion 2026"),
//       },
//     ],
//   };

//   return (
//     <div
//       className="h-full flex flex-col bg-white select-none"
//       onClick={() => setActiveMenu(null)}
//     >
//       {/* Menu Bar */}
//       <div className="flex items-center gap-1 px-1 py-0.5 bg-[#f1f1f1] border-b border-gray-300 text-[10px] sm:text-xs whitespace-nowrap relative z-[200]">
//         {Object.keys(menuItems).map((menu) => (
//           <div key={menu} className="relative">
//             <button
//               onClick={(e) => {
//                 e.stopPropagation();
//                 setActiveMenu(activeMenu === menu ? null : menu);
//               }}
//               className={`px-1 sm:px-2 py-0.5 rounded transition-colors shrink-0 ${activeMenu === menu ? "bg-[#316ac5] text-white" : "hover:bg-[#316ac5] hover:text-white"}`}
//             >
//               {menu}
//             </button>
//             {activeMenu === menu && (
//               <div
//                 className="absolute left-0 top-full mt-0.5 bg-[#ece9d8] border border-gray-400 shadow-lg min-w-[120px] sm:min-w-[150px] py-1 z-50"
//                 onClick={(e) => e.stopPropagation()}
//               >
//                 {menuItems[menu].map((item, i) =>
//                   item.label === "Separator" ? (
//                     <div key={i} className="h-[1px] bg-gray-300 my-1 mx-1" />
//                   ) : (
//                     <button
//                       key={i}
//                       disabled={item.disabled}
//                       onClick={() => {
//                         item.action?.();
//                         setActiveMenu(null);
//                       }}
//                       className={`w-full text-left px-3 sm:px-4 py-1 text-[10px] sm:text-[11px] ${item.disabled ? "text-gray-400 cursor-default" : "hover:bg-[#316ac5] hover:text-white"}`}
//                     >
//                       {item.label}
//                     </button>
//                   ),
//                 )}
//               </div>
//             )}
//           </div>
//         ))}
//       </div>

//       {/* Address Bar */}
//       <div className="bg-[#f1f1f1] border-b border-gray-300 p-1 flex items-center gap-2 text-[10px] sm:text-xs">
//         <button
//           onClick={() => {
//             setCurrentDir(null);
//             setSearchQuery("");
//           }}
//           className="xp-button px-1 sm:px-2"
//         >
//           Root
//         </button>
//         <div className="flex-1 xp-inset px-2 py-0.5 flex items-center gap-1 overflow-hidden">
//           <span className="opacity-50 shrink-0">Address:</span>
//           <span className="truncate">
//             C:\Documents
//             {searchQuery
//               ? `\\Search Results: ${searchQuery}`
//               : breadcrumbs.map((b) => `\\${b.name}`)}
//           </span>
//         </div>
//       </div>

//       <div className="flex flex-1 overflow-hidden">
//         {/* Sidebar Tree View */}
//         <div className="w-40 sm:w-48 bg-[#d3e5fa] border-r border-[#91b0df] overflow-auto p-2 hidden md:flex flex-col gap-1">
//           <div className="text-[#00156e] font-bold text-[10px] uppercase mb-2">
//             Folders
//           </div>
//           <button
//             onClick={() => {
//               setCurrentDir(null);
//               setSearchQuery("");
//             }}
//             onDragOver={handleDragOver}
//             onDrop={(e) => handleDrop(e, null)}
//             className={`flex items-center gap-1 p-1 rounded text-[10px] sm:text-xs ${currentDir === null && !searchQuery ? "bg-[#316ac5] text-white" : "hover:bg-blue-100"}`}
//           >
//             <Folder size={14} /> My Documents
//           </button>
//           {files
//             .filter((f) => f.type === "folder")
//             .map((folder) => (
//               <button
//                 key={folder.id}
//                 onClick={() => {
//                   setCurrentDir(folder.id);
//                   setSearchQuery("");
//                 }}
//                 onDragOver={handleDragOver}
//                 onDrop={(e) => handleDrop(e, folder.id)}
//                 draggable
//                 onDragStart={(e) => handleDragStart(e, folder.id)}
//                 className={`flex items-center gap-1 p-1 rounded text-[10px] sm:text-xs ml-2 ${currentDir === folder.id && !searchQuery ? "bg-[#316ac5] text-white" : "hover:bg-blue-100"}`}
//               >
//                 <Folder size={14} /> {folder.name}
//               </button>
//             ))}
//         </div>

//         {/* Main View */}
//         <div className="flex-1 flex flex-col">
//           <div className="bg-xp-window border-b border-gray-300 px-2 py-1 flex gap-1 sm:gap-2 overflow-x-auto scrollbar-hide">
//             <button
//               onClick={() => onCreateFile("New Folder", "folder", currentDir)}
//               className="xp-button flex items-center gap-1 shrink-0 text-[10px] sm:text-xs px-1 sm:px-2"
//             >
//               <Plus size={12} /> New Folder
//             </button>
//             <button
//               onClick={() =>
//                 onCreateFile("New Text Document.txt", "file", currentDir)
//               }
//               className="xp-button flex items-center gap-1 shrink-0 text-[10px] sm:text-xs px-1 sm:px-2"
//             >
//               <Plus size={12} /> New File
//             </button>
//             <button
//               onClick={() => {
//                 const q = prompt("Search for files:");
//                 if (q !== null) setSearchQuery(q);
//               }}
//               className={`xp-button flex items-center gap-1 shrink-0 text-[10px] sm:text-xs px-1 sm:px-2 ${searchQuery ? "bg-blue-100 border-blue-400" : ""}`}
//             >
//               <Search size={12} /> {searchQuery ? "Clear" : "Search"}
//             </button>
//             <button
//               onClick={onRefresh}
//               className="xp-button flex items-center gap-1 shrink-0 text-[10px] sm:text-xs px-1 sm:px-2"
//             >
//               <RefreshCw size={12} /> Refresh
//             </button>
//             {selectedId !== null && (
//               <div className="flex gap-1 sm:gap-2 shrink-0 border-l border-gray-400 pl-1 sm:pl-2">
//                 <button
//                   onClick={() => onCopyFile(selectedId)}
//                   className="xp-button text-[10px] sm:text-xs px-1 sm:px-2"
//                 >
//                   Copy
//                 </button>
//                 <button
//                   onClick={() => {
//                     const file = files.find((f) => f.id === selectedId);
//                     if (file) startRename(selectedId, file.name);
//                   }}
//                   className="xp-button text-[10px] sm:text-xs px-1 sm:px-2"
//                 >
//                   Rename
//                 </button>
//                 <button
//                   onClick={() => onDeleteFile(selectedId)}
//                   className="xp-button text-red-600 text-[10px] sm:text-xs px-1 sm:px-2"
//                 >
//                   Del
//                 </button>
//               </div>
//             )}
//           </div>
//           <div
//             onClick={() => setSelectedId(null)}
//             onDragOver={handleDragOver}
//             onDrop={(e) => handleDrop(e, currentDir)}
//             className="flex-1 p-2 sm:p-4 grid grid-cols-[repeat(auto-fill,70px)] sm:grid-cols-[repeat(auto-fill,100px)] gap-2 sm:gap-4 content-start overflow-auto"
//           >
//             {currentFiles.length === 0 && (
//               <div className="col-span-full text-center py-8 text-gray-500 text-[10px] sm:text-sm italic">
//                 {searchQuery ? "No files found." : "Empty."}
//               </div>
//             )}
//             {currentFiles.map((file) => (
//               <div
//                 key={file.id}
//                 draggable
//                 onDragStart={(e) => handleDragStart(e, file.id)}
//                 onDragOver={(e) =>
//                   file.type === "folder" ? handleDragOver(e) : null
//                 }
//                 onDrop={(e) =>
//                   file.type === "folder" ? handleDrop(e, file.id) : null
//                 }
//                 onClick={(e) => {
//                   e.stopPropagation();
//                   setSelectedId(file.id);
//                 }}
//                 onDoubleClick={() => {
//                   if (file.type === "folder") {
//                     setCurrentDir(file.id);
//                     setSearchQuery("");
//                   } else onOpenFile(file.id);
//                 }}
//                 className={`flex flex-col items-center gap-1 p-1 sm:p-2 rounded cursor-default group relative ${selectedId === file.id ? "bg-[#316ac5] text-white" : "hover:bg-blue-50"} ${draggedId === file.id ? "opacity-50" : ""}`}
//               >
//                 {getFileIcon(file, 24)}
//                 {renamingId === file.id ? (
//                   <input
//                     autoFocus
//                     value={tempName}
//                     onChange={(e) => setTempName(e.target.value)}
//                     onBlur={submitRename}
//                     onKeyDown={(e) => {
//                       if (e.key === "Enter") submitRename();
//                       if (e.key === "Escape") setRenamingId(null);
//                     }}
//                     className="text-[9px] sm:text-[11px] text-center w-full bg-white text-black border border-blue-500 outline-none px-1"
//                     onClick={(e) => e.stopPropagation()}
//                   />
//                 ) : (
//                   <span className="text-[9px] sm:text-[11px] text-center break-all line-clamp-2">
//                     {file.name}
//                   </span>
//                 )}
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// const ClippyContent = ({ chat, input, setInput, onSubmit, isLoading }) => {
//   return (
//     <div className="h-full flex flex-col bg-[#ffffcc] p-2 sm:p-4 font-sans">
//       <div className="flex items-start gap-2 sm:gap-4 mb-4">
//         <div className="w-12 h-12 sm:w-16 sm:h-16 shrink-0 animate-bounce">
//           <img
//             src="https://upload.wikimedia.org/wikipedia/en/thumb/7/70/Clippy.png/150px-Clippy.png"
//             alt="clippy"
//             className="w-full h-full object-contain"
//           />
//         </div>
//         <div className="bg-white border-2 border-black rounded-xl p-2 sm:p-3 relative xp-window-shadow">
//           <div className="absolute -left-2 top-4 w-4 h-4 bg-white border-l-2 border-b-2 border-black rotate-45" />
//           <p className="text-xs sm:text-sm font-medium">
//             Hi! I'm Clippy. How can I help you today?
//           </p>
//         </div>
//       </div>

//       <div className="flex-1 overflow-auto mb-4 flex flex-col gap-2">
//         {chat.map((msg, i) => (
//           <div
//             key={i}
//             className={`text-xs sm:text-sm p-2 rounded ${msg.role === "user" ? "bg-blue-100 self-end" : "bg-white border border-gray-300 self-start"}`}
//           >
//             <span className="font-bold mr-2">
//               {msg.role === "user" ? "You:" : "Clippy:"}
//             </span>
//             {msg.text}
//           </div>
//         ))}
//         {isLoading && (
//           <div className="text-[10px] sm:text-xs italic text-gray-500">
//             Clippy is thinking...
//           </div>
//         )}
//       </div>

//       <form onSubmit={onSubmit} className="flex gap-2">
//         <input
//           type="text"
//           value={input}
//           onChange={(e) => setInput(e.target.value)}
//           placeholder="Type a message..."
//           className="flex-1 xp-inset px-2 py-1 text-xs sm:text-sm"
//         />
//         <button
//           type="submit"
//           className="xp-button font-bold text-xs sm:text-sm"
//           disabled={isLoading}
//         >
//           Send
//         </button>
//       </form>
//     </div>
//   );
// };

// const ControlPanelContent = ({ onOpenApp }) => {
//   const items = [
//     {
//       icon: <Monitor className="text-blue-600" size={32} />,
//       label: "Display",
//       type: "display",
//     },
//     {
//       icon: <UserIcon className="text-green-600" size={32} />,
//       label: "User Accounts",
//       type: "settings",
//     },
//     {
//       icon: <Shield className="text-red-600" size={32} />,
//       label: "Security Center",
//       type: null,
//     },
//     {
//       icon: <Volume2 className="text-purple-600" size={32} />,
//       label: "Sounds and Audio",
//       type: null,
//     },
//     {
//       icon: <MousePointer className="text-gray-600" size={32} />,
//       label: "Mouse",
//       type: null,
//     },
//     {
//       icon: <Keyboard className="text-gray-600" size={32} />,
//       label: "Keyboard",
//       type: null,
//     },
//     {
//       icon: <Clock className="text-blue-400" size={32} />,
//       label: "Date and Time",
//       type: null,
//     },
//   ];

//   return (
//     <div className="h-full flex flex-col bg-white">
//       <div className="bg-[#f1f1f1] border-b border-gray-300 p-2 flex items-center gap-2">
//         <Settings size={20} className="text-gray-600" />
//         <span className="font-bold text-xs sm:text-sm">Control Panel</span>
//       </div>
//       <div className="flex-1 p-4 sm:p-6 grid grid-cols-[repeat(auto-fill,100px)] sm:grid-cols-[repeat(auto-fill,120px)] gap-4 sm:gap-6 content-start overflow-auto">
//         {items.map((item, i) => (
//           <button
//             key={i}
//             onClick={() => item.type && onOpenApp(item.type)}
//             className="flex flex-col items-center gap-2 p-2 hover:bg-blue-50 rounded group transition-colors"
//           >
//             <div className="group-hover:scale-110 transition-transform">
//               {item.icon}
//             </div>
//             <span className="text-[10px] sm:text-[11px] text-center font-medium text-gray-700">
//               {item.label}
//             </span>
//           </button>
//         ))}
//       </div>
//       <div className="bg-[#f1f1f1] border-t border-gray-300 p-2 text-[9px] sm:text-[10px] text-gray-500">
//         Pick a category to change your computer settings.
//       </div>
//     </div>
//   );
// };

import React, { useState, useEffect, memo, useRef } from "react";
import { Window } from "./Window.jsx";
import { Taskbar } from "./Taskbar.jsx";
import { StartMenu } from "./StartMenu.jsx";
import {
  FileText,
  Folder,
  HelpCircle,
  Settings,
  Plus,
  Trash2,
  Globe,
  Grid3X3,
  Monitor,
  User as UserIcon,
  Shield,
  Volume2,
  MousePointer,
  Keyboard,
  Clock,
  Search,
  RefreshCw,
  Network,
  PlayCircle,
  FileCode,
  Image as ImageIcon,
  Music,
  Video,
  FileDigit,
  Archive,
} from "lucide-react";
import { getClippyResponse } from "../services/geminiService.js";
import { Minesweeper } from "./Minesweeper.jsx";
import { InternetExplorer } from "./InternetExplorer.jsx";

// ─── XP Style Constants ──────────────────────────────────────────────────────
const XP = {
  // Authentic Windows XP Luna Blue color palette
  titleBarActive:
    "linear-gradient(180deg, #4d9bf0 0%, #1561c8 8%, #1a68d8 40%, #1458c0 88%, #0f4ab8 93%, #1a5ccc 100%)",
  titleBarInactive:
    "linear-gradient(180deg, #9db4d2 0%, #738daf 8%, #7893ad 40%, #6b87a3 88%, #617e9a 93%, #7290ae 100%)",
  menuBar: "#ece9d8",
  menuBarBorder: "#aca899",
  menuHover: "#316ac5",
  menuHoverText: "#ffffff",
  windowBg: "#ffffff",
  windowBorder: "#0055e5",
  sidebarBg: "linear-gradient(180deg, #b8d4f8 0%, #d0e4fb 100%)",
  sidebarBorder: "#7da2ce",
  sidebarText: "#003399",
  toolbarBg: "#f5f3ee",
  toolbarBorder: "#aca899",
  insetBg: "#ffffff",
  insetBorder: "#7f9db9",
  buttonFace: "linear-gradient(180deg, #f8f7f4 0%, #e8e5d8 100%)",
  buttonBorder: "#aca899",
  buttonHover: "linear-gradient(180deg, #fdf9f0 0%, #f0ebe0 100%)",
  buttonActive: "linear-gradient(180deg, #e0dbd0 0%, #ece8de 100%)",
  selectedBg: "#316ac5",
  selectedText: "#ffffff",
  disabledText: "#aca899",
  desktopTeal: "#008080",
  separatorColor: "#d4d0c8",
  addressBg: "#ffffff",
  clippyYellow: "#ffffe0",
  statusBarBg: "#ece9d8",
};

// ─── Shared XP Button Component ──────────────────────────────────────────────
const XPButton = ({
  children,
  onClick,
  disabled,
  className = "",
  variant = "default",
}) => {
  const [pressed, setPressed] = useState(false);
  const [hovered, setHovered] = useState(false);

  const base = {
    display: "inline-flex",
    alignItems: "center",
    gap: "3px",
    padding: "2px 8px",
    fontSize: "11px",
    fontFamily: "'Tahoma', 'MS Sans Serif', sans-serif",
    cursor: disabled ? "default" : "pointer",
    border: disabled
      ? `1px solid ${XP.buttonBorder}`
      : pressed
        ? "1px solid #7f9db9"
        : hovered
          ? "1px solid #316ac5"
          : `1px solid ${XP.buttonBorder}`,
    background: disabled
      ? "linear-gradient(180deg, #f5f3ee 0%, #ece8de 100%)"
      : pressed
        ? XP.buttonActive
        : hovered
          ? XP.buttonHover
          : XP.buttonFace,
    color: disabled ? XP.disabledText : "#000000",
    boxShadow: disabled
      ? "none"
      : pressed
        ? "inset 1px 1px 2px rgba(0,0,0,0.2)"
        : "1px 1px 0px rgba(255,255,255,0.8) inset, -1px -1px 0px rgba(0,0,0,0.1) inset",
    userSelect: "none",
    whiteSpace: "nowrap",
    outline: "none",
    borderRadius: "2px",
  };

  return (
    <button
      style={base}
      className={className}
      onClick={disabled ? undefined : onClick}
      onMouseDown={() => !disabled && setPressed(true)}
      onMouseUp={() => setPressed(false)}
      onMouseEnter={() => !disabled && setHovered(true)}
      onMouseLeave={() => {
        setHovered(false);
        setPressed(false);
      }}
      disabled={disabled}
    >
      {children}
    </button>
  );
};

// ─── XP Menu Bar ─────────────────────────────────────────────────────────────
const XPMenuBar = ({ menuItems, activeMenu, setActiveMenu }) => {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "1px",
        padding: "1px 2px",
        background: XP.menuBar,
        borderBottom: `1px solid ${XP.menuBarBorder}`,
        fontFamily: "'Tahoma', sans-serif",
        fontSize: "11px",
        position: "relative",
        zIndex: 500,
        flexShrink: 0,
      }}
      onClick={() => setActiveMenu(null)}
    >
      {Object.keys(menuItems).map((menu) => (
        <div key={menu} style={{ position: "relative" }}>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setActiveMenu(activeMenu === menu ? null : menu);
            }}
            style={{
              padding: "2px 6px",
              background: activeMenu === menu ? XP.menuHover : "transparent",
              color: activeMenu === menu ? XP.menuHoverText : "#000",
              border: "none",
              cursor: "default",
              fontFamily: "'Tahoma', sans-serif",
              fontSize: "11px",
              borderRadius: "2px",
              outline: "none",
              userSelect: "none",
            }}
            onMouseEnter={(e) => {
              if (activeMenu && activeMenu !== menu) setActiveMenu(menu);
              e.currentTarget.style.background = XP.menuHover;
              e.currentTarget.style.color = XP.menuHoverText;
            }}
            onMouseLeave={(e) => {
              if (activeMenu !== menu) {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.color = "#000";
              }
            }}
          >
            {menu}
          </button>

          {activeMenu === menu && (
            <div
              style={{
                position: "absolute",
                left: 0,
                top: "100%",
                marginTop: "1px",
                background: XP.menuBar,
                border: `1px solid ${XP.menuBarBorder}`,
                boxShadow: "2px 2px 5px rgba(0,0,0,0.3)",
                minWidth: "160px",
                padding: "2px 0",
                zIndex: 9999,
                fontFamily: "'Tahoma', sans-serif",
                fontSize: "11px",
              }}
              onClick={(e) => e.stopPropagation()}
            >
              {menuItems[menu].map((item, i) =>
                item.label === "Separator" ? (
                  <div
                    key={i}
                    style={{
                      height: "1px",
                      background: XP.separatorColor,
                      margin: "3px 4px",
                      borderTop: "1px solid #fff",
                    }}
                  />
                ) : (
                  <button
                    key={i}
                    disabled={item.disabled}
                    onClick={() => {
                      if (!item.disabled) {
                        item.action?.();
                        setActiveMenu(null);
                      }
                    }}
                    style={{
                      display: "block",
                      width: "100%",
                      textAlign: "left",
                      padding: "3px 20px 3px 24px",
                      background: "transparent",
                      color: item.disabled ? XP.disabledText : "#000",
                      border: "none",
                      cursor: item.disabled ? "default" : "default",
                      fontFamily: "'Tahoma', sans-serif",
                      fontSize: "11px",
                      outline: "none",
                      userSelect: "none",
                    }}
                    onMouseEnter={(e) => {
                      if (!item.disabled) {
                        e.currentTarget.style.background = XP.menuHover;
                        e.currentTarget.style.color = XP.menuHoverText;
                      }
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = "transparent";
                      e.currentTarget.style.color = item.disabled
                        ? XP.disabledText
                        : "#000";
                    }}
                  >
                    {item.label}
                  </button>
                ),
              )}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

// ─── Desktop ─────────────────────────────────────────────────────────────────
export const Desktop = ({ user, onLogout, onUpdateUser }) => {
  const [windows, setWindows] = useState([]);
  const [files, setFiles] = useState([]);
  const [isStartOpen, setIsStartOpen] = useState(false);
  const [nextZIndex, setNextZIndex] = useState(100);
  const [clippyChat, setClippyChat] = useState([]);
  const [clippyInput, setClippyInput] = useState("");
  const [isClippyLoading, setIsClippyLoading] = useState(false);
  const [contextMenu, setContextMenu] = useState(null);

  useEffect(() => {
    fetchFiles();
  }, []);

  const handleContextMenu = (e) => {
    e.preventDefault();
    setContextMenu({ x: e.clientX, y: e.clientY });
  };

  const handleWallpaperChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async (event) => {
      const base64 = event.target?.result;
      const res = await fetch("/api/auth/wallpaper", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ wallpaper: base64 }),
      });
      if (res.ok) onUpdateUser({ ...user, wallpaper: base64 });
    };
    reader.readAsDataURL(file);
  };

  const fetchFiles = async () => {
    const res = await fetch("/api/files");
    if (res.ok) setFiles(await res.json());
  };

  const openWindow = (type, fileId) => {
    const id = Math.random().toString(36).substr(2, 9);
    const titleMap = {
      notepad: "Notepad",
      explorer: "My Documents",
      clippy: "Clippy AI",
      settings: "Settings",
      ie: "Internet Explorer",
      minesweeper: "Minesweeper",
      display: "Display Properties",
      "control-panel": "Control Panel",
    };
    const newWindow = {
      id,
      title: fileId
        ? files.find((f) => f.id === fileId)?.name || titleMap[type]
        : titleMap[type],
      type,
      isOpen: true,
      isMinimized: false,
      isMaximized: false,
      zIndex: nextZIndex,
      fileId,
    };
    setWindows([...windows, newWindow]);
    setNextZIndex(nextZIndex + 1);
    if (type === "notepad") {
      setClippyChat((prev) => [
        ...prev,
        {
          role: "clippy",
          text: "It looks like you're writing! Need some tips for your document?",
        },
      ]);
    } else if (type === "explorer") {
      setClippyChat((prev) => [
        ...prev,
        {
          role: "clippy",
          text: "Organizing files? I can help you find where you put things!",
        },
      ]);
    }
  };

  const closeWindow = (id) => setWindows(windows.filter((w) => w.id !== id));

  const toggleMinimize = (id) =>
    setWindows(
      windows.map((w) =>
        w.id === id ? { ...w, isMinimized: !w.isMinimized } : w,
      ),
    );

  const focusWindow = (id) => {
    setWindows((prevWindows) => {
      const activeWindow = prevWindows.find((w) => w.id === id);
      if (!activeWindow) return prevWindows;
      const otherWindows = prevWindows
        .filter((w) => w.id !== id)
        .sort((a, b) => a.zIndex - b.zIndex);
      const updatedWindows = otherWindows.map((w, index) => ({
        ...w,
        zIndex: index + 10,
      }));
      return [
        ...updatedWindows,
        {
          ...activeWindow,
          zIndex: updatedWindows.length + 11,
          isMinimized: false,
        },
      ];
    });
  };

  const handleCreateFile = async (name, type, parentId = null) => {
    const res = await fetch("/api/files", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, content: "", type, parent_id: parentId }),
    });
    if (res.ok) fetchFiles();
  };

  const handleSaveFile = async (id, content) => {
    const file = files.find((f) => f.id === id);
    if (!file) return;
    await fetch(`/api/files/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: file.name, content }),
    });
    fetchFiles();
  };

  const handleRenameFile = async (id, name) => {
    const res = await fetch(`/api/files/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name }),
    });
    if (res.ok) fetchFiles();
  };

  const handleCopyFile = async (id) => {
    await fetch(`/api/files/${id}/copy`, { method: "POST" });
    fetchFiles();
  };

  const handleDeleteFile = async (id) => {
    await fetch(`/api/files/${id}`, { method: "DELETE" });
    fetchFiles();
  };

  const handleClippySubmit = async (e) => {
    e.preventDefault();
    if (!clippyInput.trim() || isClippyLoading) return;
    const userMsg = clippyInput;
    setClippyInput("");
    setClippyChat((prev) => [...prev, { role: "user", text: userMsg }]);
    setIsClippyLoading(true);
    const response = await getClippyResponse(userMsg);
    setClippyChat((prev) => [
      ...prev,
      { role: "clippy", text: response || "" },
    ]);
    setIsClippyLoading(false);
  };

  // Context menu items
  const ctxItems = [
    { label: "Arrange Icons By", sub: true },
    { label: "Refresh" },
    { separator: true },
    { label: "Paste" },
    { label: "Paste Shortcut" },
    { separator: true },
    { label: "New", sub: true },
    { separator: true },
    { label: "Properties", action: () => openWindow("display") },
  ];

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        fontFamily: "'Tahoma', 'MS Sans Serif', sans-serif",
        fontSize: "11px",
        backgroundImage: `url("${user.wallpaper || "https://th.bing.com/th/id/OIP.oieqbS5sMpXqb9yKlD67kwHaEK?w=209&h=150&c=6&o=7&dpr=1.3&pid=1.7&rm=3"}")`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
      onContextMenu={handleContextMenu}
      onClick={() => {
        setContextMenu(null);
      }}
    >
      {/* ── Desktop Context Menu ── */}
      {contextMenu && (
        <div
          style={{
            position: "absolute",
            top: Math.min(contextMenu.y, window.innerHeight - 200),
            left: Math.min(contextMenu.x, window.innerWidth - 160),
            background: XP.menuBar,
            border: `1px solid ${XP.menuBarBorder}`,
            boxShadow: "2px 2px 5px rgba(0,0,0,0.35)",
            zIndex: 99999,
            padding: "2px 0",
            minWidth: "160px",
            fontFamily: "'Tahoma', sans-serif",
            fontSize: "11px",
          }}
          onClick={(e) => e.stopPropagation()}
        >
          {ctxItems.map((item, i) =>
            item.separator ? (
              <div
                key={i}
                style={{
                  height: "1px",
                  background: XP.separatorColor,
                  margin: "3px 4px",
                  borderTop: "1px solid #fff",
                }}
              />
            ) : (
              <button
                key={i}
                onClick={() => {
                  item.action?.();
                  setContextMenu(null);
                }}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  width: "100%",
                  textAlign: "left",
                  padding: "3px 20px 3px 24px",
                  background: "transparent",
                  color: "#000",
                  border: "none",
                  cursor: "default",
                  fontFamily: "'Tahoma', sans-serif",
                  fontSize: "11px",
                  outline: "none",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = XP.menuHover;
                  e.currentTarget.style.color = "#fff";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "transparent";
                  e.currentTarget.style.color = "#000";
                }}
              >
                {item.label}
                {item.sub && (
                  <span style={{ fontSize: "9px", marginLeft: "8px" }}>▶</span>
                )}
              </button>
            ),
          )}
        </div>
      )}

      {/* ── Desktop Icons ── */}
      <div
        style={{
          flex: 1,
          padding: "8px",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, 76px)",
          gridAutoRows: "80px",
          gap: "4px",
          alignContent: "start",
          justifyItems: "start",
          overflow: "hidden",
        }}
      >
        {[
          {
            icon: (
              <img
                src="/pc.png"
                alt="My Computer"
                className="w-9 h-9 object-contain"
              />
            ),
            label: "My Computer",
            onClick: () => openWindow("explorer"),
          },
          {
            icon: (
              <img
                src="/folder.png"
                alt="My Documents"
                className="w-9 h-9 object-contain"
              />
            ),
            label: "My Documents",
            onClick: () => openWindow("explorer"),
          },
          {
            icon: (
              <img
                src="/network_place.png"
                alt="Recycle Bin"
                className="w-9 h-9 object-contain"
              />
            ),
            label: "My Network Places",
            onClick: () => {},
          },
          {
            icon: (
              <img
                src="/recycle_bin.png"
                alt="Recycle Bin"
                className="w-9 h-9 object-contain"
              />
            ),
            label: "Recycle Bin",
            onClick: () => {},
          },
          {
            icon: (
              <img
                src="/explorer.png"
                alt="Internet Explorer"
                className="w-9 h-9 object-contain"
              />
            ),
            label: "Internet Explorer",
            onClick: () => openWindow("ie"),
          },
          {
            icon: (
              <img
                src="/vlc.png"
                alt="VLC Media Player"
                className="w-9 h-9 object-contain"
              />
            ),
            label: "VLC Media Player",
            onClick: () => {},
          },
          {
            icon: (
              <img
                src="/minesweper.png"
                alt="Minesweeper"
                className="w-9 h-9 object-contain"
              />
            ),
            label: "Minesweeper",
            onClick: () => openWindow("minesweeper"),
          },
          {
            icon: (
              <img
                src="/clippy.png"
                alt="clippy"
                className="w-9 h-9 object-contain"
              />
            ),
            label: "Clippy AI",
            onClick: () => openWindow("clippy"),
          },
          {
             icon: (
              <img
                src="/file.png"
                alt="file"
                className="w-9 h-9 object-contain"
              />
            ),
            label: "New Note",
            onClick: () => openWindow("notepad"),
          },
        ].map((item) => (
          <DesktopIcon
            key={item.label}
            icon={item.icon}
            label={item.label}
            onDoubleClick={item.onClick}
          />
        ))}
      </div>

      {/* ── Windows ── */}
      {windows.map(
        (win) =>
          !win.isMinimized && (
            <Window
              key={win.id}
              title={win.title}
              onClose={() => closeWindow(win.id)}
              onMinimize={() => toggleMinimize(win.id)}
              onMaximize={() => {}}
              isActive={win.zIndex === nextZIndex - 1}
              zIndex={win.zIndex}
              onClick={() => focusWindow(win.id)}
            >
              {win.type === "notepad" && (
                <NotepadContent
                  fileId={win.fileId}
                  files={files}
                  onSave={handleSaveFile}
                  onClose={() => closeWindow(win.id)}
                />
              )}
              {win.type === "explorer" && (
                <ExplorerContent
                  files={files}
                  onOpenFile={(id) => openWindow("notepad", id)}
                  onCreateFile={handleCreateFile}
                  onDeleteFile={handleDeleteFile}
                  onRenameFile={handleRenameFile}
                  onMoveFile={async (id, pid) => {
                    await fetch(`/api/files/${id}`, {
                      method: "PUT",
                      headers: { "Content-Type": "application/json" },
                      body: JSON.stringify({ parent_id: pid }),
                    });
                    fetchFiles();
                  }}
                  onCopyFile={handleCopyFile}
                  onRefresh={fetchFiles}
                  onClose={() => closeWindow(win.id)}
                />
              )}
              {win.type === "clippy" && (
                <ClippyContent
                  chat={clippyChat}
                  input={clippyInput}
                  setInput={setClippyInput}
                  onSubmit={handleClippySubmit}
                  isLoading={isClippyLoading}
                />
              )}
              {win.type === "ie" && <InternetExplorer />}
              {win.type === "minesweeper" && (
                <Minesweeper onWin={(s) => alert(`You won in ${s} seconds!`)} />
              )}
              {win.type === "control-panel" && (
                <ControlPanelContent onOpenApp={openWindow} />
              )}
              {win.type === "display" && (
                <DisplayContent
                  user={user}
                  onClose={() => closeWindow(win.id)}
                  onWallpaperChange={handleWallpaperChange}
                />
              )}
            </Window>
          ),
      )}

      {/* ── Start Menu & Taskbar ── */}
      <StartMenu
        isOpen={isStartOpen}
        onClose={() => setIsStartOpen(false)}
        onLogout={onLogout}
        onOpenApp={openWindow}
        username={user.username}
      />
      <Taskbar
        onStartClick={() => setIsStartOpen(!isStartOpen)}
        windows={windows}
        onWindowClick={focusWindow}
        activeWindowId={
          windows.find((w) => w.zIndex === nextZIndex - 1)?.id || null
        }
      />
    </div>
  );
};

// ─── Desktop Icon ─────────────────────────────────────────────────────────────
const DesktopIcon = ({ icon, label, onDoubleClick }) => {
  const [selected, setSelected] = useState(false);

  return (
    <div
      onDoubleClick={() => {
        onDoubleClick();
        setSelected(false);
      }}
      onClick={(e) => {
        e.stopPropagation();
        setSelected(true);
      }}
      onContextMenu={(e) => e.stopPropagation()}
      style={{
        width: "72px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "4px",
        padding: "4px",
        borderRadius: "2px",
        cursor: "default",
        userSelect: "none",
        background: selected ? "rgba(49,106,197,0.4)" : "transparent",
        border: selected
          ? "1px dotted rgba(255,255,255,0.8)"
          : "1px solid transparent",
      }}
    >
      <div
        style={{
          filter: selected
            ? "brightness(0.7) sepia(1) hue-rotate(180deg) saturate(4)"
            : "drop-shadow(1px 2px 3px rgba(0,0,0,0.5))",
        }}
      >
        {icon}
      </div>
      <span
        style={{
          color: "#ffffff",
          fontSize: "11px",
          textAlign: "center",
          lineHeight: "1.3",
          textShadow: "1px 1px 2px rgba(0,0,0,0.9), 0 0 4px rgba(0,0,0,0.7)",
          background: selected ? "#316ac5" : "transparent",
          padding: "0 2px",
          maxWidth: "68px",
          wordBreak: "break-word",
          display: "-webkit-box",
          WebkitLineClamp: 2,
          WebkitBoxOrient: "vertical",
          overflow: "hidden",
          fontFamily: "'Tahoma', sans-serif",
        }}
      >
        {label}
      </span>
    </div>
  );
};

// ─── Notepad Content ──────────────────────────────────────────────────────────
const NotepadContent = memo(({ fileId, files, onSave, onClose }) => {
  const file = fileId ? files.find((f) => f.id === fileId) : null;
  const [content, setContent] = useState(file?.content || "");
  const [isDirty, setIsDirty] = useState(false);
  const [activeMenu, setActiveMenu] = useState(null);
  const textareaRef = useRef(null);
  const [history, setHistory] = useState([file?.content || ""]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.ctrlKey && e.key === "s") {
        e.preventDefault();
        handleSave();
      }
      if (e.ctrlKey && e.key === "z") {
        e.preventDefault();
        handleUndo();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [content, fileId, history]);

  useEffect(() => {
    setIsDirty(file ? file.content !== content : content.length > 0);
  }, [content, file]);

  const handleUndo = () => {
    if (history.length > 1) {
      const newHistory = [...history];
      newHistory.pop();
      setContent(newHistory[newHistory.length - 1]);
      setHistory(newHistory);
    }
  };

  const addToHistory = (newContent) => {
    if (newContent !== history[history.length - 1]) {
      setHistory((prev) => [...prev.slice(-19), newContent]);
    }
  };

  const handleContentChange = (newVal) => {
    setContent(newVal);
    addToHistory(newVal);
  };

  const handleEditAction = async (action) => {
    const el = textareaRef.current;
    if (!el) return;
    const start = el.selectionStart;
    const end = el.selectionEnd;
    const selectedText = content.substring(start, end);
    switch (action) {
      case "Undo":
        handleUndo();
        break;
      case "Cut":
        if (selectedText) {
          await navigator.clipboard.writeText(selectedText);
          const nc = content.substring(0, start) + content.substring(end);
          handleContentChange(nc);
          setTimeout(() => {
            el.focus();
            el.setSelectionRange(start, start);
          }, 0);
        }
        break;
      case "Copy":
        if (selectedText) await navigator.clipboard.writeText(selectedText);
        break;
      case "Paste":
        try {
          const text = await navigator.clipboard.readText();
          const nc =
            content.substring(0, start) + text + content.substring(end);
          handleContentChange(nc);
          setTimeout(() => {
            el.focus();
            el.setSelectionRange(start + text.length, start + text.length);
          }, 0);
        } catch (err) {
          console.error("Clipboard denied", err);
        }
        break;
      case "Delete":
        if (start !== end) {
          const nc = content.substring(0, start) + content.substring(end);
          handleContentChange(nc);
          setTimeout(() => {
            el.focus();
            el.setSelectionRange(start, start);
          }, 0);
        }
        break;
      case "Select All":
        el.focus();
        el.select();
        break;
      case "Time/Date":
        const now = new Date().toLocaleString();
        const nc2 = content.substring(0, start) + now + content.substring(end);
        handleContentChange(nc2);
        setTimeout(() => {
          el.focus();
          el.setSelectionRange(start + now.length, start + now.length);
        }, 0);
        break;
    }
  };

  const handleSave = () => {
    if (fileId) {
      onSave(fileId, content);
      setIsDirty(false);
    }
  };

  const handleClose = () => {
    if (
      isDirty &&
      confirm(
        "Do you want to save changes to " + (file?.name || "Untitled") + "?",
      )
    )
      handleSave();
    onClose();
  };

  const handleOpen = () => {
    const textFiles = files.filter(
      (f) => f.type === "file" && f.name.toLowerCase().endsWith(".txt"),
    );
    if (!textFiles.length) {
      alert("No text files found.");
      return;
    }
    const fileList = textFiles.map((f) => `${f.id}: ${f.name}`).join("\n");
    const idStr = prompt(`Enter the ID of the file to open:\n\n${fileList}`);
    if (idStr) {
      const id = parseInt(idStr);
      const targetFile = textFiles.find((f) => f.id === id);
      if (targetFile) {
        if (isDirty && confirm("Save changes to current file first?"))
          handleSave();
        setContent(targetFile.content || "");
        setIsDirty(false);
        setHistory([targetFile.content || ""]);
        alert(
          `Opened ${targetFile.name}. Note: This view is temporary unless you save.`,
        );
      } else alert("Invalid File ID.");
    }
  };

  const menuItems = {
    File: [
      {
        label: "New",
        action: () => {
          handleContentChange("");
          setIsDirty(false);
        },
      },
      { label: "Open...", action: handleOpen },
      { label: "Save", action: handleSave, disabled: !fileId },
      { label: "Save As...", disabled: true },
      { label: "Separator" },
      { label: "Page Setup...", disabled: true },
      { label: "Print...", disabled: true },
      { label: "Separator" },
      { label: "Exit", action: handleClose },
    ],
    Edit: [
      {
        label: "Undo",
        action: () => handleEditAction("Undo"),
        disabled: history.length <= 1,
      },
      { label: "Separator" },
      { label: "Cut", action: () => handleEditAction("Cut") },
      { label: "Copy", action: () => handleEditAction("Copy") },
      { label: "Paste", action: () => handleEditAction("Paste") },
      { label: "Delete", action: () => handleEditAction("Delete") },
      { label: "Separator" },
      { label: "Find...", disabled: true },
      { label: "Find Next", disabled: true },
      { label: "Replace...", disabled: true },
      { label: "Go To...", disabled: true },
      { label: "Separator" },
      { label: "Select All", action: () => handleEditAction("Select All") },
      { label: "Time/Date", action: () => handleEditAction("Time/Date") },
    ],
    Format: [
      { label: "Word Wrap", disabled: true },
      { label: "Font...", disabled: true },
    ],
    View: [{ label: "Status Bar", disabled: true }],
    Help: [
      { label: "Help Topics", action: () => alert("Notepad Help: Just type!") },
      {
        label: "About Notepad",
        action: () => alert("Notepad\nWindows XP Web Edition"),
      },
    ],
  };

  return (
    <div
      style={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        background: "#fff",
        userSelect: "none",
      }}
      onClick={() => setActiveMenu(null)}
    >
      <XPMenuBar
        menuItems={menuItems}
        activeMenu={activeMenu}
        setActiveMenu={setActiveMenu}
      />
      <textarea
        ref={textareaRef}
        value={content}
        onChange={(e) => handleContentChange(e.target.value)}
        style={{
          flex: 1,
          padding: "4px",
          outline: "none",
          fontFamily: "'Lucida Console', 'Courier New', monospace",
          fontSize: "12px",
          lineHeight: "1.5",
          resize: "none",
          border: "none",
          background: "#fff",
          color: "#000",
          userSelect: "text",
        }}
        spellCheck={false}
        onClick={(e) => e.stopPropagation()}
      />
      {/* Status bar */}
      <div
        style={{
          background: XP.statusBarBg,
          borderTop: `1px solid ${XP.menuBarBorder}`,
          padding: "1px 4px",
          fontSize: "11px",
          fontFamily: "'Tahoma', sans-serif",
          display: "flex",
          alignItems: "center",
          gap: "8px",
          flexShrink: 0,
        }}
      >
        <span
          style={{
            borderRight: `1px solid ${XP.menuBarBorder}`,
            paddingRight: "8px",
          }}
        >
          {isDirty ? "Modified" : "Ready"}
        </span>
        <span>{content.length} characters</span>
      </div>
    </div>
  );
});

// ─── Explorer Content ─────────────────────────────────────────────────────────
const ExplorerContent = ({
  files,
  onOpenFile,
  onCreateFile,
  onDeleteFile,
  onRenameFile,
  onMoveFile,
  onCopyFile,
  onRefresh,
  onClose,
}) => {
  const [currentDir, setCurrentDir] = useState(null);
  const [selectedId, setSelectedId] = useState(null);
  const [renamingId, setRenamingId] = useState(null);
  const [tempName, setTempName] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeMenu, setActiveMenu] = useState(null);
  const [draggedId, setDraggedId] = useState(null);

  const startRename = (id, currentName) => {
    setRenamingId(id);
    setTempName(currentName);
  };
  const submitRename = () => {
    if (renamingId !== null && tempName.trim())
      onRenameFile(renamingId, tempName.trim());
    setRenamingId(null);
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "F2" && selectedId !== null) {
        e.preventDefault();
        const file = files.find((f) => f.id === selectedId);
        if (file) startRename(selectedId, file.name);
      }
      if (e.key === "Delete" && selectedId !== null && renamingId === null)
        onDeleteFile(selectedId);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedId, files, renamingId]);

  const handleDragStart = (e, id) => {
    setDraggedId(id);
    e.dataTransfer.setData("text/plain", id.toString());
    e.dataTransfer.effectAllowed = "move";
  };
  const handleDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
  };
  const handleDrop = (e, targetParentId) => {
    e.preventDefault();
    const id = parseInt(e.dataTransfer.getData("text/plain"));
    if (!isNaN(id) && id !== targetParentId) onMoveFile(id, targetParentId);
    setDraggedId(null);
  };

  const getFileIcon = (file, size = 28) => {
    const selected = selectedId === file.id;
    const c = selected ? "#fff" : undefined;
    if (file.type === "folder")
      return <Folder color={c || "#f5c842"} size={size} />;
    const name = file.name.toLowerCase();
    if (
      name.endsWith(".txt") ||
      name.endsWith(".doc") ||
      name.endsWith(".docx")
    )
      return <FileText color={c || "#4a9eff"} size={size} />;
    if (
      [".js", ".ts", ".tsx", ".html", ".css", ".json"].some((ext) =>
        name.endsWith(ext),
      )
    )
      return <FileCode color={c || "#3cb371"} size={size} />;
    if (
      [".jpg", ".jpeg", ".png", ".gif", ".svg"].some((ext) =>
        name.endsWith(ext),
      )
    )
      return <ImageIcon color={c || "#9b59b6"} size={size} />;
    if ([".mp3", ".wav", ".ogg"].some((ext) => name.endsWith(ext)))
      return <Music color={c || "#e91e63"} size={size} />;
    if ([".mp4", ".webm", ".mov"].some((ext) => name.endsWith(ext)))
      return <Video color={c || "#e53935"} size={size} />;
    if ([".exe", ".bat", ".sh"].some((ext) => name.endsWith(ext)))
      return <FileDigit color={c || "#607d8b"} size={size} />;
    if (
      [".zip", ".rar", ".7z", ".tar", ".gz"].some((ext) => name.endsWith(ext))
    )
      return <Archive color={c || "#e65100"} size={size} />;
    return <FileText color={c || "#90caf9"} size={size} />;
  };

  const currentFiles = files.filter((f) => {
    if (searchQuery)
      return f.name.toLowerCase().includes(searchQuery.toLowerCase());
    return f.parent_id === currentDir;
  });

  const breadcrumbs = [];
  let tempDir = currentDir;
  while (tempDir !== null) {
    const dir = files.find((f) => f.id === tempDir);
    if (dir) {
      breadcrumbs.unshift(dir);
      tempDir = dir.parent_id;
    } else break;
  }

  const menuItems = {
    File: [
      {
        label: "New Folder",
        action: () => onCreateFile("New Folder", "folder", currentDir),
      },
      {
        label: "New Text Document",
        action: () => onCreateFile("New Text Document.txt", "file", currentDir),
      },
      { label: "Separator" },
      { label: "Close", action: onClose },
    ],
    Edit: [
      {
        label: "Copy",
        action: () => selectedId && onCopyFile(selectedId),
        disabled: !selectedId,
      },
      {
        label: "Rename",
        action: () => {
          if (selectedId) {
            const f = files.find((f) => f.id === selectedId);
            if (f) startRename(selectedId, f.name);
          }
        },
        disabled: !selectedId,
      },
      {
        label: "Delete",
        action: () => selectedId && onDeleteFile(selectedId),
        disabled: !selectedId,
      },
    ],
    View: [
      { label: "Refresh", action: onRefresh },
      { label: "Icons", disabled: true },
      { label: "List", disabled: true },
    ],
    Favorites: [{ label: "Add to Favorites", disabled: true }],
    Tools: [{ label: "Folder Options", disabled: true }],
    Help: [
      {
        label: "Help Topics",
        action: () => alert("Windows XP Help: Just ask Clippy!"),
      },
      {
        label: "About Windows",
        action: () => alert("Windows XP Web Edition\nVersion 2026"),
      },
    ],
  };

  const addressPath =
    "C:\\Documents" +
    (searchQuery
      ? `\\Search Results: ${searchQuery}`
      : breadcrumbs.map((b) => `\\${b.name}`).join(""));

  return (
    <div
      style={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        background: "#fff",
        userSelect: "none",
        fontFamily: "'Tahoma', sans-serif",
      }}
      onClick={() => setActiveMenu(null)}
    >
      {/* Menu Bar */}
      <XPMenuBar
        menuItems={menuItems}
        activeMenu={activeMenu}
        setActiveMenu={setActiveMenu}
      />

      {/* Toolbar */}
      <div
        style={{
          background: XP.toolbarBg,
          borderBottom: `1px solid ${XP.toolbarBorder}`,
          padding: "3px 4px",
          display: "flex",
          alignItems: "center",
          gap: "2px",
          flexShrink: 0,
          flexWrap: "wrap",
        }}
      >
        <XPButton
          onClick={() => onCreateFile("New Folder", "folder", currentDir)}
        >
          <Folder size={12} color="#f5c842" /> New Folder
        </XPButton>
        <XPButton
          onClick={() =>
            onCreateFile("New Text Document.txt", "file", currentDir)
          }
        >
          <FileText size={12} color="#4a9eff" /> New File
        </XPButton>
        <XPButton
          onClick={() => {
            const q = prompt("Search for files:");
            if (q !== null) setSearchQuery(q);
          }}
          style={{
            background: searchQuery
              ? "linear-gradient(180deg,#e8f0ff,#d0e0ff)"
              : undefined,
          }}
        >
          <Search size={12} /> {searchQuery ? "Clear Search" : "Search"}
        </XPButton>
        <XPButton onClick={onRefresh}>
          <RefreshCw size={12} /> Refresh
        </XPButton>
        {selectedId !== null && (
          <>
            <div
              style={{
                width: "1px",
                height: "18px",
                background: XP.menuBarBorder,
                margin: "0 2px",
              }}
            />
            <XPButton onClick={() => onCopyFile(selectedId)}>Copy</XPButton>
            <XPButton
              onClick={() => {
                const f = files.find((f) => f.id === selectedId);
                if (f) startRename(selectedId, f.name);
              }}
            >
              Rename
            </XPButton>
            <XPButton onClick={() => onDeleteFile(selectedId)}>
              <Trash2 size={12} color="#cc3333" /> Delete
            </XPButton>
          </>
        )}
      </div>

      {/* Address Bar */}
      <div
        style={{
          background: XP.toolbarBg,
          borderBottom: `1px solid ${XP.toolbarBorder}`,
          padding: "2px 4px",
          display: "flex",
          alignItems: "center",
          gap: "4px",
          fontSize: "11px",
          flexShrink: 0,
        }}
      >
        <XPButton
          onClick={() => {
            setCurrentDir(null);
            setSearchQuery("");
          }}
        >
          Root
        </XPButton>
        <div
          style={{
            flex: 1,
            background: XP.addressBg,
            border: `1px solid ${XP.insetBorder}`,
            borderRadius: "0",
            padding: "1px 4px",
            fontSize: "11px",
            display: "flex",
            alignItems: "center",
            gap: "4px",
            overflow: "hidden",
            height: "20px",
            boxShadow: "inset 1px 1px 2px rgba(0,0,0,0.12)",
          }}
        >
          <Globe size={12} color="#1e90ff" style={{ flexShrink: 0 }} />
          <span
            style={{
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
              color: "#000",
            }}
          >
            {addressPath}
          </span>
        </div>
      </div>

      {/* Body */}
      <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>
        {/* Sidebar */}
        <div
          style={{
            width: "160px",
            flexShrink: 0,
            background: XP.sidebarBg,
            borderRight: `1px solid ${XP.sidebarBorder}`,
            overflowY: "auto",
            padding: "6px 4px",
            display: "flex",
            flexDirection: "column",
            gap: "1px",
          }}
        >
          <div
            style={{
              color: XP.sidebarText,
              fontWeight: "bold",
              fontSize: "10px",
              textTransform: "uppercase",
              marginBottom: "6px",
              padding: "0 4px",
              letterSpacing: "0.5px",
            }}
          >
            Folders
          </div>
          {[
            {
              id: null,
              name: "My Documents",
              icon: <Folder size={13} color="#f5c842" />,
            },
            ...files
              .filter((f) => f.type === "folder")
              .map((f) => ({
                id: f.id,
                name: f.name,
                icon: <Folder size={13} color="#f5c842" />,
                indent: true,
              })),
          ].map((item) => {
            const isActive = currentDir === item.id && !searchQuery;
            return (
              <button
                key={item.id ?? "root"}
                onClick={() => {
                  setCurrentDir(item.id);
                  setSearchQuery("");
                }}
                onDragOver={handleDragOver}
                onDrop={(e) => handleDrop(e, item.id)}
                draggable={item.id !== null}
                onDragStart={
                  item.id !== null
                    ? (e) => handleDragStart(e, item.id)
                    : undefined
                }
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "4px",
                  padding: "2px 4px",
                  paddingLeft: item.indent ? "16px" : "4px",
                  background: isActive ? XP.selectedBg : "transparent",
                  color: isActive ? XP.selectedText : "#000",
                  border: "none",
                  cursor: "default",
                  fontFamily: "'Tahoma', sans-serif",
                  fontSize: "11px",
                  textAlign: "left",
                  width: "100%",
                  borderRadius: "1px",
                  outline: "none",
                }}
                onMouseEnter={(e) => {
                  if (!isActive)
                    e.currentTarget.style.background = "rgba(49,106,197,0.15)";
                }}
                onMouseLeave={(e) => {
                  if (!isActive)
                    e.currentTarget.style.background = "transparent";
                }}
              >
                {item.icon} {item.name}
              </button>
            );
          })}
        </div>

        {/* File Grid */}
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
          }}
        >
          <div
            onClick={() => setSelectedId(null)}
            onDragOver={handleDragOver}
            onDrop={(e) => handleDrop(e, currentDir)}
            style={{
              flex: 1,
              padding: "8px",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, 80px)",
              gap: "4px",
              alignContent: "start",
              overflowY: "auto",
              background: "#fff",
            }}
          >
            {currentFiles.length === 0 && (
              <div
                style={{
                  gridColumn: "1/-1",
                  textAlign: "center",
                  padding: "32px",
                  color: "#888",
                  fontStyle: "italic",
                  fontSize: "11px",
                }}
              >
                {searchQuery ? "No files found." : "This folder is empty."}
              </div>
            )}
            {currentFiles.map((file) => {
              const isSelected = selectedId === file.id;
              return (
                <div
                  key={file.id}
                  draggable
                  onDragStart={(e) => handleDragStart(e, file.id)}
                  onDragOver={(e) =>
                    file.type === "folder" ? handleDragOver(e) : null
                  }
                  onDrop={(e) =>
                    file.type === "folder" ? handleDrop(e, file.id) : null
                  }
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedId(file.id);
                  }}
                  onDoubleClick={() => {
                    if (file.type === "folder") {
                      setCurrentDir(file.id);
                      setSearchQuery("");
                    } else onOpenFile(file.id);
                  }}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: "3px",
                    padding: "4px",
                    background: isSelected ? XP.selectedBg : "transparent",
                    color: isSelected ? XP.selectedText : "#000",
                    border: isSelected
                      ? "1px dotted rgba(255,255,255,0.6)"
                      : "1px solid transparent",
                    cursor: "default",
                    borderRadius: "2px",
                    opacity: draggedId === file.id ? 0.5 : 1,
                    userSelect: "none",
                    width: "76px",
                  }}
                  onMouseEnter={(e) => {
                    if (!isSelected)
                      e.currentTarget.style.background = "#dce8fb";
                  }}
                  onMouseLeave={(e) => {
                    if (!isSelected)
                      e.currentTarget.style.background = "transparent";
                  }}
                >
                  {getFileIcon(file, 28)}
                  {renamingId === file.id ? (
                    <input
                      autoFocus
                      value={tempName}
                      onChange={(e) => setTempName(e.target.value)}
                      onBlur={submitRename}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") submitRename();
                        if (e.key === "Escape") setRenamingId(null);
                      }}
                      style={{
                        fontSize: "10px",
                        textAlign: "center",
                        width: "100%",
                        background: "#fff",
                        color: "#000",
                        border: "1px solid #316ac5",
                        outline: "none",
                        padding: "0 2px",
                        fontFamily: "'Tahoma', sans-serif",
                      }}
                      onClick={(e) => e.stopPropagation()}
                    />
                  ) : (
                    <span
                      style={{
                        fontSize: "10px",
                        textAlign: "center",
                        wordBreak: "break-word",
                        lineHeight: "1.3",
                        maxWidth: "72px",
                        display: "-webkit-box",
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: "vertical",
                        overflow: "hidden",
                        fontFamily: "'Tahoma', sans-serif",
                      }}
                    >
                      {file.name}
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          {/* Status bar */}
          <div
            style={{
              background: XP.statusBarBg,
              borderTop: `1px solid ${XP.menuBarBorder}`,
              padding: "1px 6px",
              fontSize: "11px",
              fontFamily: "'Tahoma', sans-serif",
              display: "flex",
              alignItems: "center",
              gap: "12px",
              flexShrink: 0,
            }}
          >
            <span
              style={{
                borderRight: `1px solid ${XP.menuBarBorder}`,
                paddingRight: "8px",
              }}
            >
              {currentFiles.length} object{currentFiles.length !== 1 ? "s" : ""}
            </span>
            {selectedId && (
              <span>{files.find((f) => f.id === selectedId)?.name}</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// ─── Clippy Content ───────────────────────────────────────────────────────────
const ClippyContent = ({ chat, input, setInput, onSubmit, isLoading }) => {
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chat]);

  return (
    <div
      style={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        background: XP.clippyYellow,
        fontFamily: "'Tahoma', sans-serif",
        fontSize: "11px",
      }}
    >
      {/* Clippy header */}
      <div
        style={{
          display: "flex",
          alignItems: "flex-start",
          gap: "12px",
          padding: "10px 12px",
          borderBottom: `1px solid ${XP.menuBarBorder}`,
          background: "linear-gradient(180deg, #fffff5 0%, #ffffd0 100%)",
        }}
      >
        <div style={{ flexShrink: 0, animation: "bounce 1s infinite" }}>
          <img
            src="https://upload.wikimedia.org/wikipedia/en/thumb/7/70/Clippy.png/150px-Clippy.png"
            alt="Clippy"
            style={{ width: "52px", height: "52px", objectFit: "contain" }}
          />
        </div>
        <div
          style={{
            background: "#fff",
            border: "2px solid #000",
            borderRadius: "8px",
            padding: "8px 10px",
            position: "relative",
            boxShadow: "2px 2px 4px rgba(0,0,0,0.15)",
          }}
        >
          <div
            style={{
              position: "absolute",
              left: "-8px",
              top: "12px",
              width: "12px",
              height: "12px",
              background: "#fff",
              borderLeft: "2px solid #000",
              borderBottom: "2px solid #000",
              transform: "rotate(45deg)",
            }}
          />
          <p style={{ fontSize: "11px", margin: 0, lineHeight: "1.4" }}>
            Hi! I'm Clippy. How can I help you today?
          </p>
        </div>
      </div>

      {/* Chat messages */}
      <div
        style={{
          flex: 1,
          overflowY: "auto",
          padding: "8px",
          display: "flex",
          flexDirection: "column",
          gap: "6px",
        }}
      >
        {chat.map((msg, i) => (
          <div
            key={i}
            style={{
              padding: "6px 8px",
              borderRadius: "4px",
              fontSize: "11px",
              lineHeight: "1.4",
              maxWidth: "90%",
              alignSelf: msg.role === "user" ? "flex-end" : "flex-start",
              background:
                msg.role === "user"
                  ? "linear-gradient(180deg, #e3eeff, #c8d8ff)"
                  : "#fff",
              border:
                msg.role === "user"
                  ? "1px solid #7aa7f0"
                  : `1px solid ${XP.menuBarBorder}`,
              boxShadow: "1px 1px 2px rgba(0,0,0,0.1)",
            }}
          >
            <span style={{ fontWeight: "bold", marginRight: "4px" }}>
              {msg.role === "user" ? "You:" : "Clippy:"}
            </span>
            {msg.text}
          </div>
        ))}
        {isLoading && (
          <div
            style={{
              fontSize: "10px",
              color: "#888",
              fontStyle: "italic",
              padding: "4px",
            }}
          >
            Clippy is thinking...
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      {/* Input */}
      <form
        onSubmit={onSubmit}
        style={{
          display: "flex",
          gap: "4px",
          padding: "6px 8px",
          borderTop: `1px solid ${XP.menuBarBorder}`,
          background: "linear-gradient(180deg, #ffffd8 0%, #ffffc8 100%)",
        }}
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask Clippy something..."
          style={{
            flex: 1,
            padding: "2px 4px",
            border: `1px solid ${XP.insetBorder}`,
            boxShadow: "inset 1px 1px 2px rgba(0,0,0,0.15)",
            fontFamily: "'Tahoma', sans-serif",
            fontSize: "11px",
            outline: "none",
            background: "#fff",
          }}
        />
        <XPButton disabled={isLoading}>Send</XPButton>
      </form>
    </div>
  );
};

// ─── Display Properties Content ───────────────────────────────────────────────
const DisplayContent = ({ user, onClose, onWallpaperChange }) => {
  return (
    <div
      style={{
        height: "100%",
        background: XP.menuBar,
        display: "flex",
        flexDirection: "column",
        fontFamily: "'Tahoma', sans-serif",
        fontSize: "11px",
      }}
    >
      {/* Header */}
      <div
        style={{
          padding: "10px 12px",
          background: "linear-gradient(180deg, #e8f4ff, #d0e8ff)",
          borderBottom: `1px solid ${XP.menuBarBorder}`,
          display: "flex",
          alignItems: "center",
          gap: "12px",
        }}
      >
        <Monitor size={42} color="#1560c8" />
        <div>
          <div style={{ fontWeight: "bold", fontSize: "13px" }}>
            Display Properties
          </div>
          <div style={{ color: "#666", fontSize: "10px" }}>
            Change your desktop background and appearance
          </div>
        </div>
      </div>

      {/* Preview */}
      <div
        style={{
          flex: 1,
          padding: "16px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "16px",
          overflowY: "auto",
        }}
      >
        {/* Monitor preview */}
        <div
          style={{
            width: "220px",
            height: "160px",
            background: "#222",
            borderRadius: "4px",
            border: "6px solid #333",
            boxShadow:
              "0 4px 12px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.1)",
            overflow: "hidden",
            position: "relative",
          }}
        >
          <div
            style={{
              width: "100%",
              height: "100%",
              backgroundImage: `url("${user.wallpaper || "https://upload.wikimedia.org/wikipedia/en/2/27/Bliss_%28Windows_XP%29.png"}")`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />
        </div>
        {/* Monitor stand */}
        <div
          style={{
            width: "60px",
            height: "8px",
            background: "linear-gradient(180deg, #555, #333)",
            borderRadius: "0 0 4px 4px",
            marginTop: "-8px",
          }}
        />

        {/* Controls */}
        <div
          style={{
            width: "100%",
            maxWidth: "300px",
            background: "#fff",
            border: `1px solid ${XP.insetBorder}`,
            boxShadow: "inset 1px 1px 3px rgba(0,0,0,0.1)",
            padding: "10px",
          }}
        >
          <div
            style={{
              marginBottom: "8px",
              fontWeight: "bold",
              fontSize: "11px",
            }}
          >
            Background:
          </div>
          <label
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
              padding: "3px 10px",
              background: XP.buttonFace,
              border: `1px solid ${XP.buttonBorder}`,
              boxShadow: "1px 1px 0 rgba(255,255,255,0.8) inset",
              cursor: "pointer",
              fontSize: "11px",
              fontFamily: "'Tahoma', sans-serif",
            }}
          >
            <Plus size={12} /> Browse...
            <input
              type="file"
              accept="image/*"
              style={{ display: "none" }}
              onChange={onWallpaperChange}
            />
          </label>
        </div>
      </div>

      {/* Buttons */}
      <div
        style={{
          display: "flex",
          justifyContent: "flex-end",
          gap: "6px",
          padding: "8px 10px",
          borderTop: `1px solid ${XP.menuBarBorder}`,
          background: XP.menuBar,
        }}
      >
        <XPButton onClick={onClose}>OK</XPButton>
        <XPButton onClick={onClose}>Cancel</XPButton>
        <XPButton onClick={onClose}>Apply</XPButton>
      </div>
    </div>
  );
};

// ─── Control Panel Content ────────────────────────────────────────────────────
const ControlPanelContent = ({ onOpenApp }) => {
  const items = [
    {
      icon: <Monitor color="#1560c8" size={32} />,
      label: "Display",
      type: "display",
    },
    {
      icon: <UserIcon color="#3cb371" size={32} />,
      label: "User Accounts",
      type: "settings",
    },
    {
      icon: <Shield color="#cc3333" size={32} />,
      label: "Security Center",
      type: null,
    },
    {
      icon: <Volume2 color="#9b59b6" size={32} />,
      label: "Sounds and Audio",
      type: null,
    },
    {
      icon: <MousePointer color="#607d8b" size={32} />,
      label: "Mouse",
      type: null,
    },
    {
      icon: <Keyboard color="#607d8b" size={32} />,
      label: "Keyboard",
      type: null,
    },
    {
      icon: <Clock color="#1e90ff" size={32} />,
      label: "Date and Time",
      type: null,
    },
  ];

  return (
    <div
      style={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        background: "#fff",
        fontFamily: "'Tahoma', sans-serif",
      }}
    >
      {/* Header */}
      <div
        style={{
          background: "linear-gradient(90deg, #2167d4 0%, #4a96ff 100%)",
          padding: "8px 12px",
          display: "flex",
          alignItems: "center",
          gap: "8px",
          flexShrink: 0,
        }}
      >
        <Settings size={18} color="#fff" />
        <span style={{ color: "#fff", fontWeight: "bold", fontSize: "13px" }}>
          Control Panel
        </span>
      </div>

      {/* Two-pane layout */}
      <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>
        {/* Left nav */}
        <div
          style={{
            width: "140px",
            flexShrink: 0,
            background: XP.sidebarBg,
            borderRight: `1px solid ${XP.sidebarBorder}`,
            padding: "8px",
            fontSize: "11px",
          }}
        >
          <div
            style={{
              color: XP.sidebarText,
              fontWeight: "bold",
              fontSize: "10px",
              textTransform: "uppercase",
              marginBottom: "8px",
            }}
          >
            See Also
          </div>
          {["Windows Update", "Help and Support", "Other Places"].map(
            (item) => (
              <div
                key={item}
                style={{
                  color: "#1560c8",
                  textDecoration: "underline",
                  cursor: "pointer",
                  padding: "2px 0",
                  fontSize: "11px",
                }}
              >
                {item}
              </div>
            ),
          )}
        </div>

        {/* Icons grid */}
        <div style={{ flex: 1, padding: "12px", overflowY: "auto" }}>
          <div
            style={{ marginBottom: "12px", fontSize: "11px", color: "#444" }}
          >
            Pick a category to change your computer settings.
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, 110px)",
              gap: "8px",
            }}
          >
            {items.map((item, i) => (
              <button
                key={i}
                onClick={() => item.type && onOpenApp(item.type)}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: "6px",
                  padding: "10px 8px",
                  background: "transparent",
                  border: "1px solid transparent",
                  cursor: item.type ? "pointer" : "default",
                  borderRadius: "2px",
                  fontFamily: "'Tahoma', sans-serif",
                  fontSize: "11px",
                  color: "#000",
                  outline: "none",
                  opacity: item.type ? 1 : 0.6,
                }}
                onMouseEnter={(e) => {
                  if (item.type) {
                    e.currentTarget.style.background = "#dce8fb";
                    e.currentTarget.style.borderColor = "#7aa7f0";
                  }
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "transparent";
                  e.currentTarget.style.borderColor = "transparent";
                }}
              >
                {item.icon}
                <span
                  style={{
                    textAlign: "center",
                    lineHeight: "1.3",
                    color: item.type ? "#1560c8" : "#888",
                  }}
                >
                  {item.label}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Status bar */}
      <div
        style={{
          background: XP.statusBarBg,
          borderTop: `1px solid ${XP.menuBarBorder}`,
          padding: "2px 8px",
          fontSize: "11px",
          color: "#666",
          flexShrink: 0,
        }}
      >
        {items.length} items
      </div>
    </div>
  );
};
