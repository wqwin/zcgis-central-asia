import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  Box,
  ChevronDown,
  ChevronUp,
  Compass,
  Layers,
  Maximize2,
  Minus,
  MoveHorizontal,
  Plus,
  Ruler,
} from 'lucide-react';
import { useLang } from '../i18n/LanguageContext';
import { applySeoMeta } from '../lib/seo';
import { trackGoal } from '../lib/analytics';

type DemoTab = 'mine' | 'agri';

export const LiveDemoPage: React.FC = () => {
  const { lang, t, pathFor, openQuoteModal } = useLang();
  const [activeTab, setActiveTab] = useState<DemoTab>('mine');
  const [splitPct, setSplitPct] = useState(50);
  const [dragging, setDragging] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [drawerOpen, setDrawerOpen] = useState(true);
  const [activeTool, setActiveTool] = useState(0);

  // Mobile on-demand 3D loading state (lightweight 2D swipe default on mobile <768px)
  const [mobile3dLoaded, setMobile3dLoaded] = useState(false);
  const [mobile3dLoading, setMobile3dLoading] = useState(false);

  // GIS Layers state
  const [layerState, setLayerState] = useState<Record<string, { visible: boolean; opacity: number }>>({
    tiles3d: { visible: true, opacity: 100 },
    dem: { visible: true, opacity: 85 },
    dom: { visible: true, opacity: 100 },
    lidar: { visible: true, opacity: 90 },
  });

  // Live cursor coordinate HUD (Central Asia — Almaty / Karaganda region)
  const [coords, setCoords] = useState({
    lat: 43.2567,
    lon: 76.9286,
    skX: 4791240.18,
    skY: 13654120.45,
    elev: 1428.6,
  });

  const canvasRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    applySeoMeta(lang, 'demo', t.meta.demoTitle, t.meta.demoDesc);
  }, [lang, t]);

  const updateSplitFromClientX = useCallback((clientX: number) => {
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSplitPct(Math.max(8, Math.min(92, pct)));
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = canvasRef.current?.getBoundingClientRect();
    if (rect) {
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      const baseLat = activeTab === 'mine' ? 43.2567 : 41.3111;
      const baseLon = activeTab === 'mine' ? 76.9286 : 69.2797;
      const lat = +(baseLat - ny * 0.045).toFixed(4);
      const lon = +(baseLon + nx * 0.068).toFixed(4);
      setCoords({
        lat,
        lon,
        skX: +(4791240.18 - ny * 4800).toFixed(2),
        skY: +(13654120.45 + nx * 5600).toFixed(2),
        elev: +(1428.6 - ny * 185 + nx * 42).toFixed(1),
      });
    }
    if (dragging) {
      updateSplitFromClientX(e.clientX);
    }
  };

  const handleLoadMobile3D = () => {
    if (mobile3dLoaded || mobile3dLoading) return;
    trackGoal('load_mobile_3d_demo', { lang, tab: activeTab });
    setMobile3dLoading(true);
    window.setTimeout(() => {
      setMobile3dLoading(false);
      setMobile3dLoaded(true);
    }, 600);
  };

  const leftImage = activeTab === 'mine' ? '/images/demo-mine-oblique.jpg' : '/images/agrisense-hero.jpg';
  const rightImage = activeTab === 'mine' ? '/images/demo-mine-lidar.jpg' : '/images/agrisense-case.jpg';
  const leftLabel = activeTab === 'mine' ? t.demo.leftSplitMine : t.demo.leftSplitAgri;
  const rightLabel = activeTab === 'mine' ? t.demo.rightSplitMine : t.demo.rightSplitAgri;

  const rightOpacity =
    activeTab === 'mine'
      ? layerState.lidar.visible
        ? layerState.lidar.opacity / 100
        : 0.12
      : layerState.dem.visible
        ? layerState.dem.opacity / 100
        : 0.15;

  const leftOpacity = layerState.dom.visible ? layerState.dom.opacity / 100 : 0.2;

  return (
    <div className="flex flex-col h-screen bg-[#0A1C33] text-white overflow-hidden select-none">
      {/* Top Compact Control Bar (60px Desktop, 2-row compact Mobile) */}
      <header className="shrink-0 bg-[#0F294A] border-b border-white/10 px-3 sm:px-5 py-2 md:py-0 md:h-[60px] flex flex-col md:flex-row md:items-center justify-between gap-2 z-30">
        <div className="flex items-center justify-between md:justify-start gap-3">
          <div className="flex items-center gap-3">
            <Link
              to={pathFor('')}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-slate-200 hover:text-[#00A8E8] min-w-fit whitespace-nowrap"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{t.demo.backHome}</span>
            </Link>
            <span className="h-4 w-px bg-white/15 hidden sm:inline-block" />
            <span className="font-heading font-extrabold text-sm tracking-tight text-white hidden sm:inline-block">
              ZCGIS
            </span>
          </div>

          <button
            type="button"
            onClick={() => openQuoteModal('live_demo_mobile')}
            className="md:hidden px-3.5 py-1.5 rounded-md bg-[#00A8E8] text-white text-xs font-semibold whitespace-nowrap"
          >
            {t.demo.ctaSimilarShort}
          </button>
        </div>

        {/* Center Pill Tab Switches */}
        <div className="inline-flex items-center rounded-full bg-[#0A1C33] p-1 border border-white/10 max-w-full overflow-x-auto">
          <button
            type="button"
            onClick={() => setActiveTab('mine')}
            className={`flex-1 md:flex-none px-3.5 lg:px-5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors ${
              activeTab === 'mine'
                ? 'bg-[#00A8E8] text-white shadow-sm'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <span className="hidden lg:inline">{t.demo.tabMine}</span>
            <span className="lg:hidden">{t.demo.tabMineShort}</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('agri')}
            className={`flex-1 md:flex-none px-3.5 lg:px-5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors ${
              activeTab === 'agri'
                ? 'bg-[#00A8E8] text-white shadow-sm'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <span className="hidden lg:inline">{t.demo.tabAgri}</span>
            <span className="lg:hidden">{t.demo.tabAgriShort}</span>
          </button>
        </div>

        {/* Right Desktop CTA */}
        <button
          type="button"
          onClick={() => openQuoteModal('live_demo_desktop')}
          className="hidden md:inline-flex items-center justify-center min-w-fit whitespace-nowrap px-5 py-2 rounded-lg bg-[#00A8E8] hover:bg-[#2563EB] text-white text-xs lg:text-sm font-semibold transition-colors"
        >
          {t.demo.ctaSimilar}
        </button>
      </header>

      {/* Full-Viewport Interactive WebGIS Split-Screen Canvas */}
      <div
        ref={canvasRef}
        onPointerMove={handlePointerMove}
        onPointerUp={() => setDragging(false)}
        onPointerLeave={() => setDragging(false)}
        className="relative flex-1 w-full overflow-hidden bg-[#061221] cursor-crosshair touch-none"
      >
        {/* Base Layer (Right Side: LiDAR / DEM / NDVI) */}
        <img
          src={rightImage}
          alt={rightLabel}
          style={{
            opacity: rightOpacity,
            transform: `scale(${zoom})`,
          }}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-200 pointer-events-none"
        />

        {/* Clipped Left Layer (Oblique Photogrammetry 3D Tiles / Optical DOM) */}
        <div
          className="absolute inset-0 overflow-hidden pointer-events-none"
          style={{ clipPath: `inset(0 ${100 - splitPct}% 0 0)` }}
        >
          <img
            src={leftImage}
            alt={leftLabel}
            style={{
              opacity: leftOpacity,
              transform: `scale(${zoom})`,
            }}
            className="w-full h-full object-cover transition-transform duration-200"
          />
        </div>

        {/* Split-Screen Vertical Divider + Draggable Handle */}
        <div
          className="absolute top-0 bottom-0 w-0.5 bg-[#00A8E8] shadow-[0_0_16px_#00A8E8] z-20 cursor-ew-resize"
          style={{ left: `${splitPct}%` }}
          onPointerDown={(e) => {
            e.stopPropagation();
            setDragging(true);
            updateSplitFromClientX(e.clientX);
          }}
        >
          <button
            type="button"
            aria-label="Drag split screen comparison slider"
            className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#0F294A] border-2 border-[#00A8E8] text-white shadow-xl flex items-center justify-center hover:scale-110 transition-transform"
          >
            <MoveHorizontal className="w-5 h-5 text-[#00A8E8]" />
          </button>
        </div>

        {/* Corner Split Labels */}
        <div className="absolute top-3 left-3 md:left-[308px] z-10 px-3 py-1.5 rounded-md bg-[#0F294A]/85 backdrop-blur border border-white/15 text-[11px] font-semibold text-white">
          <span className="inline-block w-2 h-2 rounded-full bg-white mr-1.5" />
          {leftLabel}
        </div>
        <div className="absolute top-3 right-3 md:right-16 z-10 px-3 py-1.5 rounded-md bg-[#0F294A]/85 backdrop-blur border border-[#00A8E8]/40 text-[11px] font-semibold text-[#7DD3FC]">
          <span className="inline-block w-2 h-2 rounded-full bg-[#00A8E8] mr-1.5" />
          {rightLabel}
        </div>

        {/* Mobile On-Demand 3D Loader Overlay (<768px only) */}
        <div className="md:hidden absolute inset-x-4 top-1/2 -translate-y-1/2 z-20 flex flex-col items-center pointer-events-none">
          {!mobile3dLoaded ? (
            <button
              type="button"
              onClick={handleLoadMobile3D}
              className="pointer-events-auto px-5 py-3.5 rounded-xl bg-[#0F294A]/92 backdrop-blur border border-[#00A8E8] text-white shadow-2xl flex flex-col items-center gap-1 max-w-xs text-center"
            >
              <span className="inline-flex items-center gap-2 text-sm font-bold">
                <Box className="w-4 h-4 text-[#00A8E8]" />
                {mobile3dLoading ? t.demo.loading3d : t.demo.load3dBtn}
              </span>
              <span className="text-[11px] text-slate-300 leading-tight">{t.demo.load3dHint}</span>
            </button>
          ) : (
            <div className="px-3.5 py-1.5 rounded-full bg-[#00A8E8]/90 text-white text-xs font-semibold shadow-lg">
              {t.demo.loaded3dBadge}
            </div>
          )}
        </div>

        {/* Desktop Translucent Floating Left Layer Sidebar (>=768px) */}
        <aside className="hidden md:flex flex-col absolute top-4 left-4 z-20 w-[280px] rounded-xl bg-[#0F294A]/85 backdrop-blur-md border border-white/15 shadow-2xl overflow-hidden">
          <button
            type="button"
            onClick={() => setSidebarOpen((v) => !v)}
            className="px-4 py-3 flex items-center justify-between border-b border-white/10 text-xs font-bold uppercase tracking-wider text-white"
          >
            <span className="inline-flex items-center gap-2">
              <Layers className="w-4 h-4 text-[#00A8E8]" />
              {t.demo.layersHeader}
            </span>
            {sidebarOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>

          {sidebarOpen && (
            <div className="p-4 space-y-3.5">
              {t.demo.layers.map((layer) => {
                const st = layerState[layer.id];
                return (
                  <div
                    key={layer.id}
                    className="rounded-lg bg-[#0A1C33]/75 border border-white/10 p-3 space-y-2"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <label className="inline-flex items-center gap-2 cursor-pointer font-semibold">
                        <input
                          type="checkbox"
                          checked={st.visible}
                          onChange={(e) =>
                            setLayerState((prev) => ({
                              ...prev,
                              [layer.id]: { ...prev[layer.id], visible: e.target.checked },
                            }))
                          }
                          className="rounded accent-[#00A8E8] w-3.5 h-3.5"
                        />
                        <span>{layer.label}</span>
                      </label>
                      <span className="text-[#7DD3FC] tabular-coords">{st.opacity}%</span>
                    </div>
                    <input
                      type="range"
                      min={10}
                      max={100}
                      value={st.opacity}
                      disabled={!st.visible}
                      onChange={(e) =>
                        setLayerState((prev) => ({
                          ...prev,
                          [layer.id]: { ...prev[layer.id], opacity: Number(e.target.value) },
                        }))
                      }
                      className="w-full accent-[#00A8E8] h-1.5 cursor-pointer disabled:opacity-40"
                    />
                  </div>
                );
              })}

              {/* Measurement Tools */}
              <div className="pt-2 border-t border-white/10">
                <div className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold mb-2">
                  {t.demo.toolsTitle}
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  {t.demo.tools.map((tool, i) => (
                    <button
                      key={tool}
                      type="button"
                      onClick={() => setActiveTool(i)}
                      className={`px-2.5 py-2 rounded-md text-xs font-medium flex items-center gap-1.5 transition-colors ${
                        activeTool === i
                          ? 'bg-[#00A8E8] text-white'
                          : 'bg-[#0A1C33]/80 text-slate-300 hover:bg-white/10'
                      }`}
                    >
                      <Ruler className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">{tool}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </aside>

        {/* Right Floating Map Controls (Desktop) */}
        <div className="hidden md:flex flex-col gap-1.5 absolute top-4 right-4 z-20 bg-[#0F294A]/85 backdrop-blur border border-white/15 rounded-xl p-1.5">
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(1.6, +(z + 0.15).toFixed(2)))}
            aria-label="Zoom in"
            className="w-9 h-9 rounded-lg hover:bg-white/10 flex items-center justify-center"
          >
            <Plus className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(1, +(z - 0.15).toFixed(2)))}
            aria-label="Zoom out"
            className="w-9 h-9 rounded-lg hover:bg-white/10 flex items-center justify-center"
          >
            <Minus className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => {
              setZoom(1);
              setSplitPct(50);
            }}
            aria-label="Reset view"
            className="w-9 h-9 rounded-lg hover:bg-white/10 flex items-center justify-center text-[#00A8E8]"
          >
            <Compass className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => document.documentElement.requestFullscreen?.().catch(() => {})}
            aria-label="Fullscreen"
            className="w-9 h-9 rounded-lg hover:bg-white/10 flex items-center justify-center"
          >
            <Maximize2 className="w-4 h-4" />
          </button>
        </div>

        {/* Bottom HUD Telemetry Bar (Desktop >=768px) */}
        <div className="hidden md:flex items-center justify-between gap-4 absolute inset-x-4 bottom-4 z-20 px-4 py-2.5 rounded-xl bg-[#0F294A]/90 backdrop-blur-md border border-white/15 text-xs tabular-coords">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <span>
              <strong className="px-1.5 py-0.5 rounded bg-[#00A8E8]/20 text-[#7DD3FC] mr-1.5">
                WGS84
              </strong>
              {coords.lat}° N, {coords.lon}° E
            </span>
            <span>
              <strong className="px-1.5 py-0.5 rounded bg-[#00A8E8]/20 text-[#7DD3FC] mr-1.5">
                СК-42
              </strong>
              X: {coords.skX} · Y: {coords.skY} · H: {coords.elev} м
            </span>
          </div>
          <div className="flex items-center gap-4 shrink-0">
            <span className="px-2 py-0.5 rounded bg-white/10 text-slate-200 font-semibold">
              EPSG:28413
            </span>
            <div className="flex items-center gap-2">
              <div className="w-24 h-1.5 border-x border-b border-white/80 relative">
                <span className="absolute -top-3.5 left-0 text-[10px] text-slate-300">0</span>
                <span className="absolute -top-3.5 right-0 text-[10px] text-slate-300">200 м</span>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Bottom Slide-Up Layer Drawer (<768px) */}
        <div className="md:hidden absolute inset-x-0 bottom-0 z-30 bg-[#0F294A]/95 backdrop-blur-md border-t border-white/15 rounded-t-2xl shadow-2xl">
          <button
            type="button"
            onClick={() => setDrawerOpen((v) => !v)}
            className="w-full px-4 pt-2.5 pb-3 flex flex-col items-center gap-1.5"
          >
            <span className="w-10 h-1 rounded-full bg-white/30" />
            <div className="w-full flex items-center justify-between text-xs font-bold">
              <span className="inline-flex items-center gap-2">
                <Layers className="w-4 h-4 text-[#00A8E8]" />
                {t.demo.layersDrawer}
              </span>
              <span className="text-[11px] text-[#7DD3FC] tabular-coords">
                {coords.lat}°N, {coords.lon}°E
              </span>
              {drawerOpen ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
            </div>
          </button>

          {drawerOpen && (
            <div className="px-4 pb-4 space-y-2">
              {t.demo.layers.map((layer) => {
                const st = layerState[layer.id];
                return (
                  <label
                    key={layer.id}
                    className="flex items-center justify-between px-3 py-2 rounded-lg bg-[#0A1C33]/80 border border-white/10 text-xs"
                  >
                    <span className="font-medium">{layer.label}</span>
                    <input
                      type="checkbox"
                      checked={st.visible}
                      onChange={(e) =>
                        setLayerState((prev) => ({
                          ...prev,
                          [layer.id]: { ...prev[layer.id], visible: e.target.checked },
                        }))
                      }
                      className="accent-[#00A8E8] w-4 h-4"
                    />
                  </label>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
