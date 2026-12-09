/* ==========================================================================
   GÜNAY DESIGN STUDIO — app.js
   Pure Vanilla JavaScript (ES6+) · Zero External Dependencies
   ========================================================================== */

(function () {
  "use strict";

  /* ------------------------------------------------------------------------
     1. SABİTLƏR VƏ STORAGE AÇARLARI
     ------------------------------------------------------------------------ */
  const STORAGE_KEYS = {
    PROJECTS: "gunay_design_studio_projects_v1",
    ASSETS: "gunay_design_studio_assets_v1",
    SETTINGS: "gunay_design_studio_settings_v1"
  };

  const MAX_HISTORY = 40;

  const COMPONENT_CATALOG = [
    {
      category: "Əsas Elementlər (Basic)",
      items: [
        { key: "button", label: "Button", desc: "Əsas düymə", w: 160, h: 46, bg: "#6366f1", color: "#ffffff", radius: 10, text: "Başla", fontSize: 14, fontWeight: "600", textAlign: "center", padding: 12 },
        { key: "text", label: "Text", desc: "Sadə mətn", w: 200, h: 36, bg: "transparent", color: "#0f172a", radius: 4, text: "İnterfeys mətni", fontSize: 15, fontWeight: "400", textAlign: "left", padding: 4 },
        { key: "heading", label: "Heading", desc: "Böyük başlıq", w: 360, h: 56, bg: "transparent", color: "#0f172a", radius: 4, text: "Əsas Səhifə Başlığı", fontSize: 32, fontWeight: "800", textAlign: "left", padding: 4 },
        { key: "paragraph", label: "Paragraph", desc: "Açıqlama mətni", w: 380, h: 88, bg: "transparent", color: "#475569", radius: 4, text: "Texniki rəsm əsasında hazırlanmış veb-interfeys maketinin izahlı təsvir mətni.", fontSize: 14, fontWeight: "400", textAlign: "left", padding: 6 },
        { key: "divider", label: "Divider", desc: "Ayırıcı xətt", w: 320, h: 4, bg: "#cbd5e1", color: "#cbd5e1", radius: 2, text: "", fontSize: 12, fontWeight: "400", textAlign: "left", padding: 0 },
        { key: "icon", label: "Icon", desc: "İkon bloku", w: 48, h: 48, bg: "#eef2ff", color: "#4f46e5", radius: 12, text: "✦", fontSize: 22, fontWeight: "700", textAlign: "center", padding: 4 },
        { key: "imageBox", label: "Image", desc: "Şəkil yeri", w: 280, h: 180, bg: "#e2e8f0", color: "#475569", radius: 12, text: "Şəkil Sahəsi (16:10)", fontSize: 13, fontWeight: "600", textAlign: "center", padding: 12 }
      ]
    },
    {
      category: "Naviqasiya (Navigation)",
      items: [
        { key: "navbar", label: "Navbar", desc: "Üst menyu", w: 1200, h: 68, bg: "#ffffff", color: "#0f172a", borderColor: "#e2e8f0", borderWidth: 1, radius: 12, text: "Günay Studio", fontSize: 15, fontWeight: "700", textAlign: "left", padding: 14 },
        { key: "sidebar", label: "Sidebar", desc: "Yan menyu", w: 240, h: 520, bg: "#0f172a", color: "#f8fafc", radius: 12, text: "Panel Menyusu", fontSize: 13, fontWeight: "600", textAlign: "left", padding: 16 },
        { key: "breadcrumb", label: "Breadcrumb", desc: "Naviqasiya yolu", w: 320, h: 36, bg: "#f8fafc", color: "#475569", borderColor: "#e2e8f0", borderWidth: 1, radius: 8, text: "Ana səhifə  /  Layihələr  /  Maket", fontSize: 12, fontWeight: "500", textAlign: "left", padding: 8 },
        { key: "tabs", label: "Tabs", desc: "Tab keçidləri", w: 360, h: 44, bg: "#f1f5f9", color: "#0f172a", radius: 10, text: "Ümumi|Dizayn|Kod", fontSize: 13, fontWeight: "600", textAlign: "center", padding: 4 },
        { key: "bottomNav", label: "Bottom Nav", desc: "Mobil alt menyu", w: 360, h: 60, bg: "#ffffff", color: "#0f172a", borderColor: "#e2e8f0", borderWidth: 1, radius: 14, text: "Ana|Axtar|Sevimli|Profil", fontSize: 12, fontWeight: "600", textAlign: "center", padding: 8 }
      ]
    },
    {
      category: "Konteynerlər (Containers)",
      items: [
        { key: "card", label: "Card", desc: "Məlumat kartı", w: 300, h: 180, bg: "#ffffff", color: "#0f172a", borderColor: "#e2e8f0", borderWidth: 1, radius: 14, text: "Kart Başlığı|Komponentin qısa təsviri və əsas detalları burada yer alır.", fontSize: 14, fontWeight: "600", textAlign: "left", padding: 18 },
        { key: "container", label: "Container", desc: "Ümumi blok", w: 460, h: 260, bg: "#f8fafc", color: "#475569", borderColor: "#cbd5e1", borderWidth: 1, radius: 12, text: "Konteyner Sahəsi", fontSize: 13, fontWeight: "500", textAlign: "left", padding: 16 },
        { key: "gridBox", label: "Grid", desc: "3 sütunlu qrid", w: 480, h: 160, bg: "#ffffff", color: "#475569", borderColor: "#cbd5e1", borderWidth: 1, radius: 12, text: "Grid Konteyner", fontSize: 12, fontWeight: "500", textAlign: "center", padding: 12 },
        { key: "flexBox", label: "Flex Container", desc: "Üfüqi flex", w: 460, h: 110, bg: "#ffffff", color: "#475569", borderColor: "#cbd5e1", borderWidth: 1, radius: 12, text: "Flex Konteyner", fontSize: 12, fontWeight: "500", textAlign: "center", padding: 12 },
        { key: "section", label: "Section", desc: "Səhifə bölməsi", w: 960, h: 320, bg: "#f8fafc", color: "#0f172a", borderColor: "#e2e8f0", borderWidth: 1, radius: 16, text: "Bölmə (Section)", fontSize: 18, fontWeight: "700", textAlign: "left", padding: 24 },
        { key: "modal", label: "Modal", desc: "Dialoq pəncərəsi", w: 420, h: 260, bg: "#ffffff", color: "#0f172a", borderColor: "#cbd5e1", borderWidth: 1, radius: 16, text: "Təsdiq Pəncərəsi|Bu əməliyyatı davam etdirmək istədiyinizə əminsiniz?", fontSize: 14, fontWeight: "600", textAlign: "left", padding: 22 },
        { key: "widget", label: "Widget", desc: "Köməkçi vidcet", w: 260, h: 150, bg: "#eef2ff", color: "#312e81", borderColor: "#c7d2fe", borderWidth: 1, radius: 14, text: "Aktiv Vidcet|Canlı vəziyyət göstəricisi", fontSize: 13, fontWeight: "600", textAlign: "left", padding: 16 }
      ]
    },
    {
      category: "Formalar (Forms)",
      items: [
        { key: "input", label: "Input", desc: "Mətn sahəsi", w: 280, h: 44, bg: "#ffffff", color: "#64748b", borderColor: "#cbd5e1", borderWidth: 1, radius: 8, text: "E-poçt ünvanınızı daxil edin...", fontSize: 13, fontWeight: "400", textAlign: "left", padding: 12 },
        { key: "searchBar", label: "Search Bar", desc: "Axtarış sahəsi", w: 320, h: 44, bg: "#f8fafc", color: "#64748b", borderColor: "#cbd5e1", borderWidth: 1, radius: 99, text: "🔍  Layihə və ya komponent axtar...", fontSize: 13, fontWeight: "400", textAlign: "left", padding: 14 },
        { key: "checkbox", label: "Checkbox", desc: "Seçim qutusu", w: 210, h: 36, bg: "transparent", color: "#0f172a", radius: 6, text: "Şərtlərlə razıyam", fontSize: 13, fontWeight: "500", textAlign: "left", padding: 6 },
        { key: "radio", label: "Radio Button", desc: "Radio seçim", w: 210, h: 36, bg: "transparent", color: "#0f172a", radius: 6, text: "Standart plan", fontSize: 13, fontWeight: "500", textAlign: "left", padding: 6 },
        { key: "selectBox", label: "Select", desc: "Açılan siyahı", w: 260, h: 44, bg: "#ffffff", color: "#0f172a", borderColor: "#cbd5e1", borderWidth: 1, radius: 8, text: "Kateqoriya seçin ▾", fontSize: 13, fontWeight: "500", textAlign: "left", padding: 12 },
        { key: "textarea", label: "Textarea", desc: "Çoxsətirli qeyd", w: 320, h: 110, bg: "#ffffff", color: "#64748b", borderColor: "#cbd5e1", borderWidth: 1, radius: 8, text: "Mesajınızı buraya yazın...", fontSize: 13, fontWeight: "400", textAlign: "left", padding: 12 },
        { key: "formCard", label: "Form Card", desc: "Giriş formu", w: 360, h: 300, bg: "#ffffff", color: "#0f172a", borderColor: "#e2e8f0", borderWidth: 1, radius: 16, text: "Hesaba Giriş|E-poçt və şifrə ilə daxil olun", fontSize: 14, fontWeight: "600", textAlign: "left", padding: 22 }
      ]
    },
    {
      category: "Dashboard Komponentləri",
      items: [
        { key: "statCard", label: "Statistic Card", desc: "KPI göstərici", w: 230, h: 126, bg: "#ffffff", color: "#0f172a", borderColor: "#e2e8f0", borderWidth: 1, radius: 14, text: "Ümumi İstifadəçi|24,850|+18.4% bu ay", fontSize: 13, fontWeight: "600", textAlign: "left", padding: 16 },
        { key: "chartCard", label: "Chart", desc: "Analitik qrafik", w: 380, h: 210, bg: "#ffffff", color: "#0f172a", borderColor: "#e2e8f0", borderWidth: 1, radius: 14, text: "Aylıq İnkişaf Qrafiki", fontSize: 13, fontWeight: "700", textAlign: "left", padding: 16 },
        { key: "profileCard", label: "Profile Card", desc: "İstifadəçi profili", w: 280, h: 100, bg: "#ffffff", color: "#0f172a", borderColor: "#e2e8f0", borderWidth: 1, radius: 14, text: "Günay Əliyeva|UI/UX Dizayner", fontSize: 13, fontWeight: "600", textAlign: "left", padding: 14 },
        { key: "progressBar", label: "Progress Bar", desc: "İrəliləyiş xətti", w: 280, h: 64, bg: "#ffffff", color: "#0f172a", borderColor: "#e2e8f0", borderWidth: 1, radius: 10, text: "Layihənin tamamlanması · 68%", fontSize: 12, fontWeight: "600", textAlign: "left", padding: 12 },
        { key: "notifCard", label: "Notification", desc: "Bildiriş kartı", w: 310, h: 86, bg: "#eff6ff", color: "#1e3a8a", borderColor: "#bfdbfe", borderWidth: 1, radius: 12, text: "Yeni rəy əlavə olundu|Texniki çertyoj maketi təsdiqləndi.", fontSize: 12, fontWeight: "600", textAlign: "left", padding: 12 },
        { key: "activityCard", label: "Activity Card", desc: "Fəaliyyət axını", w: 300, h: 160, bg: "#ffffff", color: "#0f172a", borderColor: "#e2e8f0", borderWidth: 1, radius: 14, text: "Son Fəaliyyətlər|• Home artboard yeniləndi\n• Rəng palitrası tətbiq edildi\n• Prototip test edildi", fontSize: 12, fontWeight: "500", textAlign: "left", padding: 14 },
        { key: "tableCard", label: "Table", desc: "Məlumat cədvəli", w: 440, h: 190, bg: "#ffffff", color: "#0f172a", borderColor: "#e2e8f0", borderWidth: 1, radius: 12, text: "Layihə Cədvəli", fontSize: 12, fontWeight: "500", textAlign: "left", padding: 12 }
      ]
    },
    {
      category: "E-ticarət (E-commerce)",
      items: [
        { key: "productCard", label: "Product Card", desc: "Məhsul kartı", w: 250, h: 310, bg: "#ffffff", color: "#0f172a", borderColor: "#e2e8f0", borderWidth: 1, radius: 16, text: "Minimalist Masa Lampası|89 ₼", fontSize: 14, fontWeight: "700", textAlign: "left", padding: 14 },
        { key: "priceCard", label: "Price Card", desc: "Qiymət paketi", w: 270, h: 280, bg: "#ffffff", color: "#0f172a", borderColor: "#6366f1", borderWidth: 2, radius: 16, text: "Pro Plan|29 ₼ / ay|Limitsiz artboard, SVG/PNG ixracı və prototip dəstəyi.", fontSize: 14, fontWeight: "700", textAlign: "left", padding: 20 },
        { key: "productImage", label: "Product Image", desc: "Məhsul fotosu", w: 240, h: 220, bg: "#f1f5f9", color: "#475569", borderColor: "#e2e8f0", borderWidth: 1, radius: 14, text: "Məhsul Görüntüsü", fontSize: 13, fontWeight: "600", textAlign: "center", padding: 12 },
        { key: "shopButton", label: "Shopping Button", desc: "Səbətə at", w: 190, h: 46, bg: "#10b981", color: "#ffffff", radius: 10, text: "🛒 Səbətə əlavə et", fontSize: 14, fontWeight: "700", textAlign: "center", padding: 10 },
        { key: "ratingBox", label: "Rating", desc: "Ulduz reytinq", w: 180, h: 42, bg: "#fffbeb", color: "#92400e", borderColor: "#fde68a", borderWidth: 1, radius: 10, text: "★★★★★  4.9 (128)", fontSize: 13, fontWeight: "700", textAlign: "center", padding: 8 }
      ]
    }
  ];

  const PRESET_PALETTES = [
    { name: "Modern Blue", colors: ["#1D4ED8", "#3B82F6", "#60A5FA", "#DBEAFE", "#0F172A"] },
    { name: "Minimal Gray", colors: ["#111827", "#374151", "#6B7280", "#E5E7EB", "#F9FAFB"] },
    { name: "Elegant Purple", colors: ["#5B21B6", "#7C3AED", "#A78BFA", "#EDE9FE", "#1E1B4B"] },
    { name: "Nature Green", colors: ["#047857", "#10B981", "#6EE7B7", "#D1FAE5", "#064E3B"] },
    { name: "Warm Neutral", colors: ["#78350F", "#B45309", "#D97706", "#FEF3C7", "#FFFBEB"] },
    { name: "Creative Orange", colors: ["#C2410C", "#F97316", "#FB923C", "#FFEDD5", "#431407"] },
    { name: "Monochrome Black", colors: ["#000000", "#262626", "#525252", "#A3A3A3", "#FAFAFA"] },
    { name: "Soft Pastel", colors: ["#F472B6", "#A78BFA", "#60A5FA", "#34D399", "#FDE68A"] }
  ];

  const DESIGN_PRINCIPLES = [
    { id: "alignment", title: "1. Alignment (Düzləndirmə)", desc: "Bütün elementlər ümumi şaquli və üfüqi oxlar üzərində hizalanmalı, vizual nizam yaratmalıdır.", sample: "align" },
    { id: "contrast", title: "2. Contrast (Kontrast)", desc: "Başlıq, əsas düymə və fon arasında güclü rəng və ölçü fərqi oxunaqlılığı artırır.", sample: "contrast" },
    { id: "hierarchy", title: "3. Hierarchy (İyerarxiya)", desc: "İstifadəçinin gözü əvvəl əsas başlığa, sonra alt mətnə və fəaliyyət düyməsinə yönəlməlidir.", sample: "hierarchy" },
    { id: "balance", title: "4. Balance (Balans)", desc: "Simmetrik və ya asimmetrik vizual çəki ekranın bir tərəfə ağırlaşmasının qarşısını alır.", sample: "balance" },
    { id: "proximity", title: "5. Proximity (Yaxınlıq)", desc: "Bir-biri ilə əlaqəli elementlər yaxın, fərqli qruplar isə aydın məsafə ilə ayrılmalıdır.", sample: "proximity" },
    { id: "repetition", title: "6. Repetition (Təkrar)", desc: "Eyni kart radiusu, düymə stili və şrift ölçüləri vahid brend dili formalaşdırır.", sample: "repetition" },
    { id: "whitespace", title: "7. White Space (Boşluq)", desc: "Nəfəs alan boş sahələr sıxlığı azaldır və əsas məzmunu ön plana çıxarır.", sample: "whitespace" },
    { id: "consistency", title: "8. Consistency (Ardıcıllıq)", desc: "Bütün ekranlarda (Home, About, Dashboard) eyni naviqasiya və interaksiyalar qorunmalıdır.", sample: "consistency" },
    { id: "typography", title: "9. Typography (Tipoqrafiya)", desc: "Maksimum 2 şrift ailəsi və aydın ölçü şkalası (H1, H2, Body, Caption) istifadə edin.", sample: "typography" },
    { id: "rhythm", title: "10. Visual Rhythm (Vizual ritm)", desc: "8px boşluq addımları və sabit sütun ritmi səhifənin axıcılığını təmin edir.", sample: "rhythm" }
  ];

  /* ------------------------------------------------------------------------
     2. QLOBAL VƏZİYYƏT (STATE)
     ------------------------------------------------------------------------ */
  const state = {
    projects: [],
    activeProjectId: null,
    assets: {}, // assetId -> { id, name, dataUrl, width, height, format, sizeBytes }
    settings: {
      theme: "obsidian",
      animations: true,
      savedPalettes: [],
      checkedPrinciples: {}
    },
    view: {
      zoom: 0.72,
      panX: 60,
      panY: 50,
      tool: "select", // select, pan, measure, calibrate
      showGrid: true,
      showRuler: true,
      snapToGrid: true,
      showColumns: false,
      showGuides: true,
      showMeasurements: true,
      cursorWorldX: 0,
      cursorWorldY: 0
    },
    selection: {
      type: null, // "element" | "artboard" | null
      id: null
    },
    clipboard: null,
    history: {
      stack: [],
      index: -1
    },
    measurements: [], // { x1, y1, x2, y2 }
    activeGuides: [], // { type: 'v'|'h', pos, label }
    colorStudio: {
      activeHex: "#6366F1",
      scheme: "monochromatic"
    },
    imageStudio: {
      sourceAssetId: null,
      originalImg: null,
      targetElementId: null,
      brightness: 100,
      contrast: 100,
      saturation: 100,
      grayscale: 0,
      blur: 0,
      opacity: 100,
      rotate: 0,
      flipH: false,
      flipV: false,
      cropX: 0,
      cropY: 0,
      cropW: 100,
      cropH: 100,
      resizeW: 640,
      resizeH: 420
    },
    preview: {
      active: false,
      device: "desktop",
      screenId: null,
      historyStack: [],
      openModalId: null
    }
  };

  /* ------------------------------------------------------------------------
     3. KÖMƏKÇİ FUNKSİYALAR (UTILITIES)
     ------------------------------------------------------------------------ */
  const $ = (id) => document.getElementById(id);

  function uid(prefix) {
    return prefix + "_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 7);
  }

  function clamp(v, min, max) {
    return Math.min(max, Math.max(min, v));
  }

  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatBytes(bytes) {
    if (!bytes || bytes < 1024) return (bytes || 0) + " B";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
    return (bytes / (1024 * 1024)).toFixed(2) + " MB";
  }

  function formatDate(iso) {
    try {
      const d = new Date(iso);
      return d.toLocaleDateString("az-AZ") + " " + d.toLocaleTimeString("az-AZ", { hour: "2-digit", minute: "2-digit" });
    } catch (_) {
      return "";
    }
  }

  function showToast(message, type) {
    const container = $("toastContainer");
    if (!container) return;
    const toast = document.createElement("div");
    toast.className = "toast" + (type ? " toast-" + type : "");
    toast.textContent = message;
    container.appendChild(toast);
    window.setTimeout(() => {
      toast.remove();
    }, 3200);
  }

  function getActiveProject() {
    return state.projects.find((p) => p.id === state.activeProjectId) || state.projects[0] || null;
  }

  function getActiveArtboard() {
    const proj = getActiveProject();
    if (!proj || !proj.artboards.length) return null;
    if (state.selection.type === "artboard") {
      const ab = proj.artboards.find((a) => a.id === state.selection.id);
      if (ab) return ab;
    }
    if (state.selection.type === "element") {
      const el = proj.elements.find((e) => e.id === state.selection.id);
      if (el && el.artboardId) {
        const ab = proj.artboards.find((a) => a.id === el.artboardId);
        if (ab) return ab;
      }
    }
    return proj.artboards.find((a) => a.id === proj.activeArtboardId) || proj.artboards[0];
  }

  /* Ölçü vahidi çevirmələri (px / mm / cm) */
  function getScaleRatio() {
    const proj = getActiveProject();
    const scale = (proj && proj.scale) || { unit: "px", refPx: 200, refReal: 100, refRealUnit: "mm", mmPerPx: 0.264583 };
    return scale;
  }

  function pxToUnit(px, unitOverride) {
    const scale = getScaleRatio();
    const u = unitOverride || scale.unit || "px";
    if (u === "px") return px;
    if (u === "mm") return px * scale.mmPerPx;
    if (u === "cm") return (px * scale.mmPerPx) / 10;
    return px;
  }

  function unitToPx(val, unitOverride) {
    const scale = getScaleRatio();
    const u = unitOverride || scale.unit || "px";
    if (u === "px") return val;
    if (u === "mm") return val / (scale.mmPerPx || 0.264583);
    if (u === "cm") return (val * 10) / (scale.mmPerPx || 0.264583);
    return val;
  }

  function formatUnit(px, decimals) {
    const scale = getScaleRatio();
    const u = scale.unit || "px";
    const val = pxToUnit(px, u);
    const d = decimals !== undefined ? decimals : (u === "px" ? 0 : 1);
    return val.toFixed(d) + " " + u;
  }

  /* ------------------------------------------------------------------------
     4. STORAGE (LOCALSTORAGE) VƏ BAŞLANĞIC LAYİHƏ
     ------------------------------------------------------------------------ */
  function createStarterProject() {
    const now = new Date().toISOString();
    const homeId = uid("ab");
    const aboutId = uid("ab");
    const modalId = uid("el");

    return {
      id: uid("proj"),
      name: "Günay Veb Maket — Başlanğıc",
      description: "Texniki rəsm əsasında hazırlanmış interaktiv başlanğıc prototipi",
      createdAt: now,
      updatedAt: now,
      activeArtboardId: homeId,
      gridSize: 16,
      columnCount: 12,
      scale: {
        unit: "px",
        refPx: 200,
        refReal: 100,
        refRealUnit: "mm",
        mmPerPx: 0.5
      },
      artboards: [
        { id: homeId, name: "Home", role: "Home", x: 80, y: 80, w: 1280, h: 820, bg: "#ffffff" },
        { id: aboutId, name: "About", role: "About", x: 1460, y: 80, w: 1280, h: 820, bg: "#f8fafc" }
      ],
      elements: [
        {
          id: uid("el"),
          artboardId: homeId,
          type: "component",
          subtype: "navbar",
          name: "Əsas Navbar",
          x: 112,
          y: 104,
          w: 1216,
          h: 68,
          bg: "#ffffff",
          bgTransparent: false,
          color: "#0f172a",
          borderColor: "#e2e8f0",
          borderWidth: 1,
          radius: 12,
          opacity: 100,
          text: "Günay Design Studio",
          fontSize: 16,
          fontWeight: "700",
          textAlign: "left",
          padding: 16,
          margin: 0,
          visible: true,
          locked: false,
          prototype: { action: "none", targetScreenId: "", targetModalId: "", hover: "none" }
        },
        {
          id: uid("el"),
          artboardId: homeId,
          type: "annotation",
          subtype: "annotation",
          name: "Header sahəsi",
          x: 112,
          y: 184,
          w: 170,
          h: 34,
          bg: "#fef3c7",
          bgTransparent: false,
          color: "#92400e",
          borderColor: "#f59e0b",
          borderWidth: 1,
          radius: 99,
          opacity: 100,
          text: "Header sahəsi",
          fontSize: 12,
          fontWeight: "600",
          textAlign: "left",
          padding: 6,
          margin: 0,
          visible: true,
          locked: false,
          prototype: { action: "none", targetScreenId: "", targetModalId: "", hover: "none" }
        },
        {
          id: uid("el"),
          artboardId: homeId,
          type: "text",
          subtype: "heading",
          name: "Hero Başlıq",
          x: 140,
          y: 256,
          w: 620,
          h: 112,
          bg: "transparent",
          bgTransparent: true,
          color: "#0f172a",
          borderColor: "#cbd5e1",
          borderWidth: 0,
          radius: 4,
          opacity: 100,
          text: "Texniki Rəsmdən Müasir Veb-İnterfeysə",
          fontSize: 42,
          fontWeight: "800",
          textAlign: "left",
          padding: 4,
          margin: 0,
          visible: true,
          locked: false,
          prototype: { action: "none", targetScreenId: "", targetModalId: "", hover: "none" }
        },
        {
          id: uid("el"),
          artboardId: homeId,
          type: "text",
          subtype: "paragraph",
          name: "Hero Təsvir",
          x: 140,
          y: 380,
          w: 540,
          h: 78,
          bg: "transparent",
          bgTransparent: true,
          color: "#475569",
          borderColor: "#cbd5e1",
          borderWidth: 0,
          radius: 4,
          opacity: 100,
          text: "Çertyojunuzu yükləyin, miqyası kalibrləyin, UI komponentlərini yerləşdirin və bir kliklə interaktiv prototipə çevirin.",
          fontSize: 16,
          fontWeight: "400",
          textAlign: "left",
          padding: 4,
          margin: 0,
          visible: true,
          locked: false,
          prototype: { action: "none", targetScreenId: "", targetModalId: "", hover: "none" }
        },
        {
          id: uid("el"),
          artboardId: homeId,
          type: "component",
          subtype: "button",
          name: "Haqqında Keçid Düyməsi",
          x: 140,
          y: 482,
          w: 210,
          h: 50,
          bg: "#6366f1",
          bgTransparent: false,
          color: "#ffffff",
          borderColor: "#6366f1",
          borderWidth: 0,
          radius: 12,
          opacity: 100,
          text: "Layihə Haqqında →",
          fontSize: 15,
          fontWeight: "700",
          textAlign: "center",
          padding: 12,
          margin: 0,
          visible: true,
          locked: false,
          prototype: { action: "navigate", targetScreenId: aboutId, targetModalId: "", hover: "lift" }
        },
        {
          id: uid("el"),
          artboardId: homeId,
          type: "component",
          subtype: "button",
          name: "Modal Aç Düyməsi",
          x: 370,
          y: 482,
          w: 190,
          h: 50,
          bg: "#eef2ff",
          bgTransparent: false,
          color: "#4338ca",
          borderColor: "#c7d2fe",
          borderWidth: 1,
          radius: 12,
          opacity: 100,
          text: "Sürətli Məlumat",
          fontSize: 14,
          fontWeight: "600",
          textAlign: "center",
          padding: 12,
          margin: 0,
          visible: true,
          locked: false,
          prototype: { action: "openModal", targetScreenId: "", targetModalId: modalId, hover: "scale" }
        },
        {
          id: uid("el"),
          artboardId: homeId,
          type: "component",
          subtype: "statCard",
          name: "Statistika Kartı",
          x: 820,
          y: 256,
          w: 240,
          h: 132,
          bg: "#ffffff",
          bgTransparent: false,
          color: "#0f172a",
          borderColor: "#e2e8f0",
          borderWidth: 1,
          radius: 16,
          opacity: 100,
          text: "Hazır Komponentlər|35+|6 kateqoriya",
          fontSize: 13,
          fontWeight: "600",
          textAlign: "left",
          padding: 18,
          margin: 0,
          visible: true,
          locked: false,
          prototype: { action: "none", targetScreenId: "", targetModalId: "", hover: "lift" }
        },
        {
          id: uid("el"),
          artboardId: homeId,
          type: "component",
          subtype: "chartCard",
          name: "Analitik Qrafik",
          x: 820,
          y: 412,
          w: 420,
          h: 220,
          bg: "#ffffff",
          bgTransparent: false,
          color: "#0f172a",
          borderColor: "#e2e8f0",
          borderWidth: 1,
          radius: 16,
          opacity: 100,
          text: "Dizayn Modulları İrəliləyişi",
          fontSize: 13,
          fontWeight: "700",
          textAlign: "left",
          padding: 16,
          margin: 0,
          visible: true,
          locked: false,
          prototype: { action: "none", targetScreenId: "", targetModalId: "", hover: "none" }
        },
        {
          id: modalId,
          artboardId: homeId,
          type: "component",
          subtype: "modal",
          name: "Məlumat Modalı",
          x: 140,
          y: 620,
          w: 380,
          h: 210,
          bg: "#ffffff",
          bgTransparent: false,
          color: "#0f172a",
          borderColor: "#cbd5e1",
          borderWidth: 1,
          radius: 16,
          opacity: 100,
          text: "Günay Design Studio|Bu modal Önizləmə rejimində 'Sürətli Məlumat' düyməsinə kliklədikdə interaktiv açılır.",
          fontSize: 14,
          fontWeight: "600",
          textAlign: "left",
          padding: 20,
          margin: 0,
          visible: true,
          locked: false,
          prototype: { action: "closeModal", targetScreenId: "", targetModalId: "", hover: "none" }
        },
        {
          id: uid("el"),
          artboardId: aboutId,
          type: "component",
          subtype: "navbar",
          name: "About Navbar",
          x: 1492,
          y: 104,
          w: 1216,
          h: 68,
          bg: "#ffffff",
          bgTransparent: false,
          color: "#0f172a",
          borderColor: "#e2e8f0",
          borderWidth: 1,
          radius: 12,
          opacity: 100,
          text: "Günay Design Studio · Haqqında",
          fontSize: 16,
          fontWeight: "700",
          textAlign: "left",
          padding: 16,
          margin: 0,
          visible: true,
          locked: false,
          prototype: { action: "none", targetScreenId: "", targetModalId: "", hover: "none" }
        },
        {
          id: uid("el"),
          artboardId: aboutId,
          type: "text",
          subtype: "heading",
          name: "About Başlıq",
          x: 1520,
          y: 236,
          w: 600,
          h: 64,
          bg: "transparent",
          bgTransparent: true,
          color: "#0f172a",
          borderColor: "#cbd5e1",
          borderWidth: 0,
          radius: 4,
          opacity: 100,
          text: "Layihə və Tədris Modulları",
          fontSize: 36,
          fontWeight: "800",
          textAlign: "left",
          padding: 4,
          margin: 0,
          visible: true,
          locked: false,
          prototype: { action: "none", targetScreenId: "", targetModalId: "", hover: "none" }
        },
        {
          id: uid("el"),
          artboardId: aboutId,
          type: "component",
          subtype: "card",
          name: "Modul Kartı",
          x: 1520,
          y: 320,
          w: 520,
          h: 190,
          bg: "#ffffff",
          bgTransparent: false,
          color: "#0f172a",
          borderColor: "#e2e8f0",
          borderWidth: 1,
          radius: 16,
          opacity: 100,
          text: "4 Əsas Tədris Modulu|Texniki rəsm · Dizayna giriş · Xromotologiya (Rəng nəzəriyyəsi) · Adobe Photoshop əsaslı şəkil redaktəsi.",
          fontSize: 15,
          fontWeight: "600",
          textAlign: "left",
          padding: 22,
          margin: 0,
          visible: true,
          locked: false,
          prototype: { action: "none", targetScreenId: "", targetModalId: "", hover: "none" }
        },
        {
          id: uid("el"),
          artboardId: aboutId,
          type: "component",
          subtype: "button",
          name: "Geri Qayıt Düyməsi",
          x: 1520,
          y: 540,
          w: 220,
          h: 48,
          bg: "#0f172a",
          bgTransparent: false,
          color: "#ffffff",
          borderColor: "#0f172a",
          borderWidth: 0,
          radius: 10,
          opacity: 100,
          text: "← Ana səhifəyə qayıt",
          fontSize: 14,
          fontWeight: "600",
          textAlign: "center",
          padding: 10,
          margin: 0,
          visible: true,
          locked: false,
          prototype: { action: "back", targetScreenId: homeId, targetModalId: "", hover: "scale" }
        }
      ]
    };
  }

  function loadAllFromStorage() {
    try {
      const rawSettings = localStorage.getItem(STORAGE_KEYS.SETTINGS);
      if (rawSettings) {
        const parsed = JSON.parse(rawSettings);
        state.settings = Object.assign({}, state.settings, parsed);
      }
    } catch (_) {
      showToast("Tənzimləmələr oxunarkən xəta baş verdi, standart dəyərlər yükləndi.", "warning");
    }

    try {
      const rawAssets = localStorage.getItem(STORAGE_KEYS.ASSETS);
      if (rawAssets) {
        state.assets = JSON.parse(rawAssets) || {};
      }
    } catch (_) {
      state.assets = {};
    }

    try {
      const rawProjects = localStorage.getItem(STORAGE_KEYS.PROJECTS);
      if (rawProjects) {
        const parsed = JSON.parse(rawProjects);
        if (Array.isArray(parsed) && parsed.length > 0) {
          state.projects = parsed;
          state.activeProjectId = parsed[0].id;
        }
      }
    } catch (_) {
      showToast("Yaddaş məlumatı zədələnmişdi, yeni başlanğıc layihəsi yaradıldı.", "warning");
    }

    if (!state.projects.length) {
      const starter = createStarterProject();
      state.projects = [starter];
      state.activeProjectId = starter.id;
      saveToStorage(false);
    }
  }

  let saveDebounceTimer = null;

  function scheduleAutoSave() {
    const badge = $("statusSaveState");
    if (badge) {
      badge.textContent = "Saxlanılır...";
      badge.classList.remove("save-ok");
    }
    window.clearTimeout(saveDebounceTimer);
    saveDebounceTimer = window.setTimeout(() => {
      saveToStorage(false);
    }, 500);
  }

  function saveToStorage(notify) {
    const proj = getActiveProject();
    if (proj) {
      proj.updatedAt = new Date().toISOString();
    }
    try {
      localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(state.settings));
      localStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(state.projects));
      localStorage.setItem(STORAGE_KEYS.ASSETS, JSON.stringify(state.assets));
      const badge = $("statusSaveState");
      if (badge) {
        badge.textContent = "Yadda saxlanıldı";
        badge.classList.add("save-ok");
      }
      if (notify) showToast("Layihə LocalStorage-da yadda saxlanıldı.", "success");
    } catch (err) {
      showToast("Diqqət: Brauzer yaddaş limiti (LocalStorage) dolub! Böyük şəkilləri JSON kimi ixrac edin.", "warning");
      const badge = $("statusSaveState");
      if (badge) badge.textContent = "Yaddaş limiti!";
    }
  }

  /* ------------------------------------------------------------------------
     5. UNDO / REDO TARİXÇƏ SİSTEMİ
     ------------------------------------------------------------------------ */
  function pushHistory() {
    const proj = getActiveProject();
    if (!proj) return;
    const snap = deepClone(proj);
    if (state.history.index < state.history.stack.length - 1) {
      state.history.stack = state.history.stack.slice(0, state.history.index + 1);
    }
    state.history.stack.push(snap);
    if (state.history.stack.length > MAX_HISTORY) {
      state.history.stack.shift();
    }
    state.history.index = state.history.stack.length - 1;
    updateHistoryButtons();
    scheduleAutoSave();
  }

  function resetHistory() {
    const proj = getActiveProject();
    state.history.stack = proj ? [deepClone(proj)] : [];
    state.history.index = state.history.stack.length - 1;
    updateHistoryButtons();
  }

  function undo() {
    if (state.history.index <= 0) return;
    state.history.index -= 1;
    restoreProjectSnapshot(state.history.stack[state.history.index]);
    showToast("Əməliyyat geri alındı (Undo)");
  }

  function redo() {
    if (state.history.index >= state.history.stack.length - 1) return;
    state.history.index += 1;
    restoreProjectSnapshot(state.history.stack[state.history.index]);
    showToast("Əməliyyat təkrarlandı (Redo)");
  }

  function restoreProjectSnapshot(snapshot) {
    const idx = state.projects.findIndex((p) => p.id === state.activeProjectId);
    if (idx === -1) return;
    state.projects[idx] = deepClone(snapshot);
    updateHistoryButtons();
    renderAll();
    scheduleAutoSave();
  }

  function updateHistoryButtons() {
    const btnUndo = $("btnUndo");
    const btnRedo = $("btnRedo");
    if (btnUndo) btnUndo.disabled = state.history.index <= 0;
    if (btnRedo) btnRedo.disabled = state.history.index >= state.history.stack.length - 1;
  }

  /* ------------------------------------------------------------------------
     6. TEMA VƏ ANİMASİYALAR
     ------------------------------------------------------------------------ */
  function applySettingsToDom() {
    document.documentElement.setAttribute("data-theme", state.settings.theme || "obsidian");
    document.documentElement.setAttribute("data-animations", state.settings.animations ? "on" : "off");

    const chk = $("chkEnableAnimations");
    if (chk) chk.checked = !!state.settings.animations;

    document.querySelectorAll(".theme-card").forEach((card) => {
      card.classList.toggle("active", card.getAttribute("data-theme-choice") === state.settings.theme);
    });
    drawRulers();
  }

  /* ------------------------------------------------------------------------
     7. CANVAS KOORDİNATLARI, ZOOM, PAN VƏ XƏTKEŞLƏR
     ------------------------------------------------------------------------ */
  function screenToWorld(clientX, clientY) {
    const vp = $("canvasViewport");
    const rect = vp.getBoundingClientRect();
    return {
      x: (clientX - rect.left - state.view.panX) / state.view.zoom,
      y: (clientY - rect.top - state.view.panY) / state.view.zoom
    };
  }

  function applyCanvasTransform() {
    const world = $("canvasWorld");
    if (world) {
      world.style.transform = `translate(${state.view.panX}px, ${state.view.panY}px) scale(${state.view.zoom})`;
    }
    const zr = $("btnZoomReset");
    if (zr) zr.textContent = Math.round(state.view.zoom * 100) + "%";
    drawRulers();
  }

  function setZoom(newZoom, pivotClientX, pivotClientY) {
    const vp = $("canvasViewport");
    const rect = vp.getBoundingClientRect();
    const cx = pivotClientX !== undefined ? pivotClientX - rect.left : rect.width / 2;
    const cy = pivotClientY !== undefined ? pivotClientY - rect.top : rect.height / 2;

    const oldZoom = state.view.zoom;
    const clamped = clamp(newZoom, 0.15, 3.5);
    const worldX = (cx - state.view.panX) / oldZoom;
    const worldY = (cy - state.view.panY) / oldZoom;

    state.view.zoom = clamped;
    state.view.panX = cx - worldX * clamped;
    state.view.panY = cy - worldY * clamped;
    applyCanvasTransform();
  }

  function fitToScreen(targetArtboard) {
    const proj = getActiveProject();
    const vp = $("canvasViewport");
    if (!proj || !vp) return;
    const rect = vp.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    const list = targetArtboard ? [targetArtboard] : proj.artboards;
    if (!list.length) return;

    list.forEach((ab) => {
      minX = Math.min(minX, ab.x);
      minY = Math.min(minY, ab.y);
      maxX = Math.max(maxX, ab.x + ab.w);
      maxY = Math.max(maxY, ab.y + ab.h);
    });

    const contentW = Math.max(100, maxX - minX);
    const contentH = Math.max(100, maxY - minY);
    const pad = 60;
    const scaleX = (rect.width - pad * 2) / contentW;
    const scaleY = (rect.height - pad * 2) / contentH;
    const zoom = clamp(Math.min(scaleX, scaleY), 0.18, 1.5);

    state.view.zoom = zoom;
    state.view.panX = (rect.width - contentW * zoom) / 2 - minX * zoom;
    state.view.panY = (rect.height - contentH * zoom) / 2 - minY * zoom;
    applyCanvasTransform();
  }

  function drawRulers() {
    if (!state.view.showRuler) return;
    const hCanvas = $("rulerHorizontal");
    const vCanvas = $("rulerVertical");
    const vp = $("canvasViewport");
    if (!hCanvas || !vCanvas || !vp) return;

    const styles = getComputedStyle(document.documentElement);
    const bg = styles.getPropertyValue("--ruler-bg").trim() || "#141720";
    const textCol = styles.getPropertyValue("--ruler-text").trim() || "#8b95a8";
    const tickCol = styles.getPropertyValue("--ruler-tick").trim() || "#2c3345";
    const accent = styles.getPropertyValue("--accent").trim() || "#6366f1";

    const scale = getScaleRatio();
    const corner = $("rulerCorner");
    if (corner) corner.textContent = scale.unit;

    const dpr = window.devicePixelRatio || 1;
    const rect = vp.getBoundingClientRect();

    // Horizontal
    hCanvas.width = Math.max(1, Math.floor(rect.width * dpr));
    hCanvas.height = Math.floor(24 * dpr);
    const hCtx = hCanvas.getContext("2d");
    hCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    hCtx.fillStyle = bg;
    hCtx.fillRect(0, 0, rect.width, 24);

    // Step hesablama
    const pxPerStep = state.view.zoom < 0.35 ? 200 : state.view.zoom < 0.7 ? 100 : state.view.zoom < 1.5 ? 50 : 20;
    const startWorldX = Math.floor((-state.view.panX / state.view.zoom) / pxPerStep) * pxPerStep;
    const endWorldX = (-state.view.panX + rect.width) / state.view.zoom;

    hCtx.strokeStyle = tickCol;
    hCtx.fillStyle = textCol;
    hCtx.font = "9px monospace";
    hCtx.beginPath();
    for (let wx = startWorldX; wx <= endWorldX; wx += pxPerStep / 5) {
      const sx = wx * state.view.zoom + state.view.panX;
      const isMajor = Math.abs(wx % pxPerStep) < 0.01;
      hCtx.moveTo(sx, isMajor ? 8 : 16);
      hCtx.lineTo(sx, 24);
      if (isMajor) {
        const labelVal = pxToUnit(wx, scale.unit);
        hCtx.fillText(Math.round(labelVal), sx + 3, 12);
      }
    }
    hCtx.stroke();

    // Cursor marker X
    const cx = state.view.cursorWorldX * state.view.zoom + state.view.panX;
    hCtx.strokeStyle = accent;
    hCtx.beginPath();
    hCtx.moveTo(cx, 0);
    hCtx.lineTo(cx, 24);
    hCtx.stroke();

    // Vertical
    vCanvas.width = Math.floor(24 * dpr);
    vCanvas.height = Math.max(1, Math.floor(rect.height * dpr));
    const vCtx = vCanvas.getContext("2d");
    vCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    vCtx.fillStyle = bg;
    vCtx.fillRect(0, 0, 24, rect.height);

    const startWorldY = Math.floor((-state.view.panY / state.view.zoom) / pxPerStep) * pxPerStep;
    const endWorldY = (-state.view.panY + rect.height) / state.view.zoom;

    vCtx.strokeStyle = tickCol;
    vCtx.fillStyle = textCol;
    vCtx.font = "9px monospace";
    vCtx.beginPath();
    for (let wy = startWorldY; wy <= endWorldY; wy += pxPerStep / 5) {
      const sy = wy * state.view.zoom + state.view.panY;
      const isMajor = Math.abs(wy % pxPerStep) < 0.01;
      vCtx.moveTo(isMajor ? 8 : 16, sy);
      vCtx.lineTo(24, sy);
      if (isMajor) {
        vCtx.save();
        vCtx.translate(10, sy + 3);
        vCtx.rotate(-Math.PI / 2);
        const labelVal = pxToUnit(wy, scale.unit);
        vCtx.fillText(Math.round(labelVal), 0, 0);
        vCtx.restore();
      }
    }
    vCtx.stroke();

    // Cursor marker Y
    const cy = state.view.cursorWorldY * state.view.zoom + state.view.panY;
    vCtx.strokeStyle = accent;
    vCtx.beginPath();
    vCtx.moveTo(0, cy);
    vCtx.lineTo(24, cy);
    vCtx.stroke();
  }

  /* ------------------------------------------------------------------------
     8. CANVAS RENDER (ARTBOARDS, ELEMENTS, GUIDES, MEASUREMENTS)
     ------------------------------------------------------------------------ */
  function renderAll() {
    const proj = getActiveProject();
    if (!proj) return;

    const titleEl = $("currentProjectName");
    if (titleEl) titleEl.textContent = proj.name;

    renderArtboards();
    renderElements();
    renderLayersPanel();
    renderDrawingsPanel();
    renderInspector();
    renderPrototypePanel();
    renderGuidesAndMeasurements();
    updateScaleUI();
    applyCanvasTransform();
  }

  function renderArtboards() {
    const proj = getActiveProject();
    const layer = $("artboardsLayer");
    if (!proj || !layer) return;
    layer.innerHTML = "";

    proj.artboards.forEach((ab) => {
      const div = document.createElement("div");
      div.className = "canvas-artboard" + (state.selection.type === "artboard" && state.selection.id === ab.id ? " selected" : "");
      div.dataset.artboardId = ab.id;
      div.style.left = ab.x + "px";
      div.style.top = ab.y + "px";
      div.style.width = ab.w + "px";
      div.style.height = ab.h + "px";
      div.style.backgroundColor = ab.bg || "#ffffff";

      const bar = document.createElement("div");
      bar.className = "artboard-label-bar";
      bar.dataset.selectArtboard = ab.id;
      bar.innerHTML = `<span>${escapeHtml(ab.name)}</span><span class="artboard-label-size">${formatUnit(ab.w)} × ${formatUnit(ab.h)}</span>`;
      div.appendChild(bar);

      if (state.view.showGrid) {
        const grid = document.createElement("div");
        grid.className = "artboard-grid-overlay";
        const gs = proj.gridSize || 16;
        grid.style.backgroundSize = `${gs}px ${gs}px`;
        div.appendChild(grid);
      }

      if (state.view.showColumns) {
        const cols = document.createElement("div");
        cols.className = "artboard-columns-overlay";
        const count = clamp(proj.columnCount || 12, 2, 24);
        cols.style.gridTemplateColumns = `repeat(${count}, 1fr)`;
        for (let i = 0; i < count; i++) {
          const c = document.createElement("div");
          c.className = "artboard-col-bar";
          cols.appendChild(c);
        }
        div.appendChild(cols);
      }

      layer.appendChild(div);
    });
  }

  function buildElementInnerMarkup(el) {
    if (el.type === "drawing" || el.type === "image") {
      const asset = state.assets[el.assetId];
      if (asset && asset.dataUrl) {
        return `<img class="el-drawing-img" src="${asset.dataUrl}" alt="${escapeHtml(el.name)}" draggable="false">`;
      }
      return `<div class="ui-product-img-box">${escapeHtml(el.name)}</div>`;
    }

    if (el.type === "annotation") {
      return `<div class="el-annotation-box"><span class="el-annotation-pin"></span><span>${escapeHtml(el.text || el.name)}</span></div>`;
    }

    if (el.type === "shape") {
      const fill = el.bgTransparent ? "none" : (el.bg || "#6366f1");
      const stroke = el.borderColor || "#4f46e5";
      const sw = el.borderWidth || 2;
      if (el.subtype === "circle") {
        return `<svg viewBox="0 0 100 100" preserveAspectRatio="none" width="100%" height="100%"><ellipse cx="50" cy="50" rx="47" ry="47" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/></svg>`;
      }
      if (el.subtype === "line") {
        return `<svg viewBox="0 0 100 100" preserveAspectRatio="none" width="100%" height="100%"><line x1="2" y1="50" x2="98" y2="50" stroke="${stroke}" stroke-width="${Math.max(2, sw * 2)}" stroke-linecap="round"/></svg>`;
      }
      if (el.subtype === "arrow") {
        return `<svg viewBox="0 0 100 40" preserveAspectRatio="none" width="100%" height="100%"><line x1="4" y1="20" x2="86" y2="20" stroke="${stroke}" stroke-width="${Math.max(2, sw)}" stroke-linecap="round"/><polygon points="84,8 98,20 84,32" fill="${stroke}"/></svg>`;
      }
      if (el.subtype === "polygon") {
        return `<svg viewBox="0 0 100 100" preserveAspectRatio="none" width="100%" height="100%"><polygon points="50,4 96,38 78,94 22,94 4,38" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/></svg>`;
      }
      return "";
    }

    if (el.type === "component") {
      const parts = String(el.text || "").split("|");
      switch (el.subtype) {
        case "navbar":
          return `<div class="ui-navbar"><strong>${escapeHtml(parts[0] || "Brend")}</strong><div class="ui-nav-links"><span>Ana</span><span>Xidmətlər</span><span>Haqqında</span><span>Əlaqə</span></div></div>`;
        case "sidebar":
          return `<div class="ui-sidebar-list"><strong>${escapeHtml(parts[0] || "Menyu")}</strong><div class="ui-sidebar-item active">Dashboard</div><div class="ui-sidebar-item">Layihələr</div><div class="ui-sidebar-item">Komponentlər</div><div class="ui-sidebar-item">Tənzimləmələr</div></div>`;
        case "tabs":
          return `<div class="ui-tabs">${parts.map((t, i) => `<div class="ui-tab-pill${i === 0 ? " active" : ""}">${escapeHtml(t)}</div>`).join("")}</div>`;
        case "bottomNav":
          return `<div class="ui-tabs">${parts.map((t, i) => `<div class="ui-tab-pill${i === 0 ? " active" : ""}">${escapeHtml(t)}</div>`).join("")}</div>`;
        case "card":
        case "modal":
        case "widget":
        case "notifCard":
        case "formCard":
          return `<div class="ui-card-block"><div class="ui-card-title">${escapeHtml(parts[0] || el.name)}</div><div class="ui-card-desc">${escapeHtml(parts[1] || "")}</div></div>`;
        case "activityCard":
          return `<div class="ui-card-block"><div class="ui-card-title">${escapeHtml(parts[0] || "Fəaliyyət")}</div><div class="ui-card-desc">${escapeHtml(parts[1] || "").replace(/\n/g, "<br>")}</div></div>`;
        case "statCard":
          return `<div class="ui-card-block"><div class="ui-card-desc">${escapeHtml(parts[0] || "Göstərici")}</div><div class="ui-stat-value">${escapeHtml(parts[1] || "0")}</div><div class="ui-card-desc">${escapeHtml(parts[2] || "")}</div></div>`;
        case "progressBar":
          return `<div class="ui-card-block"><div class="ui-card-title">${escapeHtml(parts[0] || "68%")}</div><div class="ui-progress-track"><div class="ui-progress-fill"></div></div></div>`;
        case "profileCard":
          return `<div class="ui-profile-row"><div class="ui-avatar">${escapeHtml((parts[0] || "G").charAt(0))}</div><div><div class="ui-card-title">${escapeHtml(parts[0] || "İstifadəçi")}</div><div class="ui-card-desc">${escapeHtml(parts[1] || "Rol")}</div></div></div>`;
        case "chartCard":
          return `<div class="ui-card-block"><div class="ui-card-title">${escapeHtml(parts[0] || "Qrafik")}</div><svg class="ui-chart-svg" viewBox="0 0 260 110"><rect x="12" y="52" width="26" height="50" rx="4" fill="#6366f1" opacity="0.6"/><rect x="52" y="30" width="26" height="72" rx="4" fill="#6366f1" opacity="0.8"/><rect x="92" y="42" width="26" height="60" rx="4" fill="#6366f1" opacity="0.7"/><rect x="132" y="14" width="26" height="88" rx="4" fill="#6366f1"/><rect x="172" y="24" width="26" height="78" rx="4" fill="#10b981"/><rect x="212" y="8" width="26" height="94" rx="4" fill="#ec4899"/></svg></div>`;
        case "tableCard":
          return `<div class="ui-card-block"><div class="ui-card-title">${escapeHtml(parts[0] || "Cədvəl")}</div><table class="ui-table"><thead><tr><th>Modul</th><th>Status</th><th>Faiz</th></tr></thead><tbody><tr><td>Texniki Rəsm</td><td>Hazır</td><td>100%</td></tr><tr><td>Xromotologiya</td><td>Aktiv</td><td>85%</td></tr><tr><td>Prototip</td><td>Test</td><td>92%</td></tr></tbody></table></div>`;
        case "productCard":
          return `<div class="ui-card-block"><div class="ui-product-img-box">Məhsul Fotosu</div><div class="ui-card-title">${escapeHtml(parts[0] || "Məhsul")}</div><div class="ui-stat-value">${escapeHtml(parts[1] || "0 ₼")}</div></div>`;
        case "priceCard":
          return `<div class="ui-card-block"><div class="ui-card-title">${escapeHtml(parts[0] || "Plan")}</div><div class="ui-stat-value">${escapeHtml(parts[1] || "29 ₼")}</div><div class="ui-card-desc">${escapeHtml(parts[2] || "")}</div></div>`;
        case "productImage":
        case "imageBox":
          return `<div class="ui-product-img-box">${escapeHtml(el.text || "Şəkil")}</div>`;
        case "ratingBox":
          return `<div class="ui-rating-stars">${escapeHtml(el.text || "★★★★★")}</div>`;
        case "gridBox":
          return `<div class="ui-grid-cells"><div class="ui-grid-cell">1</div><div class="ui-grid-cell">2</div><div class="ui-grid-cell">3</div></div>`;
        case "flexBox":
          return `<div class="ui-flex-cells"><div class="ui-grid-cell">Flex 1</div><div class="ui-grid-cell">Flex 2</div><div class="ui-grid-cell">Flex 3</div></div>`;
        case "checkbox":
          return `<div class="ui-check-row"><span class="ui-check-box">✓</span><span>${escapeHtml(el.text)}</span></div>`;
        case "radio":
          return `<div class="ui-check-row"><span class="ui-radio-dot"></span><span>${escapeHtml(el.text)}</span></div>`;
        case "input":
        case "searchBar":
        case "selectBox":
        case "textarea":
          return `<div class="ui-input-box">${escapeHtml(el.text)}</div>`;
        default:
          return `<span>${escapeHtml(el.text)}</span>`;
      }
    }

    return `<span>${escapeHtml(el.text || "")}</span>`;
  }

  function applyElementStyles(domEl, el) {
    domEl.style.left = el.x + "px";
    domEl.style.top = el.y + "px";
    domEl.style.width = el.w + "px";
    domEl.style.height = el.h + "px";
    domEl.style.opacity = ((el.opacity !== undefined ? el.opacity : 100) / 100).toString();

    const isSvgShape = el.type === "shape" && el.subtype !== "rectangle";
    if (!isSvgShape && el.type !== "drawing" && el.type !== "image") {
      if (el.bgGradient) {
        domEl.style.background = el.bgGradient;
      } else {
        domEl.style.background = el.bgTransparent || el.bg === "transparent" ? "transparent" : (el.bg || "#ffffff");
      }
      domEl.style.border = (el.borderWidth || 0) > 0 ? `${el.borderWidth}px solid ${el.borderColor || "#cbd5e1"}` : "none";
      domEl.style.borderRadius = (el.radius || 0) + "px";
    } else {
      domEl.style.background = "transparent";
      domEl.style.border = "none";
      domEl.style.borderRadius = (el.radius || 0) + "px";
    }

    domEl.style.color = el.color || "#0f172a";
    domEl.style.fontSize = (el.fontSize || 14) + "px";
    domEl.style.fontWeight = el.fontWeight || "500";
    domEl.style.textAlign = el.textAlign || "left";
    domEl.style.padding = (el.padding || 0) + "px";
    domEl.style.margin = (el.margin || 0) + "px";
  }

  function renderElements() {
    const proj = getActiveProject();
    const layer = $("elementsLayer");
    if (!proj || !layer) return;
    layer.innerHTML = "";

    proj.elements.forEach((el) => {
      if (el.visible === false) return;
      const isSelected = state.selection.type === "element" && state.selection.id === el.id;

      const div = document.createElement("div");
      div.className = "canvas-element" + (isSelected ? " selected" : "") + (el.locked ? " is-locked" : "");
      div.dataset.elementId = el.id;
      applyElementStyles(div, el);

      const inner = document.createElement("div");
      inner.className = "canvas-element-inner";
      inner.innerHTML = buildElementInnerMarkup(el);
      div.appendChild(inner);

      if (el.prototype && el.prototype.action && el.prototype.action !== "none") {
        const pBadge = document.createElement("div");
        pBadge.className = "element-proto-badge";
        pBadge.title = "İnteraktiv prototip keçidi təyin olunub";
        pBadge.textContent = "⚡";
        div.appendChild(pBadge);
      }

      if (isSelected && !el.locked) {
        ["nw", "n", "ne", "e", "se", "s", "sw", "w"].forEach((h) => {
          const handle = document.createElement("div");
          handle.className = "resize-handle";
          handle.dataset.handle = h;
          div.appendChild(handle);
        });

        const dim = document.createElement("div");
        dim.className = "element-dim-badge";
        dim.textContent = `${formatUnit(el.w)} × ${formatUnit(el.h)}`;
        div.appendChild(dim);
      }

      layer.appendChild(div);
    });
  }

  function renderGuidesAndMeasurements() {
    const gSvg = $("guidesOverlay");
    const mSvg = $("measureOverlay");
    if (gSvg) {
      gSvg.innerHTML = "";
      if (state.view.showGuides && state.activeGuides.length) {
        state.activeGuides.forEach((g) => {
          const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
          if (g.type === "v") {
            line.setAttribute("x1", g.pos);
            line.setAttribute("y1", g.from);
            line.setAttribute("x2", g.pos);
            line.setAttribute("y2", g.to);
          } else {
            line.setAttribute("x1", g.from);
            line.setAttribute("y1", g.pos);
            line.setAttribute("x2", g.to);
            line.setAttribute("y2", g.pos);
          }
          line.setAttribute("stroke", "#f43f5e");
          line.setAttribute("stroke-width", String(1.5 / state.view.zoom));
          line.setAttribute("stroke-dasharray", `${4 / state.view.zoom} ${3 / state.view.zoom}`);
          gSvg.appendChild(line);
        });
      }
    }

    if (mSvg) {
      mSvg.innerHTML = "";
      if (!state.view.showMeasurements) return;

      const invZ = 1 / state.view.zoom;
      const drawMeasureSegment = (x1, y1, x2, y2, color, labelOverride) => {
        const distPx = Math.hypot(x2 - x1, y2 - y1);
        if (distPx < 2) return;
        const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
        line.setAttribute("x1", x1);
        line.setAttribute("y1", y1);
        line.setAttribute("x2", x2);
        line.setAttribute("y2", y2);
        line.setAttribute("stroke", color);
        line.setAttribute("stroke-width", String(1.6 * invZ));
        mSvg.appendChild(line);

        const mx = (x1 + x2) / 2;
        const my = (y1 + y2) / 2;
        const txt = labelOverride || formatUnit(distPx, 1);

        const rect = document.createElementNS("http://www.w3.org/2000/svg", "rect");
        const w = Math.max(44, txt.length * 7 + 10) * invZ;
        const h = 18 * invZ;
        rect.setAttribute("x", mx - w / 2);
        rect.setAttribute("y", my - h / 2);
        rect.setAttribute("width", w);
        rect.setAttribute("height", h);
        rect.setAttribute("rx", 4 * invZ);
        rect.setAttribute("fill", color);
        mSvg.appendChild(rect);

        const text = document.createElementNS("http://www.w3.org/2000/svg", "text");
        text.setAttribute("x", mx);
        text.setAttribute("y", my + 3.5 * invZ);
        text.setAttribute("fill", "#ffffff");
        text.setAttribute("font-size", String(10 * invZ));
        text.setAttribute("font-family", "monospace");
        text.setAttribute("font-weight", "700");
        text.setAttribute("text-anchor", "middle");
        text.textContent = txt;
        mSvg.appendChild(text);
      };

      // İstifadəçinin çəkdiyi ölçü xətləri
      state.measurements.forEach((m) => {
        drawMeasureSegment(m.x1, m.y1, m.x2, m.y2, "#10b981");
      });

      // Seçilmiş elementin artboard kənarlarına olan məsafəsi
      if (state.selection.type === "element") {
        const proj = getActiveProject();
        const el = proj && proj.elements.find((e) => e.id === state.selection.id);
        const ab = el && proj.artboards.find((a) => a.id === el.artboardId);
        if (el && ab) {
          if (el.x > ab.x + 2) {
            drawMeasureSegment(ab.x, el.y + el.h / 2, el.x, el.y + el.h / 2, "#6366f1");
          }
          if (el.y > ab.y + 2) {
            drawMeasureSegment(el.x + el.w / 2, ab.y, el.x + el.w / 2, el.y, "#6366f1");
          }
        }
      }
    }
  }

  /* ------------------------------------------------------------------------
     9. SOL PANELLƏR (KOMPONENTLƏR, LAYLAR, TEXNİKİ RƏSM)
     ------------------------------------------------------------------------ */
  function renderComponentLibrary(filterText) {
    const container = $("componentLibraryList");
    if (!container) return;
    const q = (filterText || "").trim().toLowerCase();
    container.innerHTML = "";

    COMPONENT_CATALOG.forEach((cat) => {
      const matched = cat.items.filter((it) => {
        if (!q) return true;
        return it.label.toLowerCase().includes(q) || it.desc.toLowerCase().includes(q) || cat.category.toLowerCase().includes(q);
      });
      if (!matched.length) return;

      const wrap = document.createElement("div");
      wrap.className = "component-category";
      wrap.innerHTML = `<h3 class="component-category-title">${escapeHtml(cat.category)}</h3>`;

      const grid = document.createElement("div");
      grid.className = "component-grid";
      matched.forEach((item) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "component-card-btn";
        btn.dataset.insertComponent = item.key;
        btn.innerHTML = `<strong>${escapeHtml(item.label)}</strong><span>${escapeHtml(item.desc)}</span>`;
        grid.appendChild(btn);
      });
      wrap.appendChild(grid);
      container.appendChild(wrap);
    });
  }

  function getLayerTypeShort(type) {
    const map = {
      drawing: "RƏSM",
      image: "ŞƏKİL",
      component: "UI",
      text: "MƏTN",
      shape: "FORMA",
      annotation: "QEYD"
    };
    return map[type] || "LAY";
  }

  function renderLayersPanel() {
    const proj = getActiveProject();
    const abList = $("artboardList");
    const lList = $("layersList");
    const badge = $("layerCountBadge");
    if (!proj || !abList || !lList) return;

    abList.innerHTML = "";
    proj.artboards.forEach((ab, idx) => {
      const isAct = (state.selection.type === "artboard" && state.selection.id === ab.id) || proj.activeArtboardId === ab.id;
      const row = document.createElement("div");
      row.className = "artboard-item" + (isAct ? " active" : "");
      row.dataset.abRowId = ab.id;
      row.innerHTML = `
        <div class="item-main-info">
          <span class="layer-type-tag">${escapeHtml(ab.role || "AB")}</span>
          <div>
            <div class="item-name-text">${escapeHtml(ab.name)}</div>
            <div class="item-sub-text">${ab.w} × ${ab.h} px</div>
          </div>
        </div>
        <div class="item-actions">
          <button class="tiny-icon-btn" data-ab-action="up" data-ab-id="${ab.id}" type="button" title="Yuxarı" ${idx === 0 ? "disabled" : ""}>↑</button>
          <button class="tiny-icon-btn" data-ab-action="down" data-ab-id="${ab.id}" type="button" title="Aşağı" ${idx === proj.artboards.length - 1 ? "disabled" : ""}>↓</button>
          <button class="tiny-icon-btn danger" data-ab-action="delete" data-ab-id="${ab.id}" type="button" title="Sil">✕</button>
        </div>
      `;
      abList.appendChild(row);
    });

    lList.innerHTML = "";
    if (badge) badge.textContent = String(proj.elements.length);

    // Üst laylar yuxarıda görünsün deyə tərs sıra
    for (let i = proj.elements.length - 1; i >= 0; i--) {
      const el = proj.elements[i];
      const isSel = state.selection.type === "element" && state.selection.id === el.id;
      const row = document.createElement("div");
      row.className = "layer-item" + (isSel ? " active" : "") + (el.visible === false ? " is-hidden" : "");
      row.dataset.layerId = el.id;
      row.innerHTML = `
        <div class="item-main-info">
          <span class="layer-type-tag">${getLayerTypeShort(el.type)}</span>
          <span class="item-name-text" title="Adı dəyişmək üçün iki dəfə klikləyin">${escapeHtml(el.name)}</span>
        </div>
        <div class="item-actions">
          <button class="tiny-icon-btn" data-layer-action="up" data-el-id="${el.id}" type="button" title="Önə gətir">↑</button>
          <button class="tiny-icon-btn" data-layer-action="down" data-el-id="${el.id}" type="button" title="Arxaya göndər">↓</button>
          <button class="tiny-icon-btn ${el.visible === false ? "" : "active"}" data-layer-action="toggleVis" data-el-id="${el.id}" type="button" title="Göstər/Gizlət">${el.visible === false ? "○" : "◉"}</button>
          <button class="tiny-icon-btn ${el.locked ? "active" : ""}" data-layer-action="toggleLock" data-el-id="${el.id}" type="button" title="Kilidlə/Aç">${el.locked ? "🔒" : "🔓"}</button>
          <button class="tiny-icon-btn danger" data-layer-action="delete" data-el-id="${el.id}" type="button" title="Sil">✕</button>
        </div>
      `;
      lList.appendChild(row);
    }
  }

  function renderDrawingsPanel() {
    const proj = getActiveProject();
    const list = $("drawingsList");
    if (!proj || !list) return;

    const drawingEls = proj.elements.filter((e) => e.type === "drawing");
    if (!drawingEls.length) {
      list.innerHTML = `<p class="helper-note">Hələ texniki rəsm yüklənməyib. Yuxarıdakı sahədən PNG, JPG və ya WEBP çertyoj yükləyin.</p>`;
      return;
    }

    list.innerHTML = "";
    drawingEls.forEach((el) => {
      const asset = state.assets[el.assetId] || {};
      const card = document.createElement("div");
      card.className = "drawing-card";
      card.innerHTML = `
        <div class="drawing-card-top">
          <img class="drawing-thumb" src="${asset.dataUrl || ""}" alt="${escapeHtml(el.name)}">
          <div class="drawing-meta">
            <strong>${escapeHtml(asset.name || el.name)}</strong>
            <span>${asset.width || Math.round(el.w)} × ${asset.height || Math.round(el.h)} px · ${escapeHtml(asset.format || "IMG")}</span>
            <span>Həcm: ${formatBytes(asset.sizeBytes || 0)}</span>
          </div>
        </div>
        <div class="field-col">
          <label class="field-label">Şəffaflıq (${el.opacity}%)</label>
          <input class="range-input" type="range" min="5" max="100" value="${el.opacity}" data-drawing-opacity="${el.id}">
        </div>
        <div class="drawing-card-controls">
          <button class="mini-btn" data-drawing-act="select" data-el-id="${el.id}" type="button">Seç</button>
          <button class="mini-btn" data-drawing-act="lock" data-el-id="${el.id}" type="button">${el.locked ? "Kilidi aç" : "Kilidlə"}</button>
          <button class="mini-btn" data-drawing-act="hide" data-el-id="${el.id}" type="button">${el.visible === false ? "Göstər" : "Gizlət"}</button>
          <button class="mini-btn danger" data-drawing-act="delete" data-el-id="${el.id}" type="button">Sil</button>
        </div>
      `;
      list.appendChild(card);
    });
  }

  function updateScaleUI() {
    const proj = getActiveProject();
    if (!proj) return;
    const sc = getScaleRatio();
    const unitSel = $("unitSelect");
    if (unitSel) unitSel.value = sc.unit || "px";
    const calPx = $("calPixelInput");
    if (calPx && document.activeElement !== calPx) calPx.value = sc.refPx || 200;
    const calReal = $("calRealInput");
    if (calReal && document.activeElement !== calReal) calReal.value = sc.refReal || 100;
    const calRealU = $("calRealUnit");
    if (calRealU) calRealU.value = sc.refRealUnit || "mm";

    const sum = $("scaleSummaryText");
    if (sum) {
      sum.textContent = `Aktiv nisbət: 1 px = ${sc.mmPerPx.toFixed(3)} mm (${(1 / sc.mmPerPx).toFixed(2)} px/mm)`;
    }
    const statusScale = $("statusScale");
    if (statusScale) {
      statusScale.textContent = `Vahid: ${sc.unit} · 1px=${sc.mmPerPx.toFixed(2)}mm`;
    }
    const gridIn = $("gridSizeInput");
    if (gridIn && document.activeElement !== gridIn) gridIn.value = proj.gridSize || 16;
    const colIn = $("columnCountInput");
    if (colIn && document.activeElement !== colIn) colIn.value = proj.columnCount || 12;
  }

  /* ------------------------------------------------------------------------
     10. SAĞ PANEL — PROPERTIES INSPECTOR & PROTOTYPE INSPECTOR
     ------------------------------------------------------------------------ */
  function renderInspector() {
    const proj = getActiveProject();
    const emptyState = $("noSelectionState");
    const elInsp = $("elementInspector");
    const abInsp = $("artboardInspector");
    const statusSel = $("statusSelection");
    if (!proj || !emptyState || !elInsp || !abInsp) return;

    if (state.selection.type === "element") {
      const el = proj.elements.find((e) => e.id === state.selection.id);
      if (!el) {
        state.selection = { type: null, id: null };
        renderInspector();
        return;
      }
      emptyState.classList.add("hidden");
      abInsp.classList.add("hidden");
      elInsp.classList.remove("hidden");

      const sc = getScaleRatio();
      $("propUnitLabel").textContent = sc.unit;
      $("propName").value = el.name || "";
      $("propTypeBadge").textContent = getLayerTypeShort(el.type);
      $("propX").value = Number(pxToUnit(el.x).toFixed(1));
      $("propY").value = Number(pxToUnit(el.y).toFixed(1));
      $("propW").value = Number(pxToUnit(el.w).toFixed(1));
      $("propH").value = Number(pxToUnit(el.h).toFixed(1));

      const showText = el.type !== "drawing" && el.type !== "image" && el.type !== "shape";
      $("propContentSection").classList.toggle("hidden", !showText);
      if (showText) {
        $("propText").value = el.text || "";
        $("propFontSize").value = el.fontSize || 14;
        $("propFontWeight").value = String(el.fontWeight || "500");
        $("propTextAlign").value = el.textAlign || "left";
      }

      const bgHex = normalizeHex(el.bg, "#ffffff");
      $("propBgColor").value = bgHex;
      $("propBgHex").value = bgHex.toUpperCase();
      $("propBgTransparent").checked = !!el.bgTransparent || el.bg === "transparent";

      const txtHex = normalizeHex(el.color, "#0f172a");
      $("propTextColor").value = txtHex;
      $("propTextHex").value = txtHex.toUpperCase();

      const brdHex = normalizeHex(el.borderColor, "#cbd5e1");
      $("propBorderColor").value = brdHex;
      $("propBorderHex").value = brdHex.toUpperCase();
      $("propBorderWidth").value = el.borderWidth || 0;
      $("propRadius").value = el.radius || 0;
      $("propOpacity").value = el.opacity !== undefined ? el.opacity : 100;
      $("propOpacityVal").textContent = (el.opacity !== undefined ? el.opacity : 100) + "%";
      $("propPadding").value = el.padding || 0;
      $("propMargin").value = el.margin || 0;

      const imgSec = $("propImageActionSection");
      if (imgSec) imgSec.classList.toggle("hidden", !(el.type === "drawing" || el.type === "image"));

      if (statusSel) statusSel.textContent = `${el.name} (${formatUnit(el.w)} × ${formatUnit(el.h)})`;
    } else if (state.selection.type === "artboard") {
      const ab = proj.artboards.find((a) => a.id === state.selection.id);
      if (!ab) {
        state.selection = { type: null, id: null };
        renderInspector();
        return;
      }
      emptyState.classList.add("hidden");
      elInsp.classList.add("hidden");
      abInsp.classList.remove("hidden");

      $("abPropName").value = ab.name;
      $("abPropRole").value = ab.role || "Custom";
      $("abPropW").value = ab.w;
      $("abPropH").value = ab.h;
      const bgHex = normalizeHex(ab.bg, "#ffffff");
      $("abPropBg").value = bgHex;
      $("abPropBgHex").value = bgHex.toUpperCase();

      if (statusSel) statusSel.textContent = `Artboard: ${ab.name} (${ab.w} × ${ab.h} px)`;
    } else {
      emptyState.classList.remove("hidden");
      elInsp.classList.add("hidden");
      abInsp.classList.add("hidden");
      if (statusSel) statusSel.textContent = "Seçim yoxdur";
    }
  }

  function renderPrototypePanel() {
    const proj = getActiveProject();
    const noSel = $("protoNoSelection");
    const insp = $("protoInspector");
    if (!proj || !noSel || !insp) return;

    if (state.selection.type !== "element") {
      noSel.classList.remove("hidden");
      insp.classList.add("hidden");
      return;
    }

    const el = proj.elements.find((e) => e.id === state.selection.id);
    if (!el) return;
    if (!el.prototype) el.prototype = { action: "none", targetScreenId: "", targetModalId: "", hover: "none" };

    noSel.classList.add("hidden");
    insp.classList.remove("hidden");

    const actSel = $("protoActionSelect");
    actSel.value = el.prototype.action || "none";
    $("protoHoverSelect").value = el.prototype.hover || "none";

    // Hədəf ekranlar
    const screenSel = $("protoTargetScreen");
    screenSel.innerHTML = proj.artboards.map((ab) => `<option value="${ab.id}">${escapeHtml(ab.name)} (${ab.w}×${ab.h})</option>`).join("");
    if (el.prototype.targetScreenId) screenSel.value = el.prototype.targetScreenId;

    // Hədəf modallar
    const modalSel = $("protoTargetModal");
    const modals = proj.elements.filter((m) => m.subtype === "modal" || m.type === "component");
    modalSel.innerHTML = modals.map((m) => `<option value="${m.id}">${escapeHtml(m.name)}</option>`).join("");
    if (el.prototype.targetModalId) modalSel.value = el.prototype.targetModalId;

    $("protoTargetScreenGroup").classList.toggle("hidden", el.prototype.action !== "navigate");
    $("protoTargetModalGroup").classList.toggle("hidden", el.prototype.action !== "openModal");

    // Prototip axın xülasəsi
    const flowList = $("protoFlowSummary");
    const wired = proj.elements.filter((e) => e.prototype && e.prototype.action && e.prototype.action !== "none");
    if (!wired.length) {
      flowList.innerHTML = `<div class="proto-flow-item">Hələ heç bir keçid təyin edilməyib.</div>`;
    } else {
      flowList.innerHTML = wired.map((w) => {
        let dest = w.prototype.action;
        if (w.prototype.action === "navigate") {
          const ab = proj.artboards.find((a) => a.id === w.prototype.targetScreenId);
          dest = "→ " + (ab ? ab.name : "Ekran");
        } else if (w.prototype.action === "openModal") {
          const md = proj.elements.find((m) => m.id === w.prototype.targetModalId);
          dest = "Modal aç: " + (md ? md.name : "Modal");
        } else if (w.prototype.action === "closeModal") {
          dest = "Modalı bağla";
        } else if (w.prototype.action === "back") {
          dest = "← Əvvəlki ekran";
        }
        return `<div class="proto-flow-item"><strong>${escapeHtml(w.name)}</strong> · ${escapeHtml(dest)}</div>`;
      }).join("");
    }
  }

  /* ------------------------------------------------------------------------
     11. ELEMENT, FORMA, MƏTN, QEYD VƏ ARTBOARD ƏLAVƏ ETMƏK
     ------------------------------------------------------------------------ */
  function addElementToActiveArtboard(elConfig) {
    const proj = getActiveProject();
    const ab = getActiveArtboard();
    if (!proj || !ab) return null;

    const w = elConfig.w || 180;
    const h = elConfig.h || 60;
    const offset = (proj.elements.length % 7) * 18;
    const x = Math.round(ab.x + Math.max(24, (ab.w - w) / 2) + offset - 40);
    const y = Math.round(ab.y + Math.max(24, (ab.h - h) / 2) + offset - 40);

    const newEl = Object.assign({
      id: uid("el"),
      artboardId: ab.id,
      type: "component",
      subtype: "card",
      name: "Element",
      x: x,
      y: y,
      w: w,
      h: h,
      bg: "#ffffff",
      bgTransparent: false,
      bgGradient: "",
      color: "#0f172a",
      borderColor: "#cbd5e1",
      borderWidth: 0,
      radius: 8,
      opacity: 100,
      text: "",
      fontSize: 14,
      fontWeight: "500",
      textAlign: "left",
      padding: 8,
      margin: 0,
      visible: true,
      locked: false,
      prototype: { action: "none", targetScreenId: "", targetModalId: "", hover: "none" }
    }, elConfig);

    proj.elements.push(newEl);
    state.selection = { type: "element", id: newEl.id };
    pushHistory();
    renderAll();
    closeMobileDrawers();
    showToast(`"${newEl.name}" əlavə olundu.`);
    return newEl;
  }

  function insertComponentByKey(key) {
    for (const cat of COMPONENT_CATALOG) {
      const found = cat.items.find((i) => i.key === key);
      if (found) {
        addElementToActiveArtboard({
          type: "component",
          subtype: found.key,
          name: found.label,
          w: found.w,
          h: found.h,
          bg: found.bg,
          bgTransparent: found.bg === "transparent",
          color: found.color,
          borderColor: found.borderColor || "#cbd5e1",
          borderWidth: found.borderWidth || 0,
          radius: found.radius || 0,
          text: found.text,
          fontSize: found.fontSize || 14,
          fontWeight: found.fontWeight || "500",
          textAlign: found.textAlign || "left",
          padding: found.padding !== undefined ? found.padding : 8
        });
        return;
      }
    }
  }

  function insertShape(shapeType) {
    const map = {
      rectangle: { name: "Düzbucaqlı", w: 200, h: 120, bg: "#6366f1", borderColor: "#4338ca", borderWidth: 0, radius: 10 },
      circle: { name: "Dairə", w: 120, h: 120, bg: "#ec4899", borderColor: "#be185d", borderWidth: 2, radius: 999 },
      line: { name: "Xətt", w: 240, h: 24, bg: "transparent", bgTransparent: true, borderColor: "#0f172a", borderWidth: 2, radius: 0 },
      arrow: { name: "Ox", w: 220, h: 40, bg: "transparent", bgTransparent: true, borderColor: "#6366f1", borderWidth: 3, radius: 0 },
      polygon: { name: "Çoxbucaqlı", w: 130, h: 130, bg: "#10b981", borderColor: "#047857", borderWidth: 2, radius: 0 }
    };
    const cfg = map[shapeType] || map.rectangle;
    addElementToActiveArtboard(Object.assign({ type: "shape", subtype: shapeType }, cfg));
  }

  function insertTextPreset(preset) {
    const map = {
      heading: { name: "Başlıq (H1)", w: 420, h: 58, text: "Böyük Başlıq Mətni", fontSize: 34, fontWeight: "800", color: "#0f172a" },
      subtitle: { name: "Alt başlıq (H2)", w: 360, h: 44, text: "Bölmə Alt Başlığı", fontSize: 22, fontWeight: "700", color: "#1e293b" },
      paragraph: { name: "Paraqraf", w: 380, h: 84, text: "İnterfeys üçün əsas paraqraf mətni. Məzmunu sağ paneldən redaktə edə bilərsiniz.", fontSize: 15, fontWeight: "400", color: "#475569" },
      label: { name: "Etiket (Label)", w: 160, h: 30, text: "SAHƏ ETİKETİ", fontSize: 12, fontWeight: "700", color: "#4f46e5" },
      caption: { name: "Açıqlama (Caption)", w: 240, h: 28, text: "Köməkçi qeyd və ya ölçü açıqlaması", fontSize: 11, fontWeight: "400", color: "#64748b" }
    };
    const cfg = map[preset] || map.paragraph;
    addElementToActiveArtboard(Object.assign({
      type: "text",
      subtype: preset,
      bg: "transparent",
      bgTransparent: true,
      padding: 4
    }, cfg));
  }

  function insertAnnotation(labelText) {
    addElementToActiveArtboard({
      type: "annotation",
      subtype: "annotation",
      name: labelText,
      w: Math.max(150, labelText.length * 9 + 46),
      h: 36,
      bg: "#fef3c7",
      bgTransparent: false,
      color: "#92400e",
      borderColor: "#f59e0b",
      borderWidth: 1,
      radius: 99,
      text: labelText,
      fontSize: 12,
      fontWeight: "700",
      padding: 4
    });
  }

  /* ------------------------------------------------------------------------
     12. TEXNİKİ RƏSM YÜKLƏMƏ (DRAG-AND-DROP & FILE PICKER)
     ------------------------------------------------------------------------ */
  function handleDrawingFiles(fileList) {
    const files = Array.from(fileList || []);
    const allowed = ["image/png", "image/jpeg", "image/webp"];

    files.forEach((file) => {
      if (!allowed.includes(file.type)) {
        showToast(`"${file.name}" dəstəklənmir. Yalnız PNG, JPG, JPEG, WEBP yükləyin.`, "warning");
        return;
      }

      const reader = new FileReader();
      reader.onload = (ev) => {
        const dataUrl = ev.target.result;
        const img = new Image();
        img.onload = () => {
          const assetId = uid("asset");
          const format = (file.type.split("/")[1] || "IMG").toUpperCase();
          state.assets[assetId] = {
            id: assetId,
            name: file.name,
            dataUrl: dataUrl,
            width: img.naturalWidth,
            height: img.naturalHeight,
            format: format,
            sizeBytes: file.size
          };

          const ab = getActiveArtboard();
          let targetW = img.naturalWidth;
          let targetH = img.naturalHeight;
          if (ab && targetW > ab.w * 0.9) {
            const ratio = (ab.w * 0.9) / targetW;
            targetW = Math.round(targetW * ratio);
            targetH = Math.round(targetH * ratio);
          }

          addElementToActiveArtboard({
            type: "drawing",
            subtype: "drawing",
            name: "Texniki Rəsm: " + file.name,
            assetId: assetId,
            w: targetW,
            h: targetH,
            bg: "transparent",
            bgTransparent: true,
            opacity: 85,
            padding: 0,
            radius: 0
          });
          showToast(`Texniki rəsm yükləndi (${img.naturalWidth}×${img.naturalHeight} px).`, "success");
        };
        img.src = dataUrl;
      };
      reader.readAsDataURL(file);
    });
  }

  /* ------------------------------------------------------------------------
     13. CANVAS İNTERAKSİYALARI (DRAG, RESIZE, PAN, MEASURE, TOUCH)
     ------------------------------------------------------------------------ */
  let pointerOp = null; // { mode: 'pan'|'drag'|'resize'|'measure'|'calibrate', ... }
  let activeTouches = new Map();
  let pinchStartDist = 0;
  let pinchStartZoom = 1;

  function findArtboardAtPoint(wx, wy) {
    const proj = getActiveProject();
    if (!proj) return null;
    return proj.artboards.find((ab) => wx >= ab.x && wx <= ab.x + ab.w && wy >= ab.y && wy <= ab.y + ab.h) || null;
  }

  function snapValue(val, gridSize) {
    if (!state.view.snapToGrid) return Math.round(val);
    return Math.round(val / gridSize) * gridSize;
  }

  function computeSmartSnap(movingEl, rawX, rawY) {
    const proj = getActiveProject();
    state.activeGuides = [];
    if (!proj || !state.view.showGuides) return { x: rawX, y: rawY };

    const thresh = 5 / state.view.zoom;
    let snappedX = rawX;
    let snappedY = rawY;
    const targetsX = [];
    const targetsY = [];

    proj.artboards.forEach((ab) => {
      targetsX.push(ab.x, ab.x + ab.w / 2, ab.x + ab.w);
      targetsY.push(ab.y, ab.y + ab.h / 2, ab.y + ab.h);
    });

    proj.elements.forEach((o) => {
      if (o.id === movingEl.id || o.visible === false) return;
      targetsX.push(o.x, o.x + o.w / 2, o.x + o.w);
      targetsY.push(o.y, o.y + o.h / 2, o.y + o.h);
    });

    const elEdgesX = [
      { edge: rawX, offset: 0 },
      { edge: rawX + movingEl.w / 2, offset: -movingEl.w / 2 },
      { edge: rawX + movingEl.w, offset: -movingEl.w }
    ];
    for (const tx of targetsX) {
      let matched = false;
      for (const ex of elEdgesX) {
        if (Math.abs(ex.edge - tx) <= thresh) {
          snappedX = tx + ex.offset;
          state.activeGuides.push({ type: "v", pos: tx, from: rawY - 240, to: rawY + movingEl.h + 240 });
          matched = true;
          break;
        }
      }
      if (matched) break;
    }

    const elEdgesY = [
      { edge: rawY, offset: 0 },
      { edge: rawY + movingEl.h / 2, offset: -movingEl.h / 2 },
      { edge: rawY + movingEl.h, offset: -movingEl.h }
    ];
    for (const ty of targetsY) {
      let matched = false;
      for (const ey of elEdgesY) {
        if (Math.abs(ey.edge - ty) <= thresh) {
          snappedY = ty + ey.offset;
          state.activeGuides.push({ type: "h", pos: ty, from: rawX - 240, to: rawX + movingEl.w + 240 });
          matched = true;
          break;
        }
      }
      if (matched) break;
    }

    return { x: Math.round(snappedX), y: Math.round(snappedY) };
  }

  function setCanvasTool(toolName) {
    state.view.tool = toolName;
    const vp = $("canvasViewport");
    if (vp) {
      vp.classList.remove("tool-pan", "tool-measure", "tool-calibrate");
      if (toolName !== "select") vp.classList.add("tool-" + toolName);
    }
    document.querySelectorAll(".canvas-tool-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.tool === toolName);
    });

    const banner = $("canvasModeBanner");
    const txt = $("canvasModeText");
    if (banner && txt) {
      if (toolName === "measure") {
        banner.classList.remove("hidden");
        txt.textContent = "Ölçü aləti aktivdir: Canvas üzərində xətt çəkərək məsafəni ölçün.";
      } else if (toolName === "calibrate") {
        banner.classList.remove("hidden");
        txt.textContent = "Miqyas kalibrləmə: Texniki rəsm üzərində tanınan məsafə boyunca xətt çəkin.";
      } else {
        banner.classList.add("hidden");
      }
    }
  }

  function initCanvasPointerEvents() {
    const vp = $("canvasViewport");
    if (!vp) return;

    vp.addEventListener("pointerdown", (e) => {
      if (e.button === 1) {
        e.preventDefault();
        pointerOp = { mode: "pan", startX: e.clientX, startY: e.clientY, origPanX: state.view.panX, origPanY: state.view.panY };
        vp.classList.add("is-panning");
        return;
      }

      if (e.pointerType === "touch") {
        activeTouches.set(e.pointerId, { x: e.clientX, y: e.clientY });
        if (activeTouches.size === 2) {
          const pts = Array.from(activeTouches.values());
          pinchStartDist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
          pinchStartZoom = state.view.zoom;
          pointerOp = null;
          return;
        }
      }

      const world = screenToWorld(e.clientX, e.clientY);

      if (state.view.tool === "pan") {
        pointerOp = { mode: "pan", startX: e.clientX, startY: e.clientY, origPanX: state.view.panX, origPanY: state.view.panY };
        vp.classList.add("is-panning");
        return;
      }

      if (state.view.tool === "measure" || state.view.tool === "calibrate") {
        const lineObj = { x1: world.x, y1: world.y, x2: world.x, y2: world.y };
        state.measurements.push(lineObj);
        pointerOp = { mode: state.view.tool, lineObj: lineObj };
        renderGuidesAndMeasurements();
        return;
      }

      // Resize tutacağı
      const handleEl = e.target.closest(".resize-handle");
      if (handleEl && state.selection.type === "element") {
        const proj = getActiveProject();
        const el = proj && proj.elements.find((item) => item.id === state.selection.id);
        if (el && !el.locked) {
          e.stopPropagation();
          pointerOp = {
            mode: "resize",
            handle: handleEl.dataset.handle,
            el: el,
            startWorldX: world.x,
            startWorldY: world.y,
            origX: el.x,
            origY: el.y,
            origW: el.w,
            origH: el.h
          };
          return;
        }
      }

      // Element seçimi və sürükləmə
      const elNode = e.target.closest(".canvas-element");
      if (elNode) {
        const elId = elNode.dataset.elementId;
        const proj = getActiveProject();
        const el = proj && proj.elements.find((item) => item.id === elId);
        if (el) {
          e.stopPropagation();
          state.selection = { type: "element", id: el.id };
          if (el.artboardId) proj.activeArtboardId = el.artboardId;
          renderAll();

          if (!el.locked) {
            pointerOp = {
              mode: "drag",
              el: el,
              startWorldX: world.x,
              startWorldY: world.y,
              origX: el.x,
              origY: el.y,
              moved: false
            };
          }
          return;
        }
      }

      // Artboard başlığı seçimi
      const abLabel = e.target.closest("[data-select-artboard]");
      if (abLabel) {
        const abId = abLabel.dataset.selectArtboard;
        const proj = getActiveProject();
        if (proj) {
          proj.activeArtboardId = abId;
          state.selection = { type: "artboard", id: abId };
          renderAll();
        }
        return;
      }

      // Boş sahə — seçimi sıfırla və pan imkanı ver
      const abNode = e.target.closest(".canvas-artboard");
      if (abNode) {
        const proj = getActiveProject();
        if (proj) proj.activeArtboardId = abNode.dataset.artboardId;
        state.selection = { type: "artboard", id: abNode.dataset.artboardId };
        renderAll();
        if (e.pointerType === "touch") {
          pointerOp = { mode: "pan", startX: e.clientX, startY: e.clientY, origPanX: state.view.panX, origPanY: state.view.panY };
        }
        return;
      }

      state.selection = { type: null, id: null };
      renderAll();
      pointerOp = { mode: "pan", startX: e.clientX, startY: e.clientY, origPanX: state.view.panX, origPanY: state.view.panY };
      vp.classList.add("is-panning");
    });

    window.addEventListener("pointermove", (e) => {
      if (e.pointerType === "touch" && activeTouches.has(e.pointerId)) {
        activeTouches.set(e.pointerId, { x: e.clientX, y: e.clientY });
        if (activeTouches.size === 2 && pinchStartDist > 0) {
          const pts = Array.from(activeTouches.values());
          const dist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
          const midX = (pts[0].x + pts[1].x) / 2;
          const midY = (pts[0].y + pts[1].y) / 2;
          setZoom(pinchStartZoom * (dist / pinchStartDist), midX, midY);
          return;
        }
      }

      const world = screenToWorld(e.clientX, e.clientY);
      state.view.cursorWorldX = world.x;
      state.view.cursorWorldY = world.y;
      const coords = $("statusCoords");
      if (coords) {
        coords.textContent = `X: ${formatUnit(world.x)}, Y: ${formatUnit(world.y)}`;
      }
      if (state.view.showRuler) drawRulers();

      if (!pointerOp) return;

      const proj = getActiveProject();
      const gs = (proj && proj.gridSize) || 16;

      if (pointerOp.mode === "pan") {
        state.view.panX = pointerOp.origPanX + (e.clientX - pointerOp.startX);
        state.view.panY = pointerOp.origPanY + (e.clientY - pointerOp.startY);
        applyCanvasTransform();
      } else if (pointerOp.mode === "drag") {
        const dx = world.x - pointerOp.startWorldX;
        const dy = world.y - pointerOp.startWorldY;
        if (Math.abs(dx) > 1 || Math.abs(dy) > 1) pointerOp.moved = true;

        let nx = snapValue(pointerOp.origX + dx, gs);
        let ny = snapValue(pointerOp.origY + dy, gs);
        const snapped = computeSmartSnap(pointerOp.el, nx, ny);
        pointerOp.el.x = snapped.x;
        pointerOp.el.y = snapped.y;

        const domEl = document.querySelector(`.canvas-element[data-element-id="${pointerOp.el.id}"]`);
        if (domEl) {
          domEl.style.left = pointerOp.el.x + "px";
          domEl.style.top = pointerOp.el.y + "px";
        }
        renderGuidesAndMeasurements();
        renderInspector();
      } else if (pointerOp.mode === "resize") {
        const dx = world.x - pointerOp.startWorldX;
        const dy = world.y - pointerOp.startWorldY;
        const h = pointerOp.handle;
        let x = pointerOp.origX;
        let y = pointerOp.origY;
        let w = pointerOp.origW;
        let ht = pointerOp.origH;

        if (h.includes("e")) w = Math.max(16, snapValue(pointerOp.origW + dx, gs));
        if (h.includes("s")) ht = Math.max(12, snapValue(pointerOp.origH + dy, gs));
        if (h.includes("w")) {
          const nw = Math.max(16, snapValue(pointerOp.origW - dx, gs));
          x = pointerOp.origX + (pointerOp.origW - nw);
          w = nw;
        }
        if (h.includes("n")) {
          const nh = Math.max(12, snapValue(pointerOp.origH - dy, gs));
          y = pointerOp.origY + (pointerOp.origH - nh);
          ht = nh;
        }

        pointerOp.el.x = x;
        pointerOp.el.y = y;
        pointerOp.el.w = w;
        pointerOp.el.h = ht;

        const domEl = document.querySelector(`.canvas-element[data-element-id="${pointerOp.el.id}"]`);
        if (domEl) {
          domEl.style.left = x + "px";
          domEl.style.top = y + "px";
          domEl.style.width = w + "px";
          domEl.style.height = ht + "px";
          const dim = domEl.querySelector(".element-dim-badge");
          if (dim) dim.textContent = `${formatUnit(w)} × ${formatUnit(ht)}`;
        }
        renderGuidesAndMeasurements();
        renderInspector();
      } else if (pointerOp.mode === "measure" || pointerOp.mode === "calibrate") {
        pointerOp.lineObj.x2 = world.x;
        pointerOp.lineObj.y2 = world.y;
        renderGuidesAndMeasurements();
      }
    });

    window.addEventListener("pointerup", (e) => {
      activeTouches.delete(e.pointerId);
      vp.classList.remove("is-panning");
      if (!pointerOp) return;

      if (pointerOp.mode === "drag" && pointerOp.moved) {
        const ab = findArtboardAtPoint(pointerOp.el.x + pointerOp.el.w / 2, pointerOp.el.y + pointerOp.el.h / 2);
        if (ab) pointerOp.el.artboardId = ab.id;
        state.activeGuides = [];
        pushHistory();
        renderAll();
      } else if (pointerOp.mode === "resize") {
        pushHistory();
        renderAll();
      } else if (pointerOp.mode === "calibrate") {
        const dist = Math.round(Math.hypot(pointerOp.lineObj.x2 - pointerOp.lineObj.x1, pointerOp.lineObj.y2 - pointerOp.lineObj.y1));
        if (dist >= 5) {
          $("calPixelInput").value = dist;
          switchLeftTab("drawing");
          showToast(`Ölçülən məsafə: ${dist} px. İndi real ölçünü daxil edib "Miqyası tətbiq et" düyməsinə klikləyin.`, "success");
        }
        setCanvasTool("select");
      }

      pointerOp = null;
    });

    // Təkərlə zoom (Ctrl+Wheel) və ya normal sürüşdürmə
    vp.addEventListener("wheel", (e) => {
      e.preventDefault();
      if (e.ctrlKey || e.metaKey) {
        const factor = e.deltaY < 0 ? 1.12 : 0.89;
        setZoom(state.view.zoom * factor, e.clientX, e.clientY);
      } else {
        state.view.panX -= e.deltaX;
        state.view.panY -= e.deltaY;
        applyCanvasTransform();
      }
    }, { passive: false });

    // İki dəfə kliklədikdə mətn redaktəsini fokusla
    vp.addEventListener("dblclick", (e) => {
      const elNode = e.target.closest(".canvas-element");
      if (!elNode) return;
      const propText = $("propText");
      if (propText && !$("propContentSection").classList.contains("hidden")) {
        propText.focus();
        propText.select();
      }
    });
  }

  /* ------------------------------------------------------------------------
     14. XROMOTOLOGİYA — RƏNG NƏZƏRİYYƏSİ (HEX / RGB / HSL / WCAG)
     ------------------------------------------------------------------------ */
  function normalizeHex(val, fallback) {
    if (!val || typeof val !== "string") return fallback || "#6366f1";
    const cleaned = val.trim();
    if (/^#[0-9a-fA-F]{6}$/.test(cleaned)) return cleaned.toLowerCase();
    if (/^#[0-9a-fA-F]{3}$/.test(cleaned)) {
      return ("#" + cleaned[1] + cleaned[1] + cleaned[2] + cleaned[2] + cleaned[3] + cleaned[3]).toLowerCase();
    }
    return fallback || "#6366f1";
  }

  function hexToRgb(hex) {
    const h = normalizeHex(hex, "#6366f1").slice(1);
    return {
      r: parseInt(h.slice(0, 2), 16),
      g: parseInt(h.slice(2, 4), 16),
      b: parseInt(h.slice(4, 6), 16)
    };
  }

  function rgbToHex(r, g, b) {
    const toH = (n) => clamp(Math.round(n), 0, 255).toString(16).padStart(2, "0");
    return "#" + toH(r) + toH(g) + toH(b);
  }

  function rgbToHsl(r, g, b) {
    const rn = r / 255, gn = g / 255, bn = b / 255;
    const max = Math.max(rn, gn, bn), min = Math.min(rn, gn, bn);
    let h = 0, s = 0;
    const l = (max + min) / 2;
    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      if (max === rn) h = ((gn - bn) / d + (gn < bn ? 6 : 0)) * 60;
      else if (max === gn) h = ((bn - rn) / d + 2) * 60;
      else h = ((rn - gn) / d + 4) * 60;
    }
    return { h: Math.round(h), s: Math.round(s * 100), l: Math.round(l * 100) };
  }

  function hslToHex(h, s, l) {
    const hn = ((h % 360) + 360) % 360;
    const sn = clamp(s, 0, 100) / 100;
    const ln = clamp(l, 0, 100) / 100;
    const c = (1 - Math.abs(2 * ln - 1)) * sn;
    const x = c * (1 - Math.abs(((hn / 60) % 2) - 1));
    const m = ln - c / 2;
    let r = 0, g = 0, b = 0;
    if (hn < 60) { r = c; g = x; }
    else if (hn < 120) { r = x; g = c; }
    else if (hn < 180) { g = c; b = x; }
    else if (hn < 240) { g = x; b = c; }
    else if (hn < 300) { r = x; b = c; }
    else { r = c; b = x; }
    return rgbToHex((r + m) * 255, (g + m) * 255, (b + m) * 255);
  }

  function generateColorHarmony(baseHex, scheme) {
    const { r, g, b } = hexToRgb(baseHex);
    const { h, s, l } = rgbToHsl(r, g, b);
    const roles = ["Primary", "Secondary", "Accent", "Surface", "Dark"];

    let colors = [];
    switch (scheme) {
      case "analogous":
        colors = [
          hslToHex(h, s, l),
          hslToHex(h + 30, s, l),
          hslToHex(h - 30, s, l),
          hslToHex(h + 15, Math.max(20, s - 25), Math.min(92, l + 28)),
          hslToHex(h - 15, s, Math.max(16, l - 28))
        ];
        break;
      case "complementary":
        colors = [
          hslToHex(h, s, l),
          hslToHex(h + 180, s, l),
          hslToHex(h, s, Math.min(85, l + 20)),
          hslToHex(h + 180, Math.max(20, s - 20), Math.min(92, l + 26)),
          hslToHex(h, s, Math.max(15, l - 30))
        ];
        break;
      case "splitComplementary":
        colors = [
          hslToHex(h, s, l),
          hslToHex(h + 150, s, l),
          hslToHex(h + 210, s, l),
          hslToHex(h, Math.max(15, s - 30), 92),
          hslToHex(h + 180, s, 20)
        ];
        break;
      case "triadic":
        colors = [
          hslToHex(h, s, l),
          hslToHex(h + 120, s, l),
          hslToHex(h + 240, s, l),
          hslToHex(h, Math.max(15, s - 30), 92),
          hslToHex(h + 120, s, 20)
        ];
        break;
      case "tetradic":
        colors = [
          hslToHex(h, s, l),
          hslToHex(h + 90, s, l),
          hslToHex(h + 180, s, l),
          hslToHex(h + 270, s, l),
          hslToHex(h, Math.max(15, s - 35), 18)
        ];
        break;
      default: // monochromatic
        colors = [
          hslToHex(h, s, l),
          hslToHex(h, Math.max(15, s - 12), Math.min(82, l + 16)),
          hslToHex(h, Math.min(100, s + 8), Math.max(24, l - 14)),
          hslToHex(h, Math.max(12, s - 28), 93),
          hslToHex(h, s, 16)
        ];
    }

    return colors.map((c, idx) => ({ hex: c.toUpperCase(), role: roles[idx] || "Color" }));
  }

  function calcContrastRatio(hex1, hex2) {
    const lum = (hex) => {
      const { r, g, b } = hexToRgb(hex);
      const a = [r, g, b].map((v) => {
        const s = v / 255;
        return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
      });
      return 0.2126 * a[0] + 0.7152 * a[1] + 0.0722 * a[2];
    };
    const l1 = lum(hex1);
    const l2 = lum(hex2);
    return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
  }

  function updateColorStudioUI(hex) {
    const clean = normalizeHex(hex, "#6366f1");
    state.colorStudio.activeHex = clean.toUpperCase();
    const { r, g, b } = hexToRgb(clean);
    const { h, s, l } = rgbToHsl(r, g, b);

    $("csBaseColorPicker").value = clean;
    $("csHexInput").value = clean.toUpperCase();
    $("csRgbInput").value = `rgb(${r}, ${g}, ${b})`;
    $("csHslInput").value = `hsl(${h}, ${s}%, ${l}%)`;

    const swatches = generateColorHarmony(clean, state.colorStudio.scheme);
    const grid = $("csGeneratedSwatches");
    grid.innerHTML = "";
    swatches.forEach((sw) => {
      const card = document.createElement("div");
      card.className = "swatch-card" + (sw.hex === state.colorStudio.activeHex ? " active" : "");
      card.innerHTML = `<div class="swatch-color-box"></div><div class="swatch-info"><span class="swatch-role">${sw.role}</span>${sw.hex}</div>`;
      card.querySelector(".swatch-color-box").style.backgroundColor = sw.hex;
      card.addEventListener("click", () => {
        state.colorStudio.activeHex = sw.hex;
        $("csBaseColorPicker").value = sw.hex.toLowerCase();
        $("csHexInput").value = sw.hex;
        const rgb = hexToRgb(sw.hex);
        const hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);
        $("csRgbInput").value = `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`;
        $("csHslInput").value = `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`;
        grid.querySelectorAll(".swatch-card").forEach((c) => c.classList.remove("active"));
        card.classList.add("active");
        showToast(`Seçilmiş rəng: ${sw.hex}`);
      });
      grid.appendChild(card);
    });
  }

  function updateGradientPreview() {
    const c1 = $("csGradColor1").value;
    const c2 = $("csGradColor2").value;
    const ang = $("csGradAngle").value;
    $("csGradAngleVal").textContent = ang + "°";
    const css = `linear-gradient(${ang}deg, ${c1}, ${c2})`;
    $("csGradientPreview").style.background = css;
    return css;
  }

  function updateContrastChecker() {
    const txt = normalizeHex($("csContrastText").value, "#ffffff");
    const bg = normalizeHex($("csContrastBg").value, "#4f46e5");
    $("csContrastTextHex").value = txt.toUpperCase();
    $("csContrastBgHex").value = bg.toUpperCase();

    const box = $("csContrastPreviewBox");
    box.style.color = txt;
    box.style.backgroundColor = bg;

    const ratio = calcContrastRatio(txt, bg);
    $("csContrastRatio").textContent = ratio.toFixed(2) + ":1";

    const setBadge = (id, pass) => {
      const el = $(id);
      el.classList.toggle("pass", pass);
      el.classList.toggle("fail", !pass);
    };
    setBadge("csBadgeAA", ratio >= 4.5);
    setBadge("csBadgeAALarge", ratio >= 3.0);
    setBadge("csBadgeAAA", ratio >= 7.0);
    $("csContrastWarning").classList.toggle("hidden", ratio >= 4.5);
  }

  function renderPresetAndSavedPalettes() {
    const pGrid = $("csPresetPalettes");
    pGrid.innerHTML = "";
    PRESET_PALETTES.forEach((pal) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "palette-preset-card";
      btn.innerHTML = `<div class="palette-dots">${pal.colors.map(() => "<span></span>").join("")}</div><strong>${escapeHtml(pal.name)}</strong>`;
      btn.querySelectorAll(".palette-dots span").forEach((sp, i) => {
        sp.style.backgroundColor = pal.colors[i];
      });
      btn.addEventListener("click", () => {
        updateColorStudioUI(pal.colors[0]);
        showToast(`"${pal.name}" palitrası yükləndi.`);
      });
      pGrid.appendChild(btn);
    });

    const sList = $("csSavedPalettes");
    const saved = state.settings.savedPalettes || [];
    if (!saved.length) {
      sList.innerHTML = `<p class="helper-note">Hələ saxlanmış şəxsi palitranız yoxdur.</p>`;
      return;
    }
    sList.innerHTML = "";
    saved.forEach((pal, idx) => {
      const row = document.createElement("div");
      row.className = "saved-palette-row";
      row.innerHTML = `
        <div class="item-main-info">
          <div class="palette-dots" style="width:90px;margin:0">${pal.colors.map(() => "<span></span>").join("")}</div>
          <span class="item-name-text">${escapeHtml(pal.name)}</span>
        </div>
        <div class="item-actions">
          <button class="mini-btn" data-load-pal="${idx}" type="button">Yüklə</button>
          <button class="tiny-icon-btn danger" data-del-pal="${idx}" type="button">✕</button>
        </div>
      `;
      row.querySelectorAll(".palette-dots span").forEach((sp, i) => {
        sp.style.backgroundColor = pal.colors[i];
      });
      sList.appendChild(row);
    });
  }

  /* ------------------------------------------------------------------------
     15. DİZAYNA GİRİŞ — PRİNSİPLƏR MODULU
     ------------------------------------------------------------------------ */
  function renderDesignPrinciples() {
    const grid = $("principlesGrid");
    if (!grid) return;
    grid.innerHTML = "";

    let checkedCount = 0;
    DESIGN_PRINCIPLES.forEach((p) => {
      const isChecked = !!state.settings.checkedPrinciples[p.id];
      if (isChecked) checkedCount++;

      const card = document.createElement("div");
      card.className = "principle-card" + (isChecked ? " checked" : "");
      card.innerHTML = `
        <div class="principle-head">
          <h4>${escapeHtml(p.title)}</h4>
          <label class="checkbox-label">
            <input type="checkbox" data-principle-check="${p.id}" ${isChecked ? "checked" : ""}>
            <span>Yoxlandı</span>
          </label>
        </div>
        <p class="principle-desc">${escapeHtml(p.desc)}</p>
        <div class="principle-visual">${buildPrincipleMiniVisual(p.sample)}</div>
      `;
      grid.appendChild(card);
    });

    const cnt = $("principlesCheckedCount");
    if (cnt) cnt.textContent = `${checkedCount} / ${DESIGN_PRINCIPLES.length}`;
  }

  function buildPrincipleMiniVisual(kind) {
    const bar = (w, h, op) => `<span style="display:inline-block;width:${w}px;height:${h}px;border-radius:4px;background:var(--accent);opacity:${op}"></span>`;
    switch (kind) {
      case "alignment": return `${bar(38, 10, 0.9)}${bar(38, 10, 0.6)}${bar(38, 10, 0.4)}`;
      case "contrast": return `<span style="padding:4px 10px;border-radius:6px;background:#0f172a;color:#ffffff;font-weight:700;font-size:11px">AAA 12:1</span>${bar(44, 10, 0.25)}`;
      case "hierarchy": return `<strong style="font-size:16px">H1</strong><strong style="font-size:13px;opacity:0.8">H2</strong><span style="font-size:11px;opacity:0.6">Body</span>`;
      case "balance": return `${bar(52, 16, 0.85)}${bar(52, 16, 0.85)}`;
      case "proximity": return `<div style="display:flex;gap:3px">${bar(18, 16, 0.9)}${bar(18, 16, 0.9)}</div><div style="display:flex;gap:3px">${bar(18, 16, 0.45)}${bar(18, 16, 0.45)}</div>`;
      case "repetition": return `${bar(24, 24, 0.8)}${bar(24, 24, 0.8)}${bar(24, 24, 0.8)}${bar(24, 24, 0.8)}`;
      case "whitespace": return `<div style="margin:0 auto">${bar(64, 12, 0.9)}</div>`;
      case "consistency": return `<span style="padding:3px 9px;border-radius:6px;background:var(--accent);color:#fff;font-size:10px">Düymə</span><span style="padding:3px 9px;border-radius:6px;background:var(--accent);color:#fff;font-size:10px">Düymə</span>`;
      case "typography": return `<span style="font-weight:800;font-size:15px">Aa</span><span style="font-size:11px;opacity:0.75">36px · 24px · 16px · 12px</span>`;
      default: return `${bar(12, 22, 0.9)}${bar(12, 14, 0.6)}${bar(12, 22, 0.9)}${bar(12, 14, 0.6)}${bar(12, 22, 0.9)}`;
    }
  }

  /* ------------------------------------------------------------------------
     16. ŞƏKİL REDAKTƏ STUDİYASI (PHOTOSHOP ALƏTLƏRİ)
     ------------------------------------------------------------------------ */
  function openImageStudio(targetEl) {
    const sel = $("isExistingSelect");
    const assetKeys = Object.keys(state.assets);
    sel.innerHTML = `<option value="">Layihə şəkillərindən seç...</option>` +
      assetKeys.map((k) => `<option value="${k}">${escapeHtml(state.assets[k].name)}</option>`).join("");

    resetImageStudioControls();
    state.imageStudio.targetElementId = targetEl ? targetEl.id : null;

    if (targetEl && targetEl.assetId && state.assets[targetEl.assetId]) {
      sel.value = targetEl.assetId;
      loadImageIntoStudio(targetEl.assetId);
    } else if (assetKeys.length) {
      sel.value = assetKeys[0];
      loadImageIntoStudio(assetKeys[0]);
    } else {
      state.imageStudio.originalImg = null;
      $("imageStudioEmpty").classList.remove("hidden");
    }
    openModal("imageStudioModal");
  }

  function resetImageStudioControls() {
    const is = state.imageStudio;
    is.brightness = 100; is.contrast = 100; is.saturation = 100;
    is.grayscale = 0; is.blur = 0; is.opacity = 100;
    is.rotate = 0; is.flipH = false; is.flipV = false;
    is.cropX = 0; is.cropY = 0; is.cropW = 100; is.cropH = 100;

    $("isBrightness").value = 100; $("isBrightnessVal").textContent = "100%";
    $("isContrast").value = 100; $("isContrastVal").textContent = "100%";
    $("isSaturation").value = 100; $("isSaturationVal").textContent = "100%";
    $("isGrayscale").value = 0; $("isGrayscaleVal").textContent = "0%";
    $("isBlur").value = 0; $("isBlurVal").textContent = "0px";
    $("isOpacity").value = 100; $("isOpacityVal").textContent = "100%";
    $("isCropX").value = 0; $("isCropY").value = 0;
    $("isCropW").value = 100; $("isCropH").value = 100;
  }

  function loadImageIntoStudio(assetId) {
    const asset = state.assets[assetId];
    if (!asset || !asset.dataUrl) return;
    const img = new Image();
    img.onload = () => {
      state.imageStudio.sourceAssetId = assetId;
      state.imageStudio.originalImg = img;
      state.imageStudio.resizeW = Math.min(1200, img.naturalWidth);
      state.imageStudio.resizeH = Math.round(state.imageStudio.resizeW * (img.naturalHeight / img.naturalWidth));
      $("isResizeW").value = state.imageStudio.resizeW;
      $("isResizeH").value = state.imageStudio.resizeH;
      $("imageStudioEmpty").classList.add("hidden");
      renderImageStudioCanvas();
    };
    img.src = asset.dataUrl;
  }

  function renderImageStudioCanvas() {
    const is = state.imageStudio;
    const canvas = $("imageStudioCanvas");
    if (!is.originalImg || !canvas) return;

    const img = is.originalImg;
    const sx = (clamp(is.cropX, 0, 90) / 100) * img.naturalWidth;
    const sy = (clamp(is.cropY, 0, 90) / 100) * img.naturalHeight;
    const sw = Math.max(10, (clamp(is.cropW, 10, 100) / 100) * img.naturalWidth - Math.max(0, sx + (is.cropW / 100) * img.naturalWidth - img.naturalWidth));
    const sh = Math.max(10, (clamp(is.cropH, 10, 100) / 100) * img.naturalHeight - Math.max(0, sy + (is.cropH / 100) * img.naturalHeight - img.naturalHeight));

    const outW = clamp(Number($("isResizeW").value) || 640, 32, 2400);
    const outH = clamp(Number($("isResizeH").value) || 420, 32, 2400);

    const rot90 = Math.abs(is.rotate % 180) === 90;
    canvas.width = rot90 ? outH : outW;
    canvas.height = rot90 ? outW : outH;

    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.save();
    ctx.filter = `brightness(${is.brightness}%) contrast(${is.contrast}%) saturate(${is.saturation}%) grayscale(${is.grayscale}%) blur(${is.blur}px)`;
    ctx.globalAlpha = is.opacity / 100;
    ctx.translate(canvas.width / 2, canvas.height / 2);
    ctx.rotate((is.rotate * Math.PI) / 180);
    ctx.scale(is.flipH ? -1 : 1, is.flipV ? -1 : 1);
    ctx.drawImage(img, sx, sy, Math.max(1, sw), Math.max(1, sh), -outW / 2, -outH / 2, outW, outH);
    ctx.restore();

    $("isImageMeta").textContent = `Orijinal: ${img.naturalWidth}×${img.naturalHeight} px · Çıxış: ${canvas.width}×${canvas.height} px · Bucaq: ${is.rotate}°`;
  }

  /* ------------------------------------------------------------------------
     17. İNTERAKTİV PROTOTİP VƏ RESPONSIVE ÖNİZLƏMƏ
     ------------------------------------------------------------------------ */
  function openPreviewMode() {
    const proj = getActiveProject();
    const ab = getActiveArtboard();
    if (!proj || !ab) return;

    state.preview.active = true;
    state.preview.screenId = ab.id;
    state.preview.historyStack = [ab.id];
    state.preview.openModalId = null;

    const sel = $("previewScreenSelect");
    sel.innerHTML = proj.artboards.map((a) => `<option value="${a.id}">${escapeHtml(a.name)}</option>`).join("");
    sel.value = ab.id;

    $("previewOverlay").classList.remove("hidden");
    renderPreviewScreen();
  }

  function renderPreviewScreen() {
    const proj = getActiveProject();
    if (!proj) return;
    const ab = proj.artboards.find((a) => a.id === state.preview.screenId) || proj.artboards[0];
    if (!ab) return;

    $("previewScreenSelect").value = ab.id;
    $("btnPreviewBack").disabled = state.preview.historyStack.length <= 1;

    const deviceSpecs = {
      desktop: { w: 1280, h: 820, label: "Desktop · ≥1200px" },
      laptop: { w: 1024, h: 720, label: "Laptop · 1024px" },
      tablet: { w: 768, h: 960, label: "Tablet · 768px" },
      mobile: { w: 390, h: 800, label: "Mobile · 390px" }
    };
    const spec = deviceSpecs[state.preview.device] || deviceSpecs.desktop;
    $("previewBreakpointBadge").textContent = spec.label;

    const frame = $("previewDeviceFrame");
    const maxAvailW = Math.max(300, window.innerWidth - 48);
    const frameW = Math.min(spec.w, maxAvailW);
    frame.style.width = frameW + "px";
    frame.style.height = Math.min(spec.h, window.innerHeight - 104) + "px";

    const scaleRatio = frameW / ab.w;
    const canvas = $("previewScreenCanvas");
    canvas.innerHTML = "";
    canvas.style.width = ab.w + "px";
    canvas.style.height = ab.h + "px";
    canvas.style.backgroundColor = ab.bg || "#ffffff";
    canvas.style.transform = `scale(${scaleRatio})`;

    const screenEls = proj.elements.filter((el) => el.visible !== false && el.artboardId === ab.id && el.type !== "annotation");
    // Modal kimi təyin olunmuş və açılmamış elementləri ayrıca modal overlay-da göstər
    const modalTargets = new Set(proj.elements.filter((e) => e.prototype && e.prototype.action === "openModal").map((e) => e.prototype.targetModalId));

    screenEls.forEach((el) => {
      if (modalTargets.has(el.id)) return; // Yalnız modal açılanda göstərilir
      const node = createPreviewElementNode(el, ab);
      canvas.appendChild(node);
    });

    // Açıq modal varsa göstər
    const modalBackdrop = $("previewModalBackdrop");
    modalBackdrop.innerHTML = "";
    if (state.preview.openModalId) {
      const mEl = proj.elements.find((e) => e.id === state.preview.openModalId);
      if (mEl) {
        modalBackdrop.classList.remove("hidden");
        const mBox = document.createElement("div");
        mBox.style.width = Math.min(mEl.w, frameW - 32) + "px";
        mBox.style.minHeight = mEl.h + "px";
        mBox.style.background = mEl.bg || "#ffffff";
        mBox.style.color = mEl.color || "#0f172a";
        mBox.style.borderRadius = (mEl.radius || 16) + "px";
        mBox.style.padding = (mEl.padding || 20) + "px";
        mBox.style.boxShadow = "0 20px 50px rgba(0,0,0,0.45)";
        mBox.innerHTML = buildElementInnerMarkup(mEl);

        const closeBtn = document.createElement("button");
        closeBtn.type = "button";
        closeBtn.className = "mini-btn primary mt-md";
        closeBtn.textContent = "Bağla";
        closeBtn.addEventListener("click", () => {
          state.preview.openModalId = null;
          renderPreviewScreen();
        });
        mBox.appendChild(closeBtn);
        modalBackdrop.appendChild(mBox);
      } else {
        modalBackdrop.classList.add("hidden");
      }
    } else {
      modalBackdrop.classList.add("hidden");
    }
  }

  function createPreviewElementNode(el, ab) {
    const div = document.createElement("div");
    const hasAction = el.prototype && el.prototype.action && el.prototype.action !== "none";
    const hoverCls = el.prototype && el.prototype.hover && el.prototype.hover !== "none" ? " hover-" + el.prototype.hover : "";
    div.className = "preview-el" + (hasAction ? " is-interactive" : "") + hoverCls;
    applyElementStyles(div, el);
    div.style.left = (el.x - ab.x) + "px";
    div.style.top = (el.y - ab.y) + "px";

    const inner = document.createElement("div");
    inner.className = "canvas-element-inner";
    inner.innerHTML = buildElementInnerMarkup(el);
    div.appendChild(inner);

    if (hasAction) {
      div.addEventListener("click", (e) => {
        e.stopPropagation();
        const act = el.prototype.action;
        if (act === "navigate" && el.prototype.targetScreenId) {
          state.preview.screenId = el.prototype.targetScreenId;
          state.preview.historyStack.push(el.prototype.targetScreenId);
          state.preview.openModalId = null;
          renderPreviewScreen();
        } else if (act === "openModal" && el.prototype.targetModalId) {
          state.preview.openModalId = el.prototype.targetModalId;
          renderPreviewScreen();
        } else if (act === "closeModal") {
          state.preview.openModalId = null;
          renderPreviewScreen();
        } else if (act === "back") {
          if (state.preview.historyStack.length > 1) {
            state.preview.historyStack.pop();
            state.preview.screenId = state.preview.historyStack[state.preview.historyStack.length - 1];
            state.preview.openModalId = null;
            renderPreviewScreen();
          } else if (el.prototype.targetScreenId) {
            state.preview.screenId = el.prototype.targetScreenId;
            renderPreviewScreen();
          }
        }
      });
    }
    return div;
  }

  /* ------------------------------------------------------------------------
     18. İXRAC VƏ İDXAL SİSTEMİ (PNG, SVG, JSON)
     ------------------------------------------------------------------------ */
  function getExportBoundsAndItems(scope) {
    const proj = getActiveProject();
    if (!proj) return null;

    if (scope === "selected" && state.selection.type === "element") {
      const el = proj.elements.find((e) => e.id === state.selection.id);
      if (!el) return null;
      return { x: el.x, y: el.y, w: el.w, h: el.h, bg: "transparent", artboards: [], elements: [el], filename: el.name };
    }

    if (scope === "full") {
      let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
      proj.artboards.forEach((ab) => {
        minX = Math.min(minX, ab.x); minY = Math.min(minY, ab.y);
        maxX = Math.max(maxX, ab.x + ab.w); maxY = Math.max(maxY, ab.y + ab.h);
      });
      if (!isFinite(minX)) { minX = 0; minY = 0; maxX = 1280; maxY = 800; }
      return {
        x: minX,
        y: minY,
        w: maxX - minX,
        h: maxY - minY,
        bg: "#f1f5f9",
        artboards: proj.artboards,
        elements: proj.elements.filter((e) => e.visible !== false),
        filename: proj.name + "_full"
      };
    }

    const ab = getActiveArtboard();
    if (!ab) return null;
    return {
      x: ab.x,
      y: ab.y,
      w: ab.w,
      h: ab.h,
      bg: ab.bg || "#ffffff",
      artboards: [ab],
      elements: proj.elements.filter((e) => e.visible !== false && e.artboardId === ab.id),
      filename: proj.name + "_" + ab.name
    };
  }

  function downloadBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function drawRoundedRect(ctx, x, y, w, h, r) {
    const rad = Math.min(r || 0, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.arcTo(x + w, y, x + w, y + h, rad);
    ctx.arcTo(x + w, y + h, x, y + h, rad);
    ctx.arcTo(x, y + h, x, y, rad);
    ctx.arcTo(x, y, x + w, y, rad);
    ctx.closePath();
  }

  async function exportAsPNG(scope) {
    const data = getExportBoundsAndItems(scope);
    if (!data) {
      showToast("İxrac üçün uyğun sahə və ya element seçilməyib.", "warning");
      return;
    }

    const scale = 2;
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(data.w * scale));
    canvas.height = Math.max(1, Math.round(data.h * scale));
    const ctx = canvas.getContext("2d");
    ctx.scale(scale, scale);

    if (data.bg !== "transparent") {
      ctx.fillStyle = data.bg;
      ctx.fillRect(0, 0, data.w, data.h);
    }

    data.artboards.forEach((ab) => {
      ctx.fillStyle = ab.bg || "#ffffff";
      ctx.fillRect(ab.x - data.x, ab.y - data.y, ab.w, ab.h);
    });

    for (const el of data.elements) {
      const rx = el.x - data.x;
      const ry = el.y - data.y;
      ctx.save();
      ctx.globalAlpha = (el.opacity !== undefined ? el.opacity : 100) / 100;

      if ((el.type === "drawing" || el.type === "image") && state.assets[el.assetId]) {
        await new Promise((resolve) => {
          const img = new Image();
          img.onload = () => {
            ctx.drawImage(img, rx, ry, el.w, el.h);
            resolve();
          };
          img.onerror = resolve;
          img.src = state.assets[el.assetId].dataUrl;
        });
      } else if (el.type === "shape" && el.subtype === "circle") {
        ctx.beginPath();
        ctx.ellipse(rx + el.w / 2, ry + el.h / 2, el.w / 2, el.h / 2, 0, 0, Math.PI * 2);
        if (!el.bgTransparent && el.bg !== "transparent") {
          ctx.fillStyle = el.bg || "#6366f1";
          ctx.fill();
        }
        if (el.borderWidth > 0) {
          ctx.strokeStyle = el.borderColor || "#4f46e5";
          ctx.lineWidth = el.borderWidth;
          ctx.stroke();
        }
      } else if (el.type === "shape" && (el.subtype === "line" || el.subtype === "arrow")) {
        ctx.strokeStyle = el.borderColor || "#0f172a";
        ctx.lineWidth = Math.max(2, el.borderWidth || 2);
        ctx.beginPath();
        ctx.moveTo(rx, ry + el.h / 2);
        ctx.lineTo(rx + el.w, ry + el.h / 2);
        ctx.stroke();
      } else {
        drawRoundedRect(ctx, rx, ry, el.w, el.h, el.radius || 0);
        if (!el.bgTransparent && el.bg !== "transparent") {
          ctx.fillStyle = el.bg || "#ffffff";
          ctx.fill();
        }
        if ((el.borderWidth || 0) > 0) {
          ctx.strokeStyle = el.borderColor || "#cbd5e1";
          ctx.lineWidth = el.borderWidth;
          ctx.stroke();
        }
        if (el.text) {
          ctx.fillStyle = el.color || "#0f172a";
          ctx.font = `${el.fontWeight || "500"} ${el.fontSize || 14}px sans-serif`;
          ctx.textBaseline = "middle";
          ctx.textAlign = el.textAlign || "left";
          const pad = el.padding || 8;
          const tx = el.textAlign === "center" ? rx + el.w / 2 : el.textAlign === "right" ? rx + el.w - pad : rx + pad;
          const label = String(el.text).split("|")[0];
          ctx.fillText(label, tx, ry + el.h / 2, Math.max(10, el.w - pad * 2));
        }
      }
      ctx.restore();
    }

    canvas.toBlob((blob) => {
      if (blob) {
        downloadBlob(blob, sanitizeFileName(data.filename) + ".png");
        showToast("PNG faylı uğurla ixrac olundu.", "success");
      }
    }, "image/png");
  }

  function exportAsSVG(scope) {
    const data = getExportBoundsAndItems(scope);
    if (!data) {
      showToast("İxrac üçün uyğun sahə və ya element seçilməyib.", "warning");
      return;
    }

    const parts = [
      `<svg xmlns="http://www.w3.org/2000/svg" width="${Math.round(data.w)}" height="${Math.round(data.h)}" viewBox="0 0 ${Math.round(data.w)} ${Math.round(data.h)}">`
    ];

    if (data.bg !== "transparent") {
      parts.push(`<rect x="0" y="0" width="${data.w}" height="${data.h}" fill="${escapeHtml(data.bg)}"/>`);
    }

    data.artboards.forEach((ab) => {
      parts.push(`<rect x="${ab.x - data.x}" y="${ab.y - data.y}" width="${ab.w}" height="${ab.h}" fill="${escapeHtml(ab.bg || "#ffffff")}"/>`);
    });

    data.elements.forEach((el) => {
      const rx = Math.round(el.x - data.x);
      const ry = Math.round(el.y - data.y);
      const op = ((el.opacity !== undefined ? el.opacity : 100) / 100).toFixed(2);

      if ((el.type === "drawing" || el.type === "image") && state.assets[el.assetId]) {
        parts.push(`<image x="${rx}" y="${ry}" width="${el.w}" height="${el.h}" opacity="${op}" href="${state.assets[el.assetId].dataUrl}" preserveAspectRatio="xMidYMid meet"/>`);
      } else if (el.type === "shape" && el.subtype === "circle") {
        const fill = el.bgTransparent ? "none" : (el.bg || "#6366f1");
        parts.push(`<ellipse cx="${rx + el.w / 2}" cy="${ry + el.h / 2}" rx="${el.w / 2}" ry="${el.h / 2}" fill="${fill}" stroke="${el.borderColor || "none"}" stroke-width="${el.borderWidth || 0}" opacity="${op}"/>`);
      } else if (el.type === "shape" && (el.subtype === "line" || el.subtype === "arrow")) {
        parts.push(`<line x1="${rx}" y1="${ry + el.h / 2}" x2="${rx + el.w}" y2="${ry + el.h / 2}" stroke="${el.borderColor || "#0f172a"}" stroke-width="${Math.max(2, el.borderWidth || 2)}" opacity="${op}"/>`);
      } else {
        const fill = el.bgTransparent || el.bg === "transparent" ? "none" : (el.bg || "#ffffff");
        parts.push(`<rect x="${rx}" y="${ry}" width="${el.w}" height="${el.h}" rx="${el.radius || 0}" fill="${fill}" stroke="${el.borderWidth > 0 ? el.borderColor : "none"}" stroke-width="${el.borderWidth || 0}" opacity="${op}"/>`);
        if (el.text) {
          const pad = el.padding || 8;
          const anchor = el.textAlign === "center" ? "middle" : el.textAlign === "right" ? "end" : "start";
          const tx = el.textAlign === "center" ? rx + el.w / 2 : el.textAlign === "right" ? rx + el.w - pad : rx + pad;
          const label = String(el.text).split("|")[0];
          parts.push(`<text x="${tx}" y="${ry + el.h / 2 + (el.fontSize || 14) * 0.35}" fill="${el.color || "#0f172a"}" font-family="sans-serif" font-size="${el.fontSize || 14}" font-weight="${el.fontWeight || "500"}" text-anchor="${anchor}" opacity="${op}">${escapeHtml(label)}</text>`);
        }
      }
    });

    parts.push("</svg>");
    const blob = new Blob([parts.join("\n")], { type: "image/svg+xml;charset=utf-8" });
    downloadBlob(blob, sanitizeFileName(data.filename) + ".svg");
    showToast("SVG vektor faylı uğurla ixrac olundu.", "success");
  }

  function exportAsJSON() {
    const proj = getActiveProject();
    if (!proj) return;
    const usedAssets = {};
    proj.elements.forEach((el) => {
      if (el.assetId && state.assets[el.assetId]) {
        usedAssets[el.assetId] = state.assets[el.assetId];
      }
    });
    const payload = {
      studio: "Günay Design Studio",
      version: "1.0",
      exportedAt: new Date().toISOString(),
      project: proj,
      assets: usedAssets
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    downloadBlob(blob, sanitizeFileName(proj.name) + ".json");
    showToast("JSON layihə faylı ixrac olundu.", "success");
  }

  function importFromJSONFile(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(ev.target.result);
        const importedProj = parsed.project || parsed;
        if (!importedProj || !Array.isArray(importedProj.artboards) || !Array.isArray(importedProj.elements)) {
          throw new Error("Format uyğun deyil");
        }
        importedProj.id = uid("proj");
        importedProj.updatedAt = new Date().toISOString();
        if (parsed.assets && typeof parsed.assets === "object") {
          Object.assign(state.assets, parsed.assets);
        }
        state.projects.unshift(importedProj);
        state.activeProjectId = importedProj.id;
        state.selection = { type: null, id: null };
        resetHistory();
        renderAll();
        fitToScreen();
        saveToStorage(false);
        closeModal("projectsModal");
        closeModal("exportModal");
        showToast(`"${importedProj.name}" layihəsi uğurla idxal olundu.`, "success");
      } catch (_) {
        showToast("JSON faylı oxunmadı. Düzgün Günay Design Studio faylı seçin.", "error");
      }
    };
    reader.readAsText(file);
  }

  function sanitizeFileName(name) {
    return String(name || "gunay_design").replace(/[^a-zA-Z0-9əöüğçşıƏÖÜĞÇŞİ_-]+/g, "_");
  }

  /* ------------------------------------------------------------------------
     19. LAYİHƏ İDARƏETMƏ MODALI
     ------------------------------------------------------------------------ */
  function renderProjectsModal() {
    const list = $("projectsList");
    if (!list) return;
    list.innerHTML = "";

    state.projects.forEach((p) => {
      const isAct = p.id === state.activeProjectId;
      const card = document.createElement("div");
      card.className = "project-row-card" + (isAct ? " active" : "");
      card.innerHTML = `
        <div class="project-row-meta">
          <strong>${escapeHtml(p.name)}</strong>
          <p>${escapeHtml(p.description || "Təsvir əlavə edilməyib")}</p>
          <span>${p.artboards.length} artboard · ${p.elements.length} element · Son redaktə: ${formatDate(p.updatedAt)}</span>
        </div>
        <div class="project-row-actions">
          <button class="mini-btn primary" data-proj-act="open" data-proj-id="${p.id}" type="button">${isAct ? "Aktivdir" : "Aç"}</button>
          <button class="mini-btn" data-proj-act="duplicate" data-proj-id="${p.id}" type="button">Kopyala</button>
          <button class="mini-btn" data-proj-act="rename" data-proj-id="${p.id}" type="button">Adını dəyiş</button>
          <button class="mini-btn danger" data-proj-act="delete" data-proj-id="${p.id}" type="button">Sil</button>
        </div>
      `;
      list.appendChild(card);
    });
  }

  /* ------------------------------------------------------------------------
     20. MODAL, DRAWER VƏ TAB İDARƏÇİLƏRİ
     ------------------------------------------------------------------------ */
  function openModal(id) {
    const el = $(id);
    if (el) el.classList.remove("hidden");
  }

  function closeModal(id) {
    const el = $(id);
    if (el) el.classList.add("hidden");
  }

  function switchLeftTab(tabKey) {
    document.querySelectorAll("[data-left-tab]").forEach((b) => {
      const act = b.dataset.leftTab === tabKey;
      b.classList.toggle("active", act);
      b.setAttribute("aria-selected", String(act));
    });
    const map = { tools: "leftTabTools", components: "leftTabComponents", layers: "leftTabLayers", drawing: "leftTabDrawing" };
    Object.keys(map).forEach((k) => {
      const pane = $(map[k]);
      if (pane) pane.classList.toggle("active", k === tabKey);
    });
  }

  function switchRightTab(tabKey) {
    document.querySelectorAll("[data-right-tab]").forEach((b) => {
      const act = b.dataset.rightTab === tabKey;
      b.classList.toggle("active", act);
      b.setAttribute("aria-selected", String(act));
    });
    $("rightTabDesign").classList.toggle("active", tabKey === "design");
    $("rightTabPrototype").classList.toggle("active", tabKey === "prototype");
  }

  function closeMobileDrawers() {
    $("leftPanel").classList.remove("drawer-open");
    $("rightPanel").classList.remove("drawer-open");
    $("mobileBackdrop").classList.remove("open");
  }

  /* ------------------------------------------------------------------------
     21. HADİSƏ DİNLƏYİCİLƏRİ (EVENT LISTENERS)
     ------------------------------------------------------------------------ */
  function bindEvents() {
    // Modal bağlama
    document.querySelectorAll("[data-close-modal]").forEach((btn) => {
      btn.addEventListener("click", () => closeModal(btn.dataset.closeModal));
    });
    document.querySelectorAll(".modal-overlay").forEach((ov) => {
      ov.addEventListener("click", (e) => {
        if (e.target === ov) ov.classList.add("hidden");
      });
    });

    // Sol / Sağ panellərin tabları
    document.querySelectorAll("[data-left-tab]").forEach((btn) => {
      btn.addEventListener("click", () => switchLeftTab(btn.dataset.leftTab));
    });
    document.querySelectorAll("[data-right-tab]").forEach((btn) => {
      btn.addEventListener("click", () => switchRightTab(btn.dataset.rightTab));
    });

    // Mobil drawer-lar
    $("btnMobileLeftDrawer").addEventListener("click", () => {
      $("rightPanel").classList.remove("drawer-open");
      const open = $("leftPanel").classList.toggle("drawer-open");
      $("mobileBackdrop").classList.toggle("open", open);
    });
    $("btnMobileRightDrawer").addEventListener("click", () => {
      $("leftPanel").classList.remove("drawer-open");
      const open = $("rightPanel").classList.toggle("drawer-open");
      $("mobileBackdrop").classList.toggle("open", open);
    });
    $("mobileBackdrop").addEventListener("click", closeMobileDrawers);

    // Üst Toolbar
    $("btnNewProject").addEventListener("click", () => { renderProjectsModal(); openModal("projectsModal"); $("newProjectNameInput").focus(); });
    $("btnOpenProjects").addEventListener("click", () => { renderProjectsModal(); openModal("projectsModal"); });
    $("btnProjectTitle").addEventListener("click", () => { renderProjectsModal(); openModal("projectsModal"); });
    $("btnSaveProject").addEventListener("click", () => saveToStorage(true));
    $("btnUndo").addEventListener("click", undo);
    $("btnRedo").addEventListener("click", redo);

    $("btnZoomIn").addEventListener("click", () => setZoom(state.view.zoom * 1.18));
    $("btnZoomOut").addEventListener("click", () => setZoom(state.view.zoom / 1.18));
    $("btnZoomReset").addEventListener("click", () => setZoom(1));
    $("btnFitScreen").addEventListener("click", () => fitToScreen());

    $("btnToggleGrid").addEventListener("click", (e) => {
      state.view.showGrid = !state.view.showGrid;
      e.currentTarget.classList.toggle("active", state.view.showGrid);
      renderArtboards();
    });
    $("btnToggleRuler").addEventListener("click", (e) => {
      state.view.showRuler = !state.view.showRuler;
      e.currentTarget.classList.toggle("active", state.view.showRuler);
      document.querySelector(".canvas-workspace").classList.toggle("rulers-hidden", !state.view.showRuler);
      drawRulers();
    });
    $("btnToggleSnap").addEventListener("click", (e) => {
      state.view.snapToGrid = !state.view.snapToGrid;
      e.currentTarget.classList.toggle("active", state.view.snapToGrid);
      showToast(state.view.snapToGrid ? "Grid-ə yapışdırma aktivdir." : "Grid-ə yapışdırma deaktivdir.");
    });

    // Studiya modalları
    $("btnOpenColorStudio").addEventListener("click", () => {
      updateColorStudioUI(state.colorStudio.activeHex);
      updateGradientPreview();
      updateContrastChecker();
      renderPresetAndSavedPalettes();
      openModal("colorStudioModal");
    });
    $("btnOpenDesignPrinciples").addEventListener("click", () => {
      renderDesignPrinciples();
      openModal("designPrinciplesModal");
    });
    $("btnOpenImageStudio").addEventListener("click", () => {
      const proj = getActiveProject();
      const selEl = state.selection.type === "element" ? proj.elements.find((e) => e.id === state.selection.id) : null;
      openImageStudio(selEl && (selEl.type === "drawing" || selEl.type === "image") ? selEl : null);
    });
    $("btnOpenThemeStudio").addEventListener("click", () => {
      applySettingsToDom();
      openModal("themeStudioModal");
    });
    $("btnPreview").addEventListener("click", openPreviewMode);
    $("btnExport").addEventListener("click", () => openModal("exportModal"));

    // Sol alətlər
    document.querySelectorAll(".canvas-tool-btn").forEach((btn) => {
      btn.addEventListener("click", () => setCanvasTool(btn.dataset.tool));
    });
    $("btnCancelCanvasMode").addEventListener("click", () => setCanvasTool("select"));
    $("btnClearMeasurements").addEventListener("click", () => {
      state.measurements = [];
      renderGuidesAndMeasurements();
      showToast("Ölçü xətləri təmizləndi.");
    });

    document.querySelectorAll("[data-insert-shape]").forEach((btn) => {
      btn.addEventListener("click", () => insertShape(btn.dataset.insertShape));
    });
    document.querySelectorAll("[data-insert-text]").forEach((btn) => {
      btn.addEventListener("click", () => insertTextPreset(btn.dataset.insertText));
    });
    document.querySelectorAll("[data-insert-annotation]").forEach((btn) => {
      btn.addEventListener("click", () => insertAnnotation(btn.dataset.insertAnnotation));
    });

    // Komponent axtarışı və əlavə etmə
    $("componentSearchInput").addEventListener("input", (e) => renderComponentLibrary(e.target.value));
    $("componentLibraryList").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-insert-component]");
      if (btn) insertComponentByKey(btn.dataset.insertComponent);
    });

    // Artboard yaratma modalı
    const openAbModal = () => openModal("artboardModal");
    $("btnQuickAddArtboard").addEventListener("click", openAbModal);
    $("btnAddArtboardFromLayers").addEventListener("click", openAbModal);

    document.querySelectorAll(".preset-btn[data-ab-w]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".preset-btn[data-ab-w]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        $("newAbW").value = btn.dataset.abW;
        $("newAbH").value = btn.dataset.abH;
      });
    });

    $("btnConfirmAddArtboard").addEventListener("click", () => {
      const proj = getActiveProject();
      if (!proj) return;
      const name = $("newAbName").value.trim() || "Yeni Ekran";
      const role = $("newAbRole").value;
      const w = clamp(Number($("newAbW").value) || 1440, 240, 4000);
      const h = clamp(Number($("newAbH").value) || 900, 240, 6000);

      let nextX = 80;
      proj.artboards.forEach((a) => { nextX = Math.max(nextX, a.x + a.w + 100); });
      const newAb = { id: uid("ab"), name, role, x: nextX, y: 80, w, h, bg: "#ffffff" };
      proj.artboards.push(newAb);
      proj.activeArtboardId = newAb.id;
      state.selection = { type: "artboard", id: newAb.id };
      pushHistory();
      renderAll();
      fitToScreen(newAb);
      closeModal("artboardModal");
      showToast(`"${name}" (${w}×${h}) artboard-u yaradıldı.`, "success");
    });

    // Artboard siyahısı aksiyaları
    $("artboardList").addEventListener("click", (e) => {
      const proj = getActiveProject();
      if (!proj) return;
      const actBtn = e.target.closest("[data-ab-action]");
      if (actBtn) {
        e.stopPropagation();
        const id = actBtn.dataset.abId;
        const idx = proj.artboards.findIndex((a) => a.id === id);
        if (idx === -1) return;
        const act = actBtn.dataset.abAction;
        if (act === "up" && idx > 0) {
          [proj.artboards[idx - 1], proj.artboards[idx]] = [proj.artboards[idx], proj.artboards[idx - 1]];
        } else if (act === "down" && idx < proj.artboards.length - 1) {
          [proj.artboards[idx + 1], proj.artboards[idx]] = [proj.artboards[idx], proj.artboards[idx + 1]];
        } else if (act === "delete") {
          if (proj.artboards.length <= 1) {
            showToast("Layihədə ən azı 1 artboard qalmalıdır.", "warning");
            return;
          }
          proj.artboards.splice(idx, 1);
          proj.elements = proj.elements.filter((el) => el.artboardId !== id);
          proj.activeArtboardId = proj.artboards[0].id;
          state.selection = { type: null, id: null };
        }
        pushHistory();
        renderAll();
        return;
      }

      const row = e.target.closest("[data-ab-row-id]");
      if (row) {
        const ab = proj.artboards.find((a) => a.id === row.dataset.abRowId);
        if (ab) {
          proj.activeArtboardId = ab.id;
          state.selection = { type: "artboard", id: ab.id };
          renderAll();
          fitToScreen(ab);
        }
      }
    });

    // Laylar siyahısı aksiyaları
    $("layersList").addEventListener("click", (e) => {
      const proj = getActiveProject();
      if (!proj) return;
      const actBtn = e.target.closest("[data-layer-action]");
      if (actBtn) {
        e.stopPropagation();
        const id = actBtn.dataset.elId;
        const idx = proj.elements.findIndex((el) => el.id === id);
        if (idx === -1) return;
        const act = actBtn.dataset.layerAction;
        if (act === "up" && idx < proj.elements.length - 1) {
          [proj.elements[idx], proj.elements[idx + 1]] = [proj.elements[idx + 1], proj.elements[idx]];
        } else if (act === "down" && idx > 0) {
          [proj.elements[idx], proj.elements[idx - 1]] = [proj.elements[idx - 1], proj.elements[idx]];
        } else if (act === "toggleVis") {
          proj.elements[idx].visible = proj.elements[idx].visible === false ? true : false;
        } else if (act === "toggleLock") {
          proj.elements[idx].locked = !proj.elements[idx].locked;
        } else if (act === "delete") {
          proj.elements.splice(idx, 1);
          if (state.selection.id === id) state.selection = { type: null, id: null };
        }
        pushHistory();
        renderAll();
        return;
      }

      const row = e.target.closest("[data-layer-id]");
      if (row) {
        state.selection = { type: "element", id: row.dataset.layerId };
        renderAll();
      }
    });

    $("layersList").addEventListener("dblclick", (e) => {
      const row = e.target.closest("[data-layer-id]");
      if (!row) return;
      const proj = getActiveProject();
      const el = proj && proj.elements.find((x) => x.id === row.dataset.layerId);
      if (!el) return;
      const nextName = window.prompt("Layın yeni adı:", el.name);
      if (nextName && nextName.trim()) {
        el.name = nextName.trim();
        pushHistory();
        renderAll();
      }
    });

    // Texniki rəsm yükləmə (Drag & Drop + Picker)
    const dz = $("drawingDropzone");
    const fileIn = $("drawingFileInput");
    $("btnPickDrawingFile").addEventListener("click", (e) => { e.stopPropagation(); fileIn.click(); });
    dz.addEventListener("click", () => fileIn.click());
    dz.addEventListener("dragover", (e) => { e.preventDefault(); dz.classList.add("drag-over"); });
    dz.addEventListener("dragleave", () => dz.classList.remove("drag-over"));
    dz.addEventListener("drop", (e) => {
      e.preventDefault();
      dz.classList.remove("drag-over");
      handleDrawingFiles(e.dataTransfer.files);
    });
    fileIn.addEventListener("change", (e) => {
      handleDrawingFiles(e.target.files);
      e.target.value = "";
    });

    $("drawingsList").addEventListener("input", (e) => {
      const elId = e.target.dataset.drawingOpacity;
      if (!elId) return;
      const proj = getActiveProject();
      const el = proj && proj.elements.find((x) => x.id === elId);
      if (el) {
        el.opacity = Number(e.target.value);
        renderElements();
        scheduleAutoSave();
      }
    });

    $("drawingsList").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-drawing-act]");
      if (!btn) return;
      const proj = getActiveProject();
      const idx = proj.elements.findIndex((x) => x.id === btn.dataset.elId);
      if (idx === -1) return;
      const el = proj.elements[idx];
      const act = btn.dataset.drawingAct;
      if (act === "select") {
        state.selection = { type: "element", id: el.id };
      } else if (act === "lock") {
        el.locked = !el.locked;
        pushHistory();
      } else if (act === "hide") {
        el.visible = el.visible === false ? true : false;
        pushHistory();
      } else if (act === "delete") {
        proj.elements.splice(idx, 1);
        if (state.selection.id === el.id) state.selection = { type: null, id: null };
        pushHistory();
      }
      renderAll();
    });

    // Ölçü və Miqyas Paneli
    $("unitSelect").addEventListener("change", (e) => {
      const proj = getActiveProject();
      if (!proj) return;
      proj.scale.unit = e.target.value;
      renderAll();
      scheduleAutoSave();
    });

    $("btnApplyCalibration").addEventListener("click", () => {
      const proj = getActiveProject();
      if (!proj) return;
      const rPx = Math.max(1, Number($("calPixelInput").value) || 200);
      const rReal = Math.max(0.1, Number($("calRealInput").value) || 100);
      const rUnit = $("calRealUnit").value;
      let mmPerPx = 0.264583;
      if (rUnit === "mm") mmPerPx = rReal / rPx;
      else if (rUnit === "cm") mmPerPx = (rReal * 10) / rPx;
      else mmPerPx = 1;

      proj.scale = { unit: rUnit, refPx: rPx, refReal: rReal, refRealUnit: rUnit, mmPerPx };
      pushHistory();
      renderAll();
      showToast(`Miqyas kalibrləndi: ${rPx} px = ${rReal} ${rUnit}`, "success");
    });

    $("btnStartCanvasCalibrate").addEventListener("click", () => {
      setCanvasTool("calibrate");
      closeMobileDrawers();
    });

    $("gridSizeInput").addEventListener("change", (e) => {
      const proj = getActiveProject();
      if (!proj) return;
      proj.gridSize = clamp(Number(e.target.value) || 16, 4, 128);
      renderArtboards();
      scheduleAutoSave();
    });
    $("columnCountInput").addEventListener("change", (e) => {
      const proj = getActiveProject();
      if (!proj) return;
      proj.columnCount = clamp(Number(e.target.value) || 12, 2, 24);
      renderArtboards();
      scheduleAutoSave();
    });
    $("chkShowColumns").addEventListener("change", (e) => { state.view.showColumns = e.target.checked; renderArtboards(); });
    $("chkShowGuides").addEventListener("change", (e) => { state.view.showGuides = e.target.checked; renderGuidesAndMeasurements(); });
    $("chkShowMeasurements").addEventListener("change", (e) => { state.view.showMeasurements = e.target.checked; renderGuidesAndMeasurements(); });

    // Sağ Panel — Element Properties
    const updateSelEl = (fn, recordHist) => {
      const proj = getActiveProject();
      if (!proj || state.selection.type !== "element") return;
      const el = proj.elements.find((x) => x.id === state.selection.id);
      if (!el) return;
      fn(el);
      if (recordHist) pushHistory();
      else scheduleAutoSave();
      renderElements();
      renderLayersPanel();
      renderGuidesAndMeasurements();
    };

    $("propName").addEventListener("input", (e) => updateSelEl((el) => { el.name = e.target.value; }, false));
    $("propX").addEventListener("change", (e) => updateSelEl((el) => { el.x = Math.round(unitToPx(Number(e.target.value) || 0)); }, true));
    $("propY").addEventListener("change", (e) => updateSelEl((el) => { el.y = Math.round(unitToPx(Number(e.target.value) || 0)); }, true));
    $("propW").addEventListener("change", (e) => updateSelEl((el) => { el.w = Math.max(8, Math.round(unitToPx(Number(e.target.value) || 20))); }, true));
    $("propH").addEventListener("change", (e) => updateSelEl((el) => { el.h = Math.max(4, Math.round(unitToPx(Number(e.target.value) || 20))); }, true));

    $("propText").addEventListener("input", (e) => updateSelEl((el) => { el.text = e.target.value; }, false));
    $("propText").addEventListener("change", () => pushHistory());
    $("propFontSize").addEventListener("change", (e) => updateSelEl((el) => { el.fontSize = clamp(Number(e.target.value) || 14, 8, 120); }, true));
    $("propFontWeight").addEventListener("change", (e) => updateSelEl((el) => { el.fontWeight = e.target.value; }, true));
    $("propTextAlign").addEventListener("change", (e) => updateSelEl((el) => { el.textAlign = e.target.value; }, true));

    $("propBgColor").addEventListener("input", (e) => {
      $("propBgHex").value = e.target.value.toUpperCase();
      $("propBgTransparent").checked = false;
      updateSelEl((el) => { el.bg = e.target.value; el.bgTransparent = false; el.bgGradient = ""; }, false);
    });
    $("propBgColor").addEventListener("change", () => pushHistory());
    $("propBgHex").addEventListener("change", (e) => {
      const hex = normalizeHex(e.target.value, "#ffffff");
      $("propBgColor").value = hex;
      $("propBgTransparent").checked = false;
      updateSelEl((el) => { el.bg = hex; el.bgTransparent = false; el.bgGradient = ""; }, true);
    });
    $("propBgTransparent").addEventListener("change", (e) => updateSelEl((el) => { el.bgTransparent = e.target.checked; if (e.target.checked) el.bgGradient = ""; }, true));

    $("propTextColor").addEventListener("input", (e) => {
      $("propTextHex").value = e.target.value.toUpperCase();
      updateSelEl((el) => { el.color = e.target.value; }, false);
    });
    $("propTextColor").addEventListener("change", () => pushHistory());
    $("propTextHex").addEventListener("change", (e) => {
      const hex = normalizeHex(e.target.value, "#0f172a");
      $("propTextColor").value = hex;
      updateSelEl((el) => { el.color = hex; }, true);
    });

    $("propBorderColor").addEventListener("input", (e) => {
      $("propBorderHex").value = e.target.value.toUpperCase();
      updateSelEl((el) => { el.borderColor = e.target.value; }, false);
    });
    $("propBorderColor").addEventListener("change", () => pushHistory());
    $("propBorderHex").addEventListener("change", (e) => {
      const hex = normalizeHex(e.target.value, "#cbd5e1");
      $("propBorderColor").value = hex;
      updateSelEl((el) => { el.borderColor = hex; }, true);
    });

    $("propBorderWidth").addEventListener("change", (e) => updateSelEl((el) => { el.borderWidth = clamp(Number(e.target.value) || 0, 0, 24); }, true));
    $("propRadius").addEventListener("change", (e) => updateSelEl((el) => { el.radius = clamp(Number(e.target.value) || 0, 0, 200); }, true));
    $("propOpacity").addEventListener("input", (e) => {
      $("propOpacityVal").textContent = e.target.value + "%";
      updateSelEl((el) => { el.opacity = Number(e.target.value); }, false);
    });
    $("propOpacity").addEventListener("change", () => pushHistory());
    $("propPadding").addEventListener("change", (e) => updateSelEl((el) => { el.padding = clamp(Number(e.target.value) || 0, 0, 120); }, true));
    $("propMargin").addEventListener("change", (e) => updateSelEl((el) => { el.margin = clamp(Number(e.target.value) || 0, 0, 120); }, true));

    // Alignment düymələri
    document.querySelectorAll(".align-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const proj = getActiveProject();
        if (!proj || state.selection.type !== "element") return;
        const el = proj.elements.find((x) => x.id === state.selection.id);
        const ab = el && proj.artboards.find((a) => a.id === el.artboardId);
        if (!el || !ab || el.locked) return;
        const a = btn.dataset.align;
        if (a === "left") el.x = ab.x;
        if (a === "centerH") el.x = Math.round(ab.x + (ab.w - el.w) / 2);
        if (a === "right") el.x = ab.x + ab.w - el.w;
        if (a === "top") el.y = ab.y;
        if (a === "centerV") el.y = Math.round(ab.y + (ab.h - el.h) / 2);
        if (a === "bottom") el.y = ab.y + ab.h - el.h;
        pushHistory();
        renderAll();
      });
    });

    // Quick actions (Duplicate, Z-order, Lock, Delete)
    $("btnPropDuplicate").addEventListener("click", duplicateSelectedElement);
    $("btnPropDelete").addEventListener("click", deleteSelectedElement);
    $("btnPropLock").addEventListener("click", () => updateSelEl((el) => { el.locked = !el.locked; renderInspector(); }, true));
    $("btnPropBringFront").addEventListener("click", () => {
      const proj = getActiveProject();
      const idx = proj.elements.findIndex((e) => e.id === state.selection.id);
      if (idx > -1 && idx < proj.elements.length - 1) {
        const [item] = proj.elements.splice(idx, 1);
        proj.elements.push(item);
        pushHistory();
        renderAll();
      }
    });
    $("btnPropSendBack").addEventListener("click", () => {
      const proj = getActiveProject();
      const idx = proj.elements.findIndex((e) => e.id === state.selection.id);
      if (idx > 0) {
        const [item] = proj.elements.splice(idx, 1);
        proj.elements.unshift(item);
        pushHistory();
        renderAll();
      }
    });
    $("btnEditSelectedImage").addEventListener("click", () => {
      const proj = getActiveProject();
      const el = proj && proj.elements.find((e) => e.id === state.selection.id);
      if (el) openImageStudio(el);
    });

    // Artboard Inspector
    const updateSelAb = (fn, recordHist) => {
      const proj = getActiveProject();
      if (!proj || state.selection.type !== "artboard") return;
      const ab = proj.artboards.find((a) => a.id === state.selection.id);
      if (!ab) return;
      fn(ab);
      if (recordHist) pushHistory();
      else scheduleAutoSave();
      renderArtboards();
      renderLayersPanel();
    };
    $("abPropName").addEventListener("input", (e) => updateSelAb((ab) => { ab.name = e.target.value; }, false));
    $("abPropRole").addEventListener("change", (e) => updateSelAb((ab) => { ab.role = e.target.value; }, true));
    $("abPropW").addEventListener("change", (e) => updateSelAb((ab) => { ab.w = clamp(Number(e.target.value) || 1440, 240, 4000); }, true));
    $("abPropH").addEventListener("change", (e) => updateSelAb((ab) => { ab.h = clamp(Number(e.target.value) || 900, 240, 6000); }, true));
    $("abPropBg").addEventListener("input", (e) => {
      $("abPropBgHex").value = e.target.value.toUpperCase();
      updateSelAb((ab) => { ab.bg = e.target.value; }, false);
    });
    $("abPropBgHex").addEventListener("change", (e) => {
      const hex = normalizeHex(e.target.value, "#ffffff");
      $("abPropBg").value = hex;
      updateSelAb((ab) => { ab.bg = hex; }, true);
    });
    $("btnCenterArtboard").addEventListener("click", () => fitToScreen(getActiveArtboard()));
    $("btnDeleteArtboard").addEventListener("click", () => {
      const proj = getActiveProject();
      if (!proj || state.selection.type !== "artboard") return;
      if (proj.artboards.length <= 1) {
        showToast("Ən azı 1 artboard qalmalıdır.", "warning");
        return;
      }
      const id = state.selection.id;
      proj.artboards = proj.artboards.filter((a) => a.id !== id);
      proj.elements = proj.elements.filter((e) => e.artboardId !== id);
      proj.activeArtboardId = proj.artboards[0].id;
      state.selection = { type: null, id: null };
      pushHistory();
      renderAll();
    });

    // Prototype Inspector
    $("protoActionSelect").addEventListener("change", (e) => {
      updateSelEl((el) => {
        if (!el.prototype) el.prototype = {};
        el.prototype.action = e.target.value;
        if (e.target.value === "navigate" && !el.prototype.targetScreenId) {
          const proj = getActiveProject();
          const other = proj.artboards.find((a) => a.id !== el.artboardId) || proj.artboards[0];
          if (other) el.prototype.targetScreenId = other.id;
        }
        if (e.target.value === "openModal" && !el.prototype.targetModalId) {
          const proj = getActiveProject();
          const mod = proj.elements.find((m) => m.subtype === "modal");
          if (mod) el.prototype.targetModalId = mod.id;
        }
      }, true);
      renderPrototypePanel();
    });
    $("protoTargetScreen").addEventListener("change", (e) => {
      updateSelEl((el) => { el.prototype.targetScreenId = e.target.value; }, true);
      renderPrototypePanel();
    });
    $("protoTargetModal").addEventListener("change", (e) => {
      updateSelEl((el) => { el.prototype.targetModalId = e.target.value; }, true);
      renderPrototypePanel();
    });
    $("protoHoverSelect").addEventListener("change", (e) => {
      updateSelEl((el) => { el.prototype.hover = e.target.value; }, true);
    });
    $("btnLaunchProtoFromTab").addEventListener("click", openPreviewMode);

    // Xromotologiya (Color Studio)
    $("csBaseColorPicker").addEventListener("input", (e) => updateColorStudioUI(e.target.value));
    $("csHexInput").addEventListener("change", (e) => updateColorStudioUI(e.target.value));
    $("csRgbInput").addEventListener("change", (e) => {
      const m = e.target.value.match(/(\d+)\D+(\d+)\D+(\d+)/);
      if (m) updateColorStudioUI(rgbToHex(Number(m[1]), Number(m[2]), Number(m[3])));
    });
    $("csHslInput").addEventListener("change", (e) => {
      const m = e.target.value.match(/(\d+)\D+(\d+)\D+(\d+)/);
      if (m) updateColorStudioUI(hslToHex(Number(m[1]), Number(m[2]), Number(m[3])));
    });
    $("csSchemeSelect").addEventListener("change", (e) => {
      state.colorStudio.scheme = e.target.value;
      updateColorStudioUI(state.colorStudio.activeHex);
    });

    const applyStudioColor = (prop) => {
      if (state.selection.type !== "element") {
        showToast("Rəngi tətbiq etmək üçün əvvəlcə canvas-da element seçin.", "warning");
        return;
      }
      const hex = state.colorStudio.activeHex;
      updateSelEl((el) => {
        if (prop === "bg") { el.bg = hex; el.bgTransparent = false; el.bgGradient = ""; }
        if (prop === "color") el.color = hex;
        if (prop === "border") { el.borderColor = hex; if (!el.borderWidth) el.borderWidth = 2; }
      }, true);
      renderInspector();
      showToast(`Rəng (${hex}) elementə tətbiq olundu.`, "success");
    };
    $("btnApplyColorBg").addEventListener("click", () => applyStudioColor("bg"));
    $("btnApplyColorText").addEventListener("click", () => applyStudioColor("color"));
    $("btnApplyColorBorder").addEventListener("click", () => applyStudioColor("border"));

    $("csGradColor1").addEventListener("input", updateGradientPreview);
    $("csGradColor2").addEventListener("input", updateGradientPreview);
    $("csGradAngle").addEventListener("input", updateGradientPreview);
    $("btnApplyGradient").addEventListener("click", () => {
      if (state.selection.type !== "element") {
        showToast("Qradienti tətbiq etmək üçün element seçin.", "warning");
        return;
      }
      const css = updateGradientPreview();
      updateSelEl((el) => { el.bgGradient = css; el.bgTransparent = false; }, true);
      showToast("Qradient elementə tətbiq olundu.", "success");
    });
    $("btnCopyGradientCss").addEventListener("click", () => {
      const css = "background: " + updateGradientPreview() + ";";
      if (navigator.clipboard) navigator.clipboard.writeText(css);
      showToast("Qradient CSS kopyalandı.", "success");
    });

    $("csContrastText").addEventListener("input", updateContrastChecker);
    $("csContrastBg").addEventListener("input", updateContrastChecker);
    $("csContrastTextHex").addEventListener("change", (e) => { $("csContrastText").value = normalizeHex(e.target.value, "#ffffff"); updateContrastChecker(); });
    $("csContrastBgHex").addEventListener("change", (e) => { $("csContrastBg").value = normalizeHex(e.target.value, "#4f46e5"); updateContrastChecker(); });

    $("btnSaveCurrentPalette").addEventListener("click", () => {
      const name = window.prompt("Palitranın adı:", "Mənim Palitram " + ((state.settings.savedPalettes.length || 0) + 1));
      if (!name || !name.trim()) return;
      const swatches = generateColorHarmony(state.colorStudio.activeHex, state.colorStudio.scheme).map((s) => s.hex);
      state.settings.savedPalettes.unshift({ name: name.trim(), colors: swatches });
      saveToStorage(false);
      renderPresetAndSavedPalettes();
      showToast("Palitra yadda saxlanıldı.", "success");
    });

    $("csSavedPalettes").addEventListener("click", (e) => {
      const loadBtn = e.target.closest("[data-load-pal]");
      if (loadBtn) {
        const pal = state.settings.savedPalettes[Number(loadBtn.dataset.loadPal)];
        if (pal && pal.colors[0]) updateColorStudioUI(pal.colors[0]);
      }
      const delBtn = e.target.closest("[data-del-pal]");
      if (delBtn) {
        state.settings.savedPalettes.splice(Number(delBtn.dataset.delPal), 1);
        saveToStorage(false);
        renderPresetAndSavedPalettes();
      }
    });

    // Dizayna Giriş Prinsipləri
    $("principlesGrid").addEventListener("change", (e) => {
      const pid = e.target.dataset.principleCheck;
      if (!pid) return;
      state.settings.checkedPrinciples[pid] = e.target.checked;
      saveToStorage(false);
      renderDesignPrinciples();
    });
    $("btnApply8pxGrid").addEventListener("click", () => {
      const proj = getActiveProject();
      if (!proj) return;
      proj.gridSize = 8;
      state.view.showGrid = true;
      state.view.snapToGrid = true;
      $("btnToggleGrid").classList.add("active");
      $("btnToggleSnap").classList.add("active");
      renderAll();
      closeModal("designPrinciplesModal");
      showToast("8px Grid sistemi aktiv artboard-a tətbiq edildi.", "success");
    });
    $("btnApply12ColGrid").addEventListener("click", () => {
      const proj = getActiveProject();
      if (!proj) return;
      proj.columnCount = 12;
      state.view.showColumns = true;
      $("chkShowColumns").checked = true;
      renderAll();
      closeModal("designPrinciplesModal");
      showToast("12 sütunlu Layout Grid aktivləşdirildi.", "success");
    });
    $("btnInsertTypeScale").addEventListener("click", () => {
      addElementToActiveArtboard({
        type: "component",
        subtype: "activityCard",
        name: "Tipoqrafiya Şkalası",
        w: 320,
        h: 190,
        bg: "#ffffff",
        color: "#0f172a",
        borderColor: "#cbd5e1",
        borderWidth: 1,
        radius: 14,
        text: "Typography Scale|H1: 36px Bold\nH2: 24px SemiBold\nBody: 16px Regular\nCaption: 12px Muted",
        fontSize: 13,
        padding: 16
      });
      closeModal("designPrinciplesModal");
    });
    $("btnInsertSpacingScale").addEventListener("click", () => {
      addElementToActiveArtboard({
        type: "component",
        subtype: "activityCard",
        name: "Spacing Sistemi (8px)",
        w: 320,
        h: 170,
        bg: "#ffffff",
        color: "#0f172a",
        borderColor: "#cbd5e1",
        borderWidth: 1,
        radius: 14,
        text: "8px Spacing Sistemi|XS: 4px · SM: 8px · MD: 16px\nLG: 24px · XL: 32px · 2XL: 48px",
        fontSize: 13,
        padding: 16
      });
      closeModal("designPrinciplesModal");
    });

    // Şəkil Redaktə Studiyası (Photoshop alətləri)
    $("btnIsUploadNew").addEventListener("click", () => $("isFileInput").click());
    $("isFileInput").addEventListener("change", (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        const img = new Image();
        img.onload = () => {
          const assetId = uid("asset");
          state.assets[assetId] = {
            id: assetId,
            name: file.name,
            dataUrl: ev.target.result,
            width: img.naturalWidth,
            height: img.naturalHeight,
            format: (file.type.split("/")[1] || "PNG").toUpperCase(),
            sizeBytes: file.size
          };
          loadImageIntoStudio(assetId);
        };
        img.src = ev.target.result;
      };
      reader.readAsDataURL(file);
      e.target.value = "";
    });
    $("isExistingSelect").addEventListener("change", (e) => {
      if (e.target.value) loadImageIntoStudio(e.target.value);
    });
    $("btnIsReset").addEventListener("click", () => { resetImageStudioControls(); renderImageStudioCanvas(); });

    [
      ["isBrightness", "brightness", "isBrightnessVal", "%"],
      ["isContrast", "contrast", "isContrastVal", "%"],
      ["isSaturation", "saturation", "isSaturationVal", "%"],
      ["isGrayscale", "grayscale", "isGrayscaleVal", "%"],
      ["isBlur", "blur", "isBlurVal", "px"],
      ["isOpacity", "opacity", "isOpacityVal", "%"]
    ].forEach(([id, key, valId, suffix]) => {
      $(id).addEventListener("input", (e) => {
        state.imageStudio[key] = Number(e.target.value);
        $(valId).textContent = e.target.value + suffix;
        renderImageStudioCanvas();
      });
    });

    $("btnIsRotateLeft").addEventListener("click", () => { state.imageStudio.rotate = (state.imageStudio.rotate - 90) % 360; renderImageStudioCanvas(); });
    $("btnIsRotateRight").addEventListener("click", () => { state.imageStudio.rotate = (state.imageStudio.rotate + 90) % 360; renderImageStudioCanvas(); });
    $("btnIsFlipH").addEventListener("click", () => { state.imageStudio.flipH = !state.imageStudio.flipH; renderImageStudioCanvas(); });
    $("btnIsFlipV").addEventListener("click", () => { state.imageStudio.flipV = !state.imageStudio.flipV; renderImageStudioCanvas(); });

    ["isCropX", "isCropY", "isCropW", "isCropH", "isResizeW", "isResizeH"].forEach((id) => {
      $(id).addEventListener("change", (e) => {
        const key = id.replace("is", "");
        const prop = key.charAt(0).toLowerCase() + key.slice(1);
        state.imageStudio[prop] = Number(e.target.value);
        renderImageStudioCanvas();
      });
    });

    $("btnIsApplyToCanvas").addEventListener("click", () => {
      if (!state.imageStudio.originalImg) {
        showToast("Əvvəlcə şəkil seçin və ya yükləyin.", "warning");
        return;
      }
      const canvas = $("imageStudioCanvas");
      const editedUrl = canvas.toDataURL("image/png");
      const newAssetId = uid("asset");
      state.assets[newAssetId] = {
        id: newAssetId,
        name: "Redaktə_Şəkil_" + new Date().toLocaleTimeString("az-AZ").replace(/:/g, "") + ".png",
        dataUrl: editedUrl,
        width: canvas.width,
        height: canvas.height,
        format: "PNG",
        sizeBytes: Math.round((editedUrl.length * 3) / 4)
      };

      addElementToActiveArtboard({
        type: "image",
        subtype: "image",
        name: "Redaktə Olunmuş Şəkil",
        assetId: newAssetId,
        w: Math.min(480, canvas.width),
        h: Math.round(Math.min(480, canvas.width) * (canvas.height / canvas.width)),
        bg: "transparent",
        bgTransparent: true,
        padding: 0,
        radius: 8
      });
      closeModal("imageStudioModal");
      showToast("Redaktə olunmuş şəkil canvas-a əlavə edildi (orijinal qorundu).", "success");
    });

    $("btnIsExportPng").addEventListener("click", () => {
      if (!state.imageStudio.originalImg) return;
      $("imageStudioCanvas").toBlob((blob) => {
        if (blob) downloadBlob(blob, "gunay_studio_edited_image.png");
      }, "image/png");
    });

    // Layihə idarəetməsi
    $("btnCreateProjectConfirm").addEventListener("click", () => {
      const name = $("newProjectNameInput").value.trim() || ("Layihə " + (state.projects.length + 1));
      const desc = $("newProjectDescInput").value.trim();
      const now = new Date().toISOString();
      const abId = uid("ab");
      const newProj = {
        id: uid("proj"),
        name,
        description: desc,
        createdAt: now,
        updatedAt: now,
        activeArtboardId: abId,
        gridSize: 16,
        columnCount: 12,
        scale: { unit: "px", refPx: 200, refReal: 100, refRealUnit: "mm", mmPerPx: 0.5 },
        artboards: [{ id: abId, name: "Home", role: "Home", x: 80, y: 80, w: 1440, h: 900, bg: "#ffffff" }],
        elements: []
      };
      state.projects.unshift(newProj);
      state.activeProjectId = newProj.id;
      state.selection = { type: "artboard", id: abId };
      $("newProjectNameInput").value = "";
      $("newProjectDescInput").value = "";
      resetHistory();
      renderAll();
      fitToScreen();
      saveToStorage(false);
      closeModal("projectsModal");
      showToast(`"${name}" layihəsi yaradıldı.`, "success");
    });

    $("projectsList").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-proj-act]");
      if (!btn) return;
      const id = btn.dataset.projId;
      const idx = state.projects.findIndex((p) => p.id === id);
      if (idx === -1) return;
      const act = btn.dataset.projAct;

      if (act === "open") {
        state.activeProjectId = id;
        state.selection = { type: null, id: null };
        resetHistory();
        renderAll();
        fitToScreen();
        closeModal("projectsModal");
      } else if (act === "duplicate") {
        const copy = deepClone(state.projects[idx]);
        copy.id = uid("proj");
        copy.name = copy.name + " (Nüsxə)";
        copy.createdAt = new Date().toISOString();
        copy.updatedAt = copy.createdAt;
        state.projects.unshift(copy);
        saveToStorage(false);
        renderProjectsModal();
        showToast("Layihə kopyalandı.", "success");
      } else if (act === "rename") {
        const next = window.prompt("Layihənin yeni adı:", state.projects[idx].name);
        if (next && next.trim()) {
          state.projects[idx].name = next.trim();
          saveToStorage(false);
          renderProjectsModal();
          renderAll();
        }
      } else if (act === "delete") {
        if (state.projects.length <= 1) {
          showToast("Ən azı 1 layihə qalmalıdır.", "warning");
          return;
        }
        state.projects.splice(idx, 1);
        if (state.activeProjectId === id) {
          state.activeProjectId = state.projects[0].id;
          state.selection = { type: null, id: null };
          resetHistory();
          renderAll();
        }
        saveToStorage(false);
        renderProjectsModal();
      }
    });

    // İxrac və JSON İdxal
    $("btnExportPNG").addEventListener("click", () => exportAsPNG($("exportScopeSelect").value));
    $("btnExportSVG").addEventListener("click", () => exportAsSVG($("exportScopeSelect").value));
    $("btnExportJSON").addEventListener("click", exportAsJSON);
    $("btnImportJSONModal").addEventListener("click", () => $("jsonImportInput").click());
    $("btnImportJsonFromProjects").addEventListener("click", () => $("jsonImportInput").click());
    $("jsonImportInput").addEventListener("change", (e) => {
      importFromJSONFile(e.target.files[0]);
      e.target.value = "";
    });

    // Temalar və Animasiya
    document.querySelectorAll(".theme-card").forEach((card) => {
      card.addEventListener("click", () => {
        state.settings.theme = card.dataset.themeChoice;
        applySettingsToDom();
        saveToStorage(false);
        showToast(`"${state.settings.theme}" teması tətbiq edildi.`);
      });
    });
    $("chkEnableAnimations").addEventListener("change", (e) => {
      state.settings.animations = e.target.checked;
      applySettingsToDom();
      saveToStorage(false);
    });

    // Preview Overlay
    $("btnClosePreview").addEventListener("click", () => {
      state.preview.active = false;
      $("previewOverlay").classList.add("hidden");
    });
    $("previewScreenSelect").addEventListener("change", (e) => {
      state.preview.screenId = e.target.value;
      state.preview.historyStack.push(e.target.value);
      state.preview.openModalId = null;
      renderPreviewScreen();
    });
    $("btnPreviewBack").addEventListener("click", () => {
      if (state.preview.historyStack.length > 1) {
        state.preview.historyStack.pop();
        state.preview.screenId = state.preview.historyStack[state.preview.historyStack.length - 1];
        state.preview.openModalId = null;
        renderPreviewScreen();
      }
    });
    document.querySelectorAll("[data-preview-device]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-preview-device]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        state.preview.device = btn.dataset.previewDevice;
        renderPreviewScreen();
      });
    });
    $("btnPreviewHints").addEventListener("click", () => {
      document.querySelectorAll(".preview-el.is-interactive").forEach((el) => {
        el.classList.remove("hotspot-hint");
        void el.offsetWidth;
        el.classList.add("hotspot-hint");
      });
    });

    // Pəncərə ölçüsü dəyişdikdə xətkeşləri yenilə
    window.addEventListener("resize", () => {
      drawRulers();
      if (state.preview.active) renderPreviewScreen();
    });

    // Klaviatura qısayolları
    window.addEventListener("keydown", handleKeyboardShortcuts);
  }

  function duplicateSelectedElement() {
    const proj = getActiveProject();
    if (!proj || state.selection.type !== "element") return;
    const orig = proj.elements.find((e) => e.id === state.selection.id);
    if (!orig) return;
    const copy = deepClone(orig);
    copy.id = uid("el");
    copy.name = orig.name + " (Nüsxə)";
    copy.x += 24;
    copy.y += 24;
    proj.elements.push(copy);
    state.selection = { type: "element", id: copy.id };
    pushHistory();
    renderAll();
    showToast("Element kopyalandı.");
  }

  function deleteSelectedElement() {
    const proj = getActiveProject();
    if (!proj || state.selection.type !== "element") return;
    const idx = proj.elements.findIndex((e) => e.id === state.selection.id);
    if (idx === -1) return;
    if (proj.elements[idx].locked) {
      showToast("Kilidlənmiş elementi silmək üçün əvvəlcə kilidi açın.", "warning");
      return;
    }
    proj.elements.splice(idx, 1);
    state.selection = { type: null, id: null };
    pushHistory();
    renderAll();
    showToast("Element silindi.");
  }

  function handleKeyboardShortcuts(e) {
    const tag = (document.activeElement && document.activeElement.tagName) || "";
    const isEditingInput = tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT";
    const mod = e.ctrlKey || e.metaKey;

    if (e.key === "Escape") {
      document.querySelectorAll(".modal-overlay").forEach((m) => m.classList.add("hidden"));
      if (state.preview.active) {
        state.preview.active = false;
        $("previewOverlay").classList.add("hidden");
      }
      setCanvasTool("select");
      return;
    }

    if (mod && e.key.toLowerCase() === "s") {
      e.preventDefault();
      saveToStorage(true);
      return;
    }

    if (isEditingInput) return;

    if (mod && e.key.toLowerCase() === "z" && !e.shiftKey) {
      e.preventDefault();
      undo();
    } else if (mod && ((e.key.toLowerCase() === "z" && e.shiftKey) || e.key.toLowerCase() === "y")) {
      e.preventDefault();
      redo();
    } else if (mod && e.key.toLowerCase() === "c") {
      const proj = getActiveProject();
      const el = proj && state.selection.type === "element" && proj.elements.find((x) => x.id === state.selection.id);
      if (el) {
        state.clipboard = deepClone(el);
        showToast("Element buferə kopyalandı.");
      }
    } else if (mod && e.key.toLowerCase() === "v") {
      if (state.clipboard) {
        const proj = getActiveProject();
        const copy = deepClone(state.clipboard);
        copy.id = uid("el");
        copy.x += 28;
        copy.y += 28;
        proj.elements.push(copy);
        state.selection = { type: "element", id: copy.id };
        pushHistory();
        renderAll();
        showToast("Element yapışdırıldı.");
      }
    } else if (mod && e.key.toLowerCase() === "d") {
      e.preventDefault();
      duplicateSelectedElement();
    } else if (e.key === "Delete" || e.key === "Backspace") {
      deleteSelectedElement();
    } else if (e.key.toLowerCase() === "v") {
      setCanvasTool("select");
    } else if (e.key.toLowerCase() === "h") {
      setCanvasTool("pan");
    } else if (e.key.toLowerCase() === "m") {
      setCanvasTool("measure");
    } else if (e.key.toLowerCase() === "k") {
      setCanvasTool("calibrate");
    } else if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.key) && state.selection.type === "element") {
      e.preventDefault();
      const proj = getActiveProject();
      const el = proj && proj.elements.find((x) => x.id === state.selection.id);
      if (el && !el.locked) {
        const step = e.shiftKey ? 10 : 1;
        if (e.key === "ArrowUp") el.y -= step;
        if (e.key === "ArrowDown") el.y += step;
        if (e.key === "ArrowLeft") el.x -= step;
        if (e.key === "ArrowRight") el.x += step;
        pushHistory();
        renderAll();
      }
    }
  }

  /* ------------------------------------------------------------------------
     22. İŞƏ SALMA (INITIALIZATION)
     ------------------------------------------------------------------------ */
  function init() {
    loadAllFromStorage();
    applySettingsToDom();
    renderComponentLibrary("");
    bindEvents();
    initCanvasPointerEvents();
    resetHistory();
    renderAll();

    window.requestAnimationFrame(() => {
      fitToScreen();
      drawRulers();
    });

    // Açılış animasiyasını yumşaq bağla
    const splash = $("splashScreen");
    if (splash) {
      window.setTimeout(() => {
        splash.classList.add("fade-out");
        window.setTimeout(() => splash.remove(), 460);
      }, 650);
    }
  }

  document.addEventListener("DOMContentLoaded", init);
})();
