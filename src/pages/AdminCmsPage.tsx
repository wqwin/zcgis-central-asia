import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  Briefcase,
  CheckCircle2,
  Download,
  ExternalLink,
  FileSpreadsheet,
  FileText,
  FolderKanban,
  Globe,
  Handshake,
  Image as ImageIcon,
  Layers,
  Newspaper,
  Package,
  Plus,
  RotateCcw,
  Save,
  Settings,
  Trash2,
  Upload,
  Video,
} from 'lucide-react';
import { BrandLogo } from '../components/Navbar';
import {
  loadCmsDatabase,
  resetCmsDatabase,
  saveCmsDatabase,
  type CmsDatabase,
  type CmsEntry,
  type CollectionKey,
} from '../lib/cmsStore';
import {
  loadSiteSettings,
  saveSiteSettings,
  type SiteSettings,
} from '../lib/siteSettings';

type EditLang = 'ru' | 'zh' | 'en';

const COLLECTIONS: Array<{
  key: CollectionKey;
  label: string;
  sublabel: string;
  previewPath: string;
  categoryFieldLabel: string;
  bodyFieldLabel: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  {
    key: 'news',
    label: '新闻与技术动态',
    sublabel: 'News · content/news',
    previewPath: '/zh/news',
    categoryFieldLabel: '新闻分类（如：资质荣誉 / 技术实践）',
    bodyFieldLabel: '文章正文（空行分段）',
    icon: Newspaper,
  },
  {
    key: 'careers',
    label: '招纳贤士',
    sublabel: 'Careers · content/careers',
    previewPath: '/zh/careers',
    categoryFieldLabel: '工作地点（如：阿拉木图 / 西安总部）',
    bodyFieldLabel: '任职要求（每行一条）',
    icon: Briefcase,
  },
  {
    key: 'resources',
    label: '白皮书与资料中心',
    sublabel: 'Resources · content/resources',
    previewPath: '/zh/resources',
    categoryFieldLabel: '资料分类（如：企业简介 / 核心产品）',
    bodyFieldLabel: '核心亮点标签（每行一条）',
    icon: FileSpreadsheet,
  },
  {
    key: 'solutions',
    label: '行业解决方案',
    sublabel: 'Solutions · content/solutions',
    previewPath: '/zh/solutions/agrisense',
    categoryFieldLabel: '所属行业',
    bodyFieldLabel: '案例说明 / 详情',
    icon: Layers,
  },
  {
    key: 'products',
    label: '核心产品矩阵',
    sublabel: 'Products · content/products',
    previewPath: '/zh/products/spacebase',
    categoryFieldLabel: '产品定位短语',
    bodyFieldLabel: '特性标签（每行一条）',
    icon: Package,
  },
  {
    key: 'projects',
    label: '标杆项目案例',
    sublabel: 'Projects · content/projects',
    previewPath: '/zh/projects',
    categoryFieldLabel: '国家与行业（如：哈萨克斯坦 · 矿业）',
    bodyFieldLabel: '关键指标（每行一条）',
    icon: FolderKanban,
  },
  {
    key: 'partners',
    label: '渠道与合作伙伴',
    sublabel: 'Partners · content/partners',
    previewPath: '/zh/partners',
    categoryFieldLabel: '面向伙伴类型',
    bodyFieldLabel: '合作权益（每行一条）',
    icon: Handshake,
  },
];

export const AdminCmsPage: React.FC = () => {
  const [db, setDb] = useState<CmsDatabase>(() => loadCmsDatabase());
  const [siteSettings, setSiteSettings] = useState<SiteSettings>(() => loadSiteSettings());
  const [activeView, setActiveView] = useState<'collections' | 'settings'>('collections');
  const [activeCol, setActiveCol] = useState<CollectionKey>('news');
  const [selectedId, setSelectedId] = useState<string>(() => loadCmsDatabase().news[0]?.id || '');
  const [editLang, setEditLang] = useState<EditLang>('zh');
  const [savedNotice, setSavedNotice] = useState<string | null>(null);

  const colMeta = COLLECTIONS.find((c) => c.key === activeCol) || COLLECTIONS[0];
  const items = db[activeCol];
  const current = items.find((i) => i.id === selectedId) || items[0];

  const handleSelectCollection = (key: CollectionKey) => {
    setActiveView('collections');
    setActiveCol(key);
    setSelectedId(db[key][0]?.id || '');
    setSavedNotice(null);
  };

  const handleSaveSettings = () => {
    saveSiteSettings(siteSettings);
    setSavedNotice('站点视频与 TDK 设置已保存并同步前台！');
    window.setTimeout(() => setSavedNotice(null), 3500);
  };

  const updateCurrent = (patch: Partial<CmsEntry>) => {
    if (!current) return;
    setSavedNotice(null);
    setDb((prev) => ({
      ...prev,
      [activeCol]: prev[activeCol].map((item) =>
        item.id === current.id ? { ...item, ...patch } : item
      ),
    }));
  };

  const handleCreateEntry = () => {
    const ts = Date.now();
    const slug = `new-${activeCol}-${String(ts).slice(-4)}`;
    const entry: CmsEntry = {
      id: `${activeCol}-${ts}`,
      slug,
      filePath: `content/${activeCol}/${slug}.${activeCol === 'news' ? 'md' : 'json'}`,
      image: '/images/hero-terrain.jpg',
      tag: 'ZCGIS',
      date: new Date().toISOString().split('T')[0],
      category_ru: 'Общее',
      category_zh: '综合分类',
      category_en: 'General',
      title_ru: 'Новая запись ZCGIS',
      title_zh: '新建 ZCGIS 内容条目',
      title_en: 'New ZCGIS Entry',
      summary_ru: 'Краткое описание на русском языке...',
      summary_zh: '请输入中文摘要说明...',
      summary_en: 'Short description in English...',
      body_ru: 'Подробный текст или пункты списка (по одному на строку)...',
      body_zh: '请输入详细正文或要点列表（每行一条）...',
      body_en: 'Detailed body text or bullet items (one per line)...',
      meta_list_ru: ['ZCGIS'],
      meta_list_zh: ['ZCGIS'],
      meta_list_en: ['ZCGIS'],
    };
    const nextDb: CmsDatabase = {
      ...db,
      [activeCol]: [entry, ...db[activeCol]],
    };
    setDb(nextDb);
    saveCmsDatabase(nextDb);
    setSelectedId(entry.id);
    setSavedNotice('已新增条目并同步至前台预览');
  };

  const handleDeleteCurrent = () => {
    if (!current || items.length <= 1) return;
    const remaining = items.filter((i) => i.id !== current.id);
    const nextDb: CmsDatabase = { ...db, [activeCol]: remaining };
    setDb(nextDb);
    saveCmsDatabase(nextDb);
    setSelectedId(remaining[0]?.id || '');
    setSavedNotice('已删除条目并更新前台');
  };

  const handleSave = () => {
    saveCmsDatabase(db);
    setSavedNotice('已保存并实时同步到前台页面！');
    window.setTimeout(() => setSavedNotice(null), 3500);
  };

  const handleReset = () => {
    const fresh = resetCmsDatabase();
    setDb(fresh);
    setSelectedId(fresh[activeCol][0]?.id || '');
    setSavedNotice('已恢复出厂默认数据');
    window.setTimeout(() => setSavedNotice(null), 3000);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        updateCurrent({ image: reader.result });
      }
    };
    reader.readAsDataURL(file);
  };

  const handleExportJson = () => {
    if (!current) return;
    const blob = new Blob([JSON.stringify(current, null, 2)], {
      type: 'application/json;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${current.slug}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const categoryKey = `category_${editLang}` as const;
  const titleKey = `title_${editLang}` as const;
  const summaryKey = `summary_${editLang}` as const;
  const bodyKey = `body_${editLang}` as const;

  return (
    <div className="min-h-screen bg-[#F4F7FA] text-[#1E293B] flex flex-col">
      {/* Top CMS Studio Bar */}
      <header className="bg-[#0F294A] text-white border-b border-white/10 px-4 sm:px-6 h-16 flex items-center justify-between gap-4 shrink-0">
        <div className="flex items-center gap-4">
          <BrandLogo dark />
          <span className="h-5 w-px bg-white/20 hidden sm:inline-block" />
          <div>
            <div className="text-sm font-bold leading-tight">
              ZCGIS CMS 全站可视化内容管理台（7 大 UGC 集合）
            </div>
            <div className="text-[11px] text-[#7DD3FC]">
              保存后实时同步前台展示 · 生产环境直连 Pages CMS (.pages.yml) / Decap CMS
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={handleReset}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white/5 hover:bg-white/15 border border-white/15 text-xs font-semibold text-slate-200 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            重置默认
          </button>
          <Link
            to={colMeta.previewPath}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#00A8E8] hover:bg-[#2563EB] text-white text-xs font-semibold transition-colors whitespace-nowrap"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            查看当前栏目
          </Link>
          <Link
            to="/zh/"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold transition-colors whitespace-nowrap"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            返回首页
          </Link>
        </div>
      </header>

      <div className="flex-1 max-w-[1440px] w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-5 p-4 sm:p-6">
        {/* Left Sidebar: All 7 UGC Content Collections */}
        <aside className="lg:col-span-3 space-y-4">
          <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
            <div className="text-xs font-bold uppercase tracking-wider text-[#64748B] px-2 mb-2.5">
              全站 UGC 栏目 (7 Collections)
            </div>
            <nav className="space-y-1">
              {COLLECTIONS.map((col) => {
                const Icon = col.icon;
                const active = activeCol === col.key;
                return (
                  <button
                    key={col.key}
                    type="button"
                    onClick={() => handleSelectCollection(col.key)}
                    className={`w-full text-left px-3 py-2.5 rounded-lg flex items-center justify-between gap-2 transition-colors ${
                      activeView === 'collections' && active
                        ? 'bg-[#0F294A] text-white'
                        : 'hover:bg-[#F4F7FA] text-[#1E293B]'
                    }`}
                  >
                    <span className="flex items-center gap-2.5 min-w-0">
                      <Icon
                        className={`w-4 h-4 shrink-0 ${active ? 'text-[#00A8E8]' : 'text-[#64748B]'}`}
                      />
                      <span className="truncate">
                        <span className="block text-sm font-semibold">{col.label}</span>
                        <span
                          className={`block text-[11px] truncate ${
                            active ? 'text-slate-300' : 'text-[#64748B]'
                          }`}
                        >
                          {col.sublabel}
                        </span>
                      </span>
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-xs font-bold shrink-0 ${
                        active ? 'bg-[#00A8E8] text-white' : 'bg-slate-100 text-[#64748B]'
                      }`}
                    >
                      {db[col.key].length}
                    </span>
                  </button>
                );
              })}
            </nav>

            <div className="mt-3 pt-3 border-t border-slate-200">
              <button
                type="button"
                onClick={() => {
                  setActiveView('settings');
                  setSavedNotice(null);
                }}
                className={`w-full text-left px-3 py-2.5 rounded-lg flex items-center gap-2.5 transition-colors ${
                  activeView === 'settings'
                    ? 'bg-[#0F294A] text-white'
                    : 'hover:bg-[#F4F7FA] text-[#1E293B]'
                }`}
              >
                <Settings
                  className={`w-4 h-4 shrink-0 ${
                    activeView === 'settings' ? 'text-[#00A8E8]' : 'text-[#64748B]'
                  }`}
                />
                <span className="truncate">
                  <span className="block text-sm font-semibold">视频与 SEO / TDK 设置</span>
                  <span
                    className={`block text-[11px] truncate ${
                      activeView === 'settings' ? 'text-slate-300' : 'text-[#64748B]'
                    }`}
                  >
                    天幕视频 · TDK · 站长提交
                  </span>
                </span>
              </button>
            </div>
          </div>

          {/* Collection Entries List */}
          <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                {colMeta.label} ({items.length})
              </span>
              <button
                type="button"
                onClick={handleCreateEntry}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#00A8E8] hover:bg-[#2563EB] text-white text-xs font-semibold"
              >
                <Plus className="w-3.5 h-3.5" />
                新建
              </button>
            </div>
            <div className="space-y-2 max-h-[340px] overflow-y-auto pr-1">
              {items.map((item) => {
                const selected = item.id === current?.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedId(item.id)}
                    className={`w-full text-left p-3 rounded-lg border transition-colors ${
                      selected
                        ? 'border-[#00A8E8] bg-[#00A8E8]/5'
                        : 'border-slate-200 hover:border-slate-300 bg-white'
                    }`}
                  >
                    <div className="text-xs font-bold text-[#0F294A] line-clamp-1">
                      {item.title_zh}
                    </div>
                    <div className="text-[11px] text-[#64748B] line-clamp-1 mt-0.5">
                      {item.title_ru}
                    </div>
                    <div className="mt-1.5 flex items-center justify-between text-[10px] font-mono text-slate-400">
                      <span className="inline-flex items-center gap-1 truncate">
                        <FileText className="w-3 h-3 shrink-0" />
                        {item.slug}
                      </span>
                      <span>{item.date}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </aside>

        {/* Right Main Editor Panel */}
        <main className="lg:col-span-9">
          {activeView === 'settings' ? (
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="px-6 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-4 bg-[#F4F7FA]/60">
                <div>
                  <div className="text-xs font-mono text-[#64748B]">Site Settings · SEO &amp; Media</div>
                  <h1 className="text-lg font-extrabold text-[#0F294A] mt-0.5">
                    首页天幕视频、三语 TDK 与搜索引擎提交中心
                  </h1>
                </div>
                <div className="flex items-center gap-2">
                  {savedNotice && (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-semibold">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      {savedNotice}
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={handleSaveSettings}
                    className="inline-flex items-center gap-1.5 px-5 py-2 rounded-lg bg-[#00A8E8] hover:bg-[#2563EB] text-white text-xs font-semibold shadow-sm"
                  >
                    <Save className="w-3.5 h-3.5" />
                    保存设置
                  </button>
                </div>
              </div>

              <div className="p-6 space-y-6">
                {/* Video Configuration */}
                <div className="rounded-xl border border-slate-200 bg-[#F4F7FA]/50 p-5 space-y-4">
                  <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0F294A]">
                    <Video className="w-4 h-4 text-[#00A8E8]" />
                    首页天幕视频与宣传片配置（移动端自动降级为静态图）
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#1E293B] mb-1.5">
                      桌面端首屏静音循环背景视频 URL（推荐 3–5MB MP4，留空则显示动态天幕地形）
                    </label>
                    <input
                      type="url"
                      value={siteSettings.heroBgVideoUrl}
                      onChange={(e) =>
                        setSiteSettings((s) => ({ ...s, heroBgVideoUrl: e.target.value }))
                      }
                      placeholder="https://cdn.zcgis-ca.com/videos/hero-uav-loop.mp4"
                      className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-[#00A8E8]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#1E293B] mb-1.5">
                      完整企业宣传片弹窗链接（支持 MP4 直链或 YouTube/Vimeo 嵌入地址）
                    </label>
                    <input
                      type="url"
                      value={siteSettings.promoVideoUrl}
                      onChange={(e) =>
                        setSiteSettings((s) => ({ ...s, promoVideoUrl: e.target.value }))
                      }
                      placeholder="https://www.youtube.com/embed/..."
                      className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-[#00A8E8]"
                    />
                  </div>
                </div>

                {/* Trilingual TDK Editor */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0F294A]">
                      <Globe className="w-4 h-4 text-[#00A8E8]" />
                      首页三语 SEO TDK 设置（实时更新页面 &lt;title&gt; 与 Meta）
                    </span>
                    <div className="inline-flex rounded-lg border border-slate-200 bg-[#F4F7FA] p-1 text-xs font-semibold">
                      {(
                        [
                          ['ru', 'Русский'],
                          ['zh', '中文'],
                          ['en', 'English'],
                        ] as const
                      ).map(([code, label]) => (
                        <button
                          key={code}
                          type="button"
                          onClick={() => setEditLang(code)}
                          className={`px-3 py-1.5 rounded-md transition-colors ${
                            editLang === code
                              ? 'bg-[#0F294A] text-white'
                              : 'text-[#64748B] hover:text-[#0F294A]'
                          }`}
                        >
                          {label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-xl border border-slate-200 p-5 bg-[#F4F7FA]/40 space-y-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#1E293B] mb-1.5">
                        SEO Title ({editLang.toUpperCase()})
                      </label>
                      <input
                        type="text"
                        value={siteSettings.tdk[editLang].title}
                        onChange={(e) =>
                          setSiteSettings((s) => ({
                            ...s,
                            tdk: {
                              ...s.tdk,
                              [editLang]: { ...s.tdk[editLang], title: e.target.value },
                            },
                          }))
                        }
                        className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-semibold text-[#0F294A] focus:outline-none focus:ring-2 focus:ring-[#00A8E8]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#1E293B] mb-1.5">
                        SEO Description ({editLang.toUpperCase()})
                      </label>
                      <textarea
                        rows={3}
                        value={siteSettings.tdk[editLang].description}
                        onChange={(e) =>
                          setSiteSettings((s) => ({
                            ...s,
                            tdk: {
                              ...s.tdk,
                              [editLang]: { ...s.tdk[editLang], description: e.target.value },
                            },
                          }))
                        }
                        className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#1E293B] focus:outline-none focus:ring-2 focus:ring-[#00A8E8]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#1E293B] mb-1.5">
                        SEO Keywords ({editLang.toUpperCase()})
                      </label>
                      <input
                        type="text"
                        value={siteSettings.tdk[editLang].keywords}
                        onChange={(e) =>
                          setSiteSettings((s) => ({
                            ...s,
                            tdk: {
                              ...s.tdk,
                              [editLang]: { ...s.tdk[editLang], keywords: e.target.value },
                            },
                          }))
                        }
                        className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-[#1E293B] focus:outline-none focus:ring-2 focus:ring-[#00A8E8]"
                      />
                    </div>
                  </div>
                </div>

                {/* Search Engine Webmaster Submission Hub */}
                <div className="rounded-xl border border-slate-200 p-5 bg-white space-y-3">
                  <div className="text-xs font-bold uppercase tracking-wider text-[#0F294A]">
                    国内外搜索引擎收录与统计直达（提交 <code>/sitemap-index.xml</code>）
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs font-semibold">
                    <a
                      href="https://webmaster.yandex.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-3 rounded-lg border border-slate-200 hover:border-[#00A8E8] bg-[#F4F7FA] flex items-center justify-between text-[#0F294A]"
                    >
                      <span>Yandex Webmaster</span>
                      <ExternalLink className="w-3.5 h-3.5 text-[#00A8E8]" />
                    </a>
                    <a
                      href="https://search.google.com/search-console"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-3 rounded-lg border border-slate-200 hover:border-[#00A8E8] bg-[#F4F7FA] flex items-center justify-between text-[#0F294A]"
                    >
                      <span>Google Search Console</span>
                      <ExternalLink className="w-3.5 h-3.5 text-[#00A8E8]" />
                    </a>
                    <a
                      href="https://www.bing.com/webmasters"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-3 rounded-lg border border-slate-200 hover:border-[#00A8E8] bg-[#F4F7FA] flex items-center justify-between text-[#0F294A]"
                    >
                      <span>Bing Webmaster</span>
                      <ExternalLink className="w-3.5 h-3.5 text-[#00A8E8]" />
                    </a>
                    <a
                      href="https://metrika.yandex.ru/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-3 rounded-lg border border-slate-200 hover:border-[#00A8E8] bg-[#F4F7FA] flex items-center justify-between text-[#0F294A]"
                    >
                      <span>Yandex Metrica 统计</span>
                      <ExternalLink className="w-3.5 h-3.5 text-[#00A8E8]" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            current && (
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
              {/* Editor Header */}
              <div className="px-6 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-4 bg-[#F4F7FA]/60">
                <div className="min-w-0">
                  <div className="text-xs font-mono text-[#64748B]">{current.filePath}</div>
                  <h1 className="text-lg font-extrabold text-[#0F294A] mt-0.5 truncate">
                    {current.title_zh}
                  </h1>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {savedNotice && (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-semibold">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      {savedNotice}
                    </span>
                  )}
                  {items.length > 1 && (
                    <button
                      type="button"
                      onClick={handleDeleteCurrent}
                      className="inline-flex items-center gap-1 px-3 py-2 rounded-lg border border-rose-200 bg-rose-50 hover:bg-rose-100 text-xs font-semibold text-rose-700"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      删除
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={handleExportJson}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-xs font-semibold text-[#1E293B]"
                  >
                    <Download className="w-3.5 h-3.5" />
                    导出 JSON
                  </button>
                  <button
                    type="button"
                    onClick={handleSave}
                    className="inline-flex items-center gap-1.5 px-5 py-2 rounded-lg bg-[#00A8E8] hover:bg-[#2563EB] text-white text-xs font-semibold shadow-sm"
                  >
                    <Save className="w-3.5 h-3.5" />
                    保存并同步前台
                  </button>
                </div>
              </div>

              <div className="p-6 space-y-6">
                {/* Basic Metadata Row */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#1E293B] mb-1.5">
                      URL Slug
                    </label>
                    <input
                      type="text"
                      value={current.slug}
                      onChange={(e) => updateCurrent({ slug: e.target.value })}
                      className="w-full rounded-lg border border-slate-300 bg-[#F4F7FA] focus:bg-white px-3 py-2 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-[#00A8E8]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#1E293B] mb-1.5">
                      标签 / 徽章
                    </label>
                    <input
                      type="text"
                      value={current.tag}
                      onChange={(e) => updateCurrent({ tag: e.target.value })}
                      className="w-full rounded-lg border border-slate-300 bg-[#F4F7FA] focus:bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#00A8E8]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#1E293B] mb-1.5">
                      发布日期
                    </label>
                    <input
                      type="text"
                      value={current.date}
                      onChange={(e) => updateCurrent({ date: e.target.value })}
                      className="w-full rounded-lg border border-slate-300 bg-[#F4F7FA] focus:bg-white px-3 py-2 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-[#00A8E8]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#1E293B] mb-1.5">
                      封面图上传
                    </label>
                    <label className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg border border-dashed border-[#00A8E8] bg-[#00A8E8]/5 hover:bg-[#00A8E8]/10 text-xs font-semibold text-[#0F294A] cursor-pointer">
                      <Upload className="w-4 h-4 text-[#00A8E8]" />
                      <span>替换图片</span>
                      <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                    </label>
                  </div>
                </div>

                {/* Image Preview */}
                <div className="rounded-xl border border-slate-200 bg-[#F4F7FA] p-4 flex flex-col sm:flex-row items-center gap-4">
                  <img
                    src={current.image}
                    alt={current.title_zh}
                    className="w-full sm:w-52 aspect-[16/9] object-cover rounded-lg border border-slate-200 bg-[#0F294A]"
                  />
                  <div className="text-xs text-[#64748B] space-y-1">
                    <div className="inline-flex items-center gap-1.5 font-semibold text-[#0F294A]">
                      <ImageIcon className="w-4 h-4 text-[#00A8E8]" />
                      配图路径（支持本地图片即时上传与 Base64 预览）
                    </div>
                    <div className="font-mono break-all line-clamp-1">{current.image}</div>
                    <p>
                      点击右上角 <strong>「保存并同步前台」</strong> 后，前往{' '}
                      <Link to={colMeta.previewPath} className="text-[#00A8E8] font-semibold underline">
                        {colMeta.previewPath}
                      </Link>{' '}
                      即可立刻看到修改生效。
                    </p>
                  </div>
                </div>

                {/* Trilingual Field Tabs (RU / 中文 / EN) */}
                <div>
                  <div className="flex items-center justify-between flex-wrap gap-2 mb-3">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0F294A]">
                      <Globe className="w-4 h-4 text-[#00A8E8]" />
                      中 / 俄 / 英三语 UGC 内容编辑
                    </span>
                    <div className="inline-flex rounded-lg border border-slate-200 bg-[#F4F7FA] p-1 text-xs font-semibold">
                      {(
                        [
                          ['zh', '中文 (管理编辑)'],
                          ['ru', 'Русский (俄语主站)'],
                          ['en', 'English (英语)'],
                        ] as const
                      ).map(([code, label]) => (
                        <button
                          key={code}
                          type="button"
                          onClick={() => setEditLang(code)}
                          className={`px-3 py-1.5 rounded-md transition-colors ${
                            editLang === code
                              ? 'bg-[#0F294A] text-white'
                              : 'text-[#64748B] hover:text-[#0F294A]'
                          }`}
                        >
                          {label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-4 rounded-xl border border-slate-200 p-5 bg-[#F4F7FA]/40">
                    <div>
                      <label className="block text-xs font-semibold text-[#1E293B] mb-1.5">
                        {colMeta.categoryFieldLabel} ({editLang.toUpperCase()})
                      </label>
                      <input
                        type="text"
                        value={current[categoryKey]}
                        onChange={(e) => updateCurrent({ [categoryKey]: e.target.value })}
                        className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-[#1E293B] focus:outline-none focus:ring-2 focus:ring-[#00A8E8]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#1E293B] mb-1.5">
                        标题 ({editLang.toUpperCase()})
                      </label>
                      <input
                        type="text"
                        value={current[titleKey]}
                        onChange={(e) => updateCurrent({ [titleKey]: e.target.value })}
                        className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-semibold text-[#0F294A] focus:outline-none focus:ring-2 focus:ring-[#00A8E8]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#1E293B] mb-1.5">
                        摘要 / 简介 ({editLang.toUpperCase()})
                      </label>
                      <textarea
                        rows={2}
                        value={current[summaryKey]}
                        onChange={(e) => updateCurrent({ [summaryKey]: e.target.value })}
                        className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#1E293B] leading-relaxed focus:outline-none focus:ring-2 focus:ring-[#00A8E8]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#1E293B] mb-1.5">
                        {colMeta.bodyFieldLabel} ({editLang.toUpperCase()})
                      </label>
                      <textarea
                        rows={5}
                        value={current[bodyKey]}
                        onChange={(e) => updateCurrent({ [bodyKey]: e.target.value })}
                        className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#1E293B] leading-relaxed focus:outline-none focus:ring-2 focus:ring-[#00A8E8]"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            )
          )}
        </main>
      </div>
    </div>
  );
};
