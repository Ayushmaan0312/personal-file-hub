<div align="center">

  <img src="assets/miku-small-logo.png" alt="Personal File Hub Logo" width="100" />

  # Personal File Hub

  **A modern, developer-first private cloud storage and code workspace.**

  [![Live Demo](https://img.shields.io/badge/Live_Demo-GitHub_Pages-36d8db?style=for-the-badge&logo=github)](https://ayushmaan0312.github.io/personal-file-hub/)
  [![React](https://img.shields.io/badge/React_18-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org/)
  [![Vite](https://img.shields.io/badge/Vite_6-646CFF?style=for-the-badge&logo=vite&logoColor=FFD62E)](https://vitejs.dev/)
  [![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
  [![FastAPI](https://img.shields.io/badge/FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com/)
  [![Supabase](https://img.shields.io/badge/Supabase-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)](https://supabase.com/)

</div>

---

## ✦ Overview

**Personal File Hub** is a self-hosted private cloud storage workspace featuring a dark cyberpunk-inspired developer interface (Miku cyan & subtle violet glows). It blends the speed and folder organization of cloud drives with an integrated in-browser **Monaco Code Editor**, real-time multi-format document/media viewers, and reactive authentication.

---

## ✦ Interface Preview

### 1. Dashboard & File Explorer
![Dashboard Preview](preview/dashboard.png)

### 2. Login Screen
![Login Screen](preview/login_page.png)

### 3. Integrated Monaco Code Editor
| Code Editor (with Explorer) | Fullscreen Code Editor |
|---|---|
| ![Editor Preview](preview/editor_preview.png) | ![Full Page Editor](preview/full_page_editor_preview.png) |

### 4. Dedicated Document & Media Viewers
| Image Viewer (with Zoom Controls) | PDF Document Viewer |
|---|---|
| ![Image Preview](preview/image_preview.png) | ![PDF Preview](preview/pdf_preview.png) |

---

## ✦ Key Features

- **Intuitive File & Folder Management**:
  - Recursive folder hierarchy with collapsible tree views and breadcrumb navigation.
  - Upload files with live animated progress bars.
  - Download, rename, move, and copy files across folders.
  - Safe delete confirmations and right-click context menus.
  - Real-time search filter for folders and files.

- **Built-in Monaco Code Editor**:
  - Full-featured code editor powered by VS Code's Monaco engine.
  - Syntax highlighting for 50+ languages (JavaScript, Python, JSON, Markdown, HTML, CSS, C++, etc.).
  - Unsaved change detection with visual indicators and keyboard shortcut (`Ctrl+S` / `Cmd+S`) to save directly back to the cloud.

- **Dedicated Media & Document Viewers**:
  - **Image Viewer**: High-performance image preview with floating zoom controls (Zoom In, Zoom Out, Reset, % indicator).
  - **PDF Viewer**: Native in-browser PDF rendering.
  - **Word Documents (`.docx`)**: Real-time document parsing and display powered by Mammoth.js.
  - **Raw Text / Logs**: Syntax-formatted text view.

- **Fluid Responsive Layout**:
  - Collapsible file explorer with smooth CSS transitions.
  - Smart mobile-first view: Fullscreen explorer when browsing, smoothly switching to full-viewport editor/viewer upon opening a file.
  - Persistent bottom status bar showing sync state, file encoding, language mode, item counts, and system attribution.

- **Authentication & Security**:
  - Secure JWT authentication with bearer tokens.
  - Context-driven reactive authentication state (seamless sign-in with zero manual reloads).
  - Configurable backend storage powered by Supabase Storage & Database.

---

## ✦ Tech Stack

| Layer | Technologies |
|---|---|
| **Frontend Framework** | React 18, Vite 6 |
| **Styling & UI** | Tailwind CSS 3, Lucide React Icons |
| **Code Editor** | `@monaco-editor/react` (Monaco Engine) |
| **Document Engine** | Mammoth.js (DOCX rendering) |
| **Backend API** | FastAPI (Python 3.10+), Uvicorn |
| **Authentication** | OAuth2 Password Bearer / JWT (`python-jose`, `passlib`, `bcrypt`) |
| **Storage & Database** | Supabase (PostgreSQL + S3-compatible Object Storage) |
| **CI/CD & Hosting** | GitHub Pages (Frontend) + Render (Backend API) |

---

## ✦ Project Structure

```text
personal-file-hub/
├── .github/
│   └── workflows/
│       └── deploy.yml          # GitHub Actions automated deployment for GitHub Pages
├── preview/                    # Application UI screenshots
│   ├── dashboard.png
│   ├── editor_preview.png
│   ├── full_page_editor_preview.png
│   ├── image_preview.png
│   ├── login_page.png
│   └── pdf_preview.png
├── backend/
│   ├── auth.py                 # JWT token generation & password verification
│   ├── create_user.py          # Utility script to generate user accounts
│   ├── main.py                 # FastAPI application routes & Supabase client
│   ├── requirements.txt        # Python backend dependencies
│   └── .env.example            # Backend environment template
├── frontend/
│   ├── public/                 # Static assets (favicons, logos)
│   ├── src/
│   │   ├── assets/             # Brand logos and images
│   │   ├── components/         # Modular React components
│   │   │   ├── Breadcrumbs/    # Path navigation
│   │   │   ├── Editor/         # Monaco code editor integration
│   │   │   ├── EmptyState/     # Dashboard welcome & hint cards
│   │   │   ├── FileList/       # File rows and interactions
│   │   │   ├── FilePreview/    # Image, PDF, DOCX, and text previewers
│   │   │   ├── FileTree/       # Recursive folder tree
│   │   │   ├── Header/         # Top navigation bar & upload controls
│   │   │   ├── Layout/         # Context menu & Status bar
│   │   │   ├── Modals/         # Create, Rename, Move/Copy, Delete dialogs
│   │   │   ├── Sidebar/        # Collapsible Explorer sidebar & storage meter
│   │   │   ├── Toasts/         # Toast notification system
│   │   │   └── Toolbar/        # File action bar with mobile back button
│   │   ├── hooks/              # Custom hooks (useAuth, useFiles, useFolders)
│   │   ├── pages/              # Login, Dashboard, Editor views
│   │   ├── services/           # Axios/Fetch API wrappers (auth, files)
│   │   └── utils/              # File type detection & icon mappings
│   ├── package.json
│   ├── tailwind.config.js
│   └── vite.config.js
├── assets/                     # Production compiled assets for static hosting
├── index.html                  # Root entry point
└── dashboard.html              # Legacy redirect to index.html
```

---

## ✦ Keyboard Shortcuts (In-Editor)

| Shortcut | Action |
|---|---|
| `Ctrl + S` / `Cmd + S` | Save active file to cloud |
| `Ctrl + F` / `Cmd + F` | Search within open file |
| `Ctrl + /` / `Cmd + /` | Toggle line comment |
| `Alt + Up / Down` | Move current line up / down |

---

## ✦ Author & Credits

Created by **[Ayushmaan](https://github.com/Ayushmaan0312)**

- Design Theme: Dark Cyberpunk / Miku Cyan (`#36d8db`) & Violet
- Icons: [Lucide](https://lucide.dev/)
- Editor: [Monaco Editor](https://microsoft.github.io/monaco-editor/)
