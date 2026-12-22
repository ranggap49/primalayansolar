import React, { useEffect, useRef, useState } from 'react';
import {
  Bold,
  Italic,
  Underline,
  Heading2,
  Heading3,
  List,
  ListOrdered,
  Quote,
  Link2,
  ImagePlus,
  Code,
  CheckCircle2,
  AlertCircle,
  Plus,
  X,
  Pencil,
  Trash2,
  Sparkles,
  Tag as TagIcon,
  FolderOpen,
  FilePlus2,
  Upload
} from 'lucide-react';
import { AppCmsState, ArticlePost } from '../../types/solar';
import {
  HERO_SOLAR_VILLA_IMG,
  PROJECT_INDUSTRIAL_IMG,
  PROJECT_COMMERCIAL_IMG,
  HARDWARE_INVERTER_IMG
} from '../../data/initialData';
import {
  analyzeArticleSeoGeo,
  sanitizeArticleHtml,
  slugifyText
} from '../../utils/seoGeoAnalyzer';
import { ImageUploadField } from './ImageUploadField';

interface ArticleWysiwygEditorProps {
  cmsState: AppCmsState;
  onUpdateState: (updater: (prev: AppCmsState) => AppCmsState) => void;
  onNotify: (message: string) => void;
}

const DEFAULT_CATEGORIES = [
  'Regulasi PLTS',
  'Teknologi Tier-1',
  'Studi Kasus ROI',
  'Tips Perawatan',
  'Panduan Industri & ESG',
  'Berita & Inovasi Surya'
];

const SUGGESTED_TAGS = [
  'PLTS Industri',
  'PLTS Atap Pabrik',
  'ROI PLTS',
  'Panel Surya Tier-1',
  'EPC PLTS Indonesia',
  'ESG Energy',
  'PLTS Rumah',
  'Bebas Mati Lampu',
  'Jawa Barat',
  'Jakarta'
];

export const ArticleWysiwygEditor: React.FC<ArticleWysiwygEditorProps> = ({
  cmsState,
  onUpdateState,
  onNotify
}) => {
  const editorRef = useRef<HTMLDivElement | null>(null);
  const inlineImgFileRef = useRef<HTMLInputElement | null>(null);

  const [editingArticleId, setEditingArticleId] = useState<string | null>(null);
  const [title, setTitle] = useState<string>('');
  const [slug, setSlug] = useState<string>('');
  const [slugManuallyEdited, setSlugManuallyEdited] = useState<boolean>(false);
  const [category, setCategory] = useState<string>('Teknologi Tier-1');
  const [customCategories, setCustomCategories] = useState<string[]>(DEFAULT_CATEGORIES);
  const [newCategoryInput, setNewCategoryInput] = useState<string>('');
  const [tags, setTags] = useState<string[]>(['PLTS Indonesia', 'Panel Surya']);
  const [tagInput, setTagInput] = useState<string>('');
  const [author, setAuthor] = useState<string>('Tim Engineering Prima Solar Energi');
  const [excerpt, setExcerpt] = useState<string>('');
  const [featuredImage, setFeaturedImage] = useState<string>(PROJECT_INDUSTRIAL_IMG);
  const [htmlContent, setHtmlContent] = useState<string>(
    '<h2>Keunggulan Instalasi PLTS untuk Efisiensi Listrik</h2><p>Tuliskan panduan teknis, studi kasus ROI, kapasitas kWp, dan manfaat pengurangan emisi CO2 di sini...</p>'
  );
  const [sourceMode, setSourceMode] = useState<boolean>(false);

  // SEO & GEO Metadata state
  const [focusKeyword, setFocusKeyword] = useState<string>('PLTS untuk industri');
  const [seoTitle, setSeoTitle] = useState<string>('');
  const [seoDescription, setSeoDescription] = useState<string>('');

  // Inline Image Insert Panel state
  const [showInsertImageBox, setShowInsertImageBox] = useState<boolean>(false);
  const [inlineImageUrl, setInlineImageUrl] = useState<string>('');
  const [inlineImageAlt, setInlineImageAlt] = useState<string>('Instalasi Panel Surya Tier-1 Prima Solar Energi');
  const [inlineImageCaption, setInlineImageCaption] = useState<string>('');

  // Keep contentEditable synced when switching articles or toggling sourceMode
  useEffect(() => {
    if (!sourceMode && editorRef.current && editorRef.current.innerHTML !== htmlContent) {
      editorRef.current.innerHTML = htmlContent;
    }
  }, [editingArticleId, sourceMode]);

  const allCategories = Array.from(
    new Set([...customCategories, ...cmsState.articles.map((a) => a.category)])
  );

  const seoAnalysis = analyzeArticleSeoGeo({
    title,
    slug: slug || slugifyText(title),
    focusKeyword,
    metaTitle: seoTitle || title,
    metaDescription: seoDescription || excerpt,
    htmlContent,
    featuredImage,
    tags
  });

  const handleTitleChange = (nextTitle: string) => {
    setTitle(nextTitle);
    if (!slugManuallyEdited) {
      setSlug(slugifyText(nextTitle));
    }
    if (!seoTitle) {
      setSeoTitle(nextTitle.slice(0, 65));
    }
  };

  const execFormat = (command: string, value?: string) => {
    if (sourceMode) return;
    editorRef.current?.focus();
    document.execCommand(command, false, value);
    if (editorRef.current) {
      setHtmlContent(editorRef.current.innerHTML);
    }
  };

  const handleInsertLink = () => {
    if (sourceMode) return;
    const url = 'https://primasolarenergi.com/our-service/';
    editorRef.current?.focus();
    document.execCommand('createLink', false, url);
    if (editorRef.current) {
      setHtmlContent(editorRef.current.innerHTML);
    }
  };

  const insertImageHtmlIntoEditor = (src: string, alt: string, caption: string) => {
    if (!src.trim()) return;
    const safeAlt = alt.replace(/"/g, '&quot;');
    const safeCaption = caption.trim();
    const figureHtml = safeCaption
      ? `<figure><img src="${src}" alt="${safeAlt}" style="max-width:100%;border-radius:12px;" /><figcaption style="font-size:12px;color:#64748b;margin-top:4px;">${safeCaption}</figcaption></figure><p><br/></p>`
      : `<p><img src="${src}" alt="${safeAlt}" style="max-width:100%;border-radius:12px;" /></p><p><br/></p>`;

    if (sourceMode) {
      setHtmlContent((prev) => `${prev}\n${figureHtml}`);
    } else if (editorRef.current) {
      editorRef.current.focus();
      const inserted = document.execCommand('insertHTML', false, figureHtml);
      if (!inserted) {
        editorRef.current.innerHTML += figureHtml;
      }
      setHtmlContent(editorRef.current.innerHTML);
    }
    setShowInsertImageBox(false);
    setInlineImageUrl('');
    setInlineImageCaption('');
    onNotify('Gambar berhasil disisipkan ke dalam isi artikel.');
  };

  const handleInlineImageFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setInlineImageUrl(String(reader.result || ''));
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleAddTag = (tagToAdd?: string) => {
    const clean = (tagToAdd ?? tagInput).trim();
    if (!clean) return;
    if (!tags.some((t) => t.toLowerCase() === clean.toLowerCase())) {
      setTags((prev) => [...prev, clean]);
    }
    if (!tagToAdd) setTagInput('');
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setTags((prev) => prev.filter((t) => t !== tagToRemove));
  };

  const handleAddCustomCategory = () => {
    const clean = newCategoryInput.trim();
    if (!clean) return;
    if (!allCategories.includes(clean)) {
      setCustomCategories((prev) => [...prev, clean]);
    }
    setCategory(clean);
    setNewCategoryInput('');
    onNotify(`Kategori baru "${clean}" ditambahkan.`);
  };

  const resetToNewArticle = () => {
    setEditingArticleId(null);
    setTitle('');
    setSlug('');
    setSlugManuallyEdited(false);
    setCategory('Teknologi Tier-1');
    setTags(['PLTS Indonesia', 'Panel Surya']);
    setExcerpt('');
    setFeaturedImage(PROJECT_INDUSTRIAL_IMG);
    const starter =
      '<h2>Keunggulan Instalasi PLTS untuk Efisiensi Listrik</h2><p>Tuliskan panduan teknis, studi kasus ROI, kapasitas kWp, dan manfaat pengurangan emisi CO2 di sini...</p>';
    setHtmlContent(starter);
    setFocusKeyword('PLTS untuk industri');
    setSeoTitle('');
    setSeoDescription('');
    setSourceMode(false);
    if (editorRef.current) editorRef.current.innerHTML = starter;
  };

  const loadArticleForEdit = (art: ArticlePost) => {
    setEditingArticleId(art.id);
    setTitle(art.title);
    setSlug(art.slug);
    setSlugManuallyEdited(true);
    setCategory(art.category);
    setTags(art.tags || []);
    setAuthor(art.author);
    setExcerpt(art.excerpt);
    setFeaturedImage(art.featuredImage || PROJECT_INDUSTRIAL_IMG);
    const bodyHtml = art.isHtmlContent || /<[a-z][\s\S]*>/i.test(art.content)
      ? art.content
      : `<p>${art.content}</p>`;
    setHtmlContent(bodyHtml);
    setFocusKeyword(art.focusKeyword || '');
    setSeoTitle(art.seoTitle || art.title);
    setSeoDescription(art.seoDescription || art.excerpt);
    setSourceMode(false);
    if (editorRef.current) editorRef.current.innerHTML = bodyHtml;
    onNotify(`Memuat artikel "${art.title}" ke editor WYSIWYG.`);
  };

  const handleSaveArticle = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const sanitizedHtml = sanitizeArticleHtml(htmlContent);
    const finalSlug = slug.trim() || slugifyText(title);
    const nowFormatted = new Date().toLocaleDateString('id-ID', {
      day: '2-digit',
      month: 'long',
      year: 'numeric'
    });

    const articlePayload: ArticlePost = {
      id: editingArticleId || `art-${Date.now()}`,
      title: title.trim(),
      slug: finalSlug,
      category,
      publishedDate: editingArticleId
        ? cmsState.articles.find((a) => a.id === editingArticleId)?.publishedDate || nowFormatted
        : nowFormatted,
      readTimeMinutes: seoAnalysis.readTimeMinutes,
      author: author.trim() || 'Tim Engineering Prima Solar Energi',
      excerpt:
        excerpt.trim() ||
        seoDescription.trim() ||
        'Panduan teknis energi surya dan efisiensi listrik dari PT. Primalayan Citra Mandiri.',
      content: sanitizedHtml,
      featuredImage: featuredImage.trim() || undefined,
      tags,
      focusKeyword: focusKeyword.trim() || undefined,
      seoTitle: seoTitle.trim() || title.trim(),
      seoDescription: seoDescription.trim() || excerpt.trim(),
      isHtmlContent: true
    };

    if (editingArticleId) {
      onUpdateState((prev) => ({
        ...prev,
        articles: prev.articles.map((a) => (a.id === editingArticleId ? articlePayload : a))
      }));
      onNotify(`Artikel "${articlePayload.title}" berhasil diperbarui!`);
    } else {
      onUpdateState((prev) => ({
        ...prev,
        articles: [articlePayload, ...prev.articles]
      }));
      onNotify(`Artikel baru "${articlePayload.title}" berhasil diterbitkan ke website!`);
      resetToNewArticle();
    }
  };

  const scoreTone =
    seoAnalysis.overallScore >= 75
      ? 'text-emerald-700 bg-emerald-100 border-emerald-200 dark:text-emerald-300 dark:bg-emerald-950/70 dark:border-emerald-800'
      : seoAnalysis.overallScore >= 45
      ? 'text-amber-800 bg-amber-100 border-amber-200 dark:text-amber-300 dark:bg-amber-950/70 dark:border-amber-800'
      : 'text-rose-800 bg-rose-100 border-rose-200 dark:text-rose-300 dark:bg-rose-950/70 dark:border-rose-800';

  const mediaPresets = [
    { label: 'Atap Pabrik', url: PROJECT_INDUSTRIAL_IMG },
    { label: 'Gedung Komersial', url: PROJECT_COMMERCIAL_IMG },
    { label: 'Hero Villa Surya', url: HERO_SOLAR_VILLA_IMG },
    { label: 'Inverter Hybrid', url: HARDWARE_INVERTER_IMG }
  ];

  return (
    <div className="space-y-6" data-testid="article-wysiwyg-editor">
      {/* Top Action Header */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-amber-600 dark:text-amber-400 uppercase tracking-wider">
            Blog &amp; Artikel GEO · WYSIWYG Rich Editor
          </span>
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white mt-0.5">
            {editingArticleId ? 'Edit Artikel Terbit' : 'Buat Artikel Edukasi & GEO Baru'}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1">
            Dilengkapi editor visual WYSIWYG, sisip gambar di dalam artikel, Featured Image, kategori, tag, serta indikator skor SEO &amp; GEO real-time.
          </p>
        </div>

        {editingArticleId && (
          <button
            type="button"
            onClick={resetToNewArticle}
            className="px-4 py-2.5 rounded-xl bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer shrink-0"
          >
            <FilePlus2 className="w-4 h-4" />
            <span>Tulis Artikel Baru</span>
          </button>
        )}
      </div>

      {/* Main 12-Col Editor Form */}
      <form onSubmit={handleSaveArticle} className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* LEFT 8 COLS: Title, Excerpt, WYSIWYG Toolbar & Content Canvas */}
        <div className="xl:col-span-8 space-y-5">
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-4">
            <div>
              <label htmlFor="wysiwyg-title" className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Judul Artikel *
              </label>
              <input
                id="wysiwyg-title"
                type="text"
                required
                placeholder="Contoh: Panduan Biaya Pemasangan PLTS Industri 100 kWp di Cikarang"
                value={title}
                onChange={(e) => handleTitleChange(e.target.value)}
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white px-4 py-2.5 text-base font-bold"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="wysiwyg-slug" className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  URL Slug Artikel
                </label>
                <input
                  id="wysiwyg-slug"
                  type="text"
                  value={slug}
                  onChange={(e) => {
                    setSlugManuallyEdited(true);
                    setSlug(slugifyText(e.target.value));
                  }}
                  placeholder="panduan-plts-industri-100-kwp"
                  className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200 px-3 py-2 text-xs font-mono-num"
                />
              </div>
              <div>
                <label htmlFor="wysiwyg-author" className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Penulis / Divisi
                </label>
                <input
                  id="wysiwyg-author"
                  type="text"
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white px-3 py-2 text-xs"
                />
              </div>
            </div>

            <div>
              <label htmlFor="wysiwyg-excerpt" className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Ringkasan Singkat (Excerpt)
              </label>
              <textarea
                id="wysiwyg-excerpt"
                rows={2}
                placeholder="Ringkasan 1–2 kalimat yang tampil di kartu artikel dan sorotan pembuka..."
                value={excerpt}
                onChange={(e) => setExcerpt(e.target.value)}
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white px-3.5 py-2 text-sm"
              />
            </div>

            {/* WYSIWYG RICH TEXT EDITOR */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  Isi Artikel (Editor WYSIWYG Visual)
                </span>
                <span className="text-[11px] font-mono-num text-slate-500 dark:text-slate-400">
                  {seoAnalysis.wordCount} kata · ~{seoAnalysis.readTimeMinutes} menit baca
                </span>
              </div>

              {/* Formatting Toolbar */}
              <div
                className="flex flex-wrap items-center gap-1 p-2 rounded-t-xl bg-slate-100 dark:bg-slate-950 border border-slate-300 dark:border-slate-700"
                role="toolbar"
                aria-label="Toolbar Format Artikel WYSIWYG"
              >
                <button
                  type="button"
                  onClick={() => execFormat('bold')}
                  aria-label="Tebal (Bold)"
                  title="Bold"
                  className="p-2 rounded-lg hover:bg-white dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 cursor-pointer"
                >
                  <Bold className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => execFormat('italic')}
                  aria-label="Miring (Italic)"
                  title="Italic"
                  className="p-2 rounded-lg hover:bg-white dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 cursor-pointer"
                >
                  <Italic className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => execFormat('underline')}
                  aria-label="Garis Bawah (Underline)"
                  title="Underline"
                  className="p-2 rounded-lg hover:bg-white dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 cursor-pointer"
                >
                  <Underline className="w-4 h-4" />
                </button>

                <span className="w-px h-5 bg-slate-300 dark:bg-slate-700 mx-1" aria-hidden="true" />

                <button
                  type="button"
                  onClick={() => execFormat('formatBlock', '<h2>')}
                  aria-label="Sub-Judul H2"
                  title="Heading 2"
                  className="p-2 rounded-lg hover:bg-white dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 cursor-pointer"
                >
                  <Heading2 className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => execFormat('formatBlock', '<h3>')}
                  aria-label="Sub-Judul H3"
                  title="Heading 3"
                  className="p-2 rounded-lg hover:bg-white dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 cursor-pointer"
                >
                  <Heading3 className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => execFormat('insertUnorderedList')}
                  aria-label="Daftar Poin"
                  title="Bullet List"
                  className="p-2 rounded-lg hover:bg-white dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 cursor-pointer"
                >
                  <List className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => execFormat('insertOrderedList')}
                  aria-label="Daftar Bernomor"
                  title="Numbered List"
                  className="p-2 rounded-lg hover:bg-white dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 cursor-pointer"
                >
                  <ListOrdered className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => execFormat('formatBlock', '<blockquote>')}
                  aria-label="Kutipan (Blockquote)"
                  title="Blockquote"
                  className="p-2 rounded-lg hover:bg-white dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 cursor-pointer"
                >
                  <Quote className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleInsertLink}
                  aria-label="Sisipkan Tautan"
                  title="Insert Link"
                  className="p-2 rounded-lg hover:bg-white dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 cursor-pointer"
                >
                  <Link2 className="w-4 h-4" />
                </button>

                <span className="w-px h-5 bg-slate-300 dark:bg-slate-700 mx-1" aria-hidden="true" />

                <button
                  type="button"
                  onClick={() => setShowInsertImageBox((prev) => !prev)}
                  className="px-2.5 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <ImagePlus className="w-3.5 h-3.5" />
                  <span>Sisipkan Gambar</span>
                </button>

                <button
                  type="button"
                  onClick={() => setSourceMode((prev) => !prev)}
                  className={`ml-auto px-2.5 py-1.5 rounded-lg text-xs font-bold inline-flex items-center gap-1 cursor-pointer ${
                    sourceMode
                      ? 'bg-[#0B1528] text-amber-400'
                      : 'bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                  }`}
                >
                  <Code className="w-3.5 h-3.5" />
                  <span>{sourceMode ? 'Mode Visual' : 'Mode HTML'}</span>
                </button>
              </div>

              {/* Inline Insert Image Drawer */}
              {showInsertImageBox && (
                <div className="p-4 rounded-xl bg-amber-50/80 dark:bg-slate-950 border border-amber-300 dark:border-amber-500/40 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold text-slate-900 dark:text-white">
                      Sisipkan Gambar ke Dalam Artikel
                    </span>
                    <button
                      type="button"
                      onClick={() => setShowInsertImageBox(false)}
                      aria-label="Tutup kotak sisip gambar"
                      className="text-slate-500 hover:text-slate-900 dark:hover:text-white cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-2">
                    <input
                      ref={inlineImgFileRef}
                      type="file"
                      accept="image/*"
                      onChange={handleInlineImageFileUpload}
                      className="hidden"
                    />
                    <button
                      type="button"
                      onClick={() => inlineImgFileRef.current?.click()}
                      className="px-3 py-2 rounded-lg bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer shrink-0"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      <span>Unggah dari Perangkat</span>
                    </button>
                    <input
                      type="text"
                      placeholder="Atau tempel URL gambar..."
                      value={inlineImageUrl.startsWith('data:image/') ? '[Gambar Terunggah]' : inlineImageUrl}
                      onChange={(e) => setInlineImageUrl(e.target.value)}
                      className="flex-1 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white px-3 py-1.5 text-xs"
                    />
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-[11px] font-semibold text-slate-600 dark:text-slate-400">Pilih Cepat:</span>
                    {mediaPresets.map((p) => (
                      <button
                        key={p.label}
                        type="button"
                        onClick={() => setInlineImageUrl(p.url)}
                        className="px-2 py-1 rounded-md bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[11px] font-semibold text-slate-700 dark:text-slate-200 cursor-pointer"
                      >
                        {p.label}
                      </button>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <input
                      type="text"
                      placeholder="Alt Text Gambar (Penting untuk SEO)"
                      value={inlineImageAlt}
                      onChange={(e) => setInlineImageAlt(e.target.value)}
                      className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white px-3 py-1.5 text-xs"
                    />
                    <input
                      type="text"
                      placeholder="Caption di bawah gambar (Opsional)"
                      value={inlineImageCaption}
                      onChange={(e) => setInlineImageCaption(e.target.value)}
                      className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white px-3 py-1.5 text-xs"
                    />
                  </div>

                  <button
                    type="button"
                    disabled={!inlineImageUrl}
                    onClick={() =>
                      insertImageHtmlIntoEditor(inlineImageUrl, inlineImageAlt, inlineImageCaption)
                    }
                    className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 text-white text-xs font-bold cursor-pointer"
                  >
                    Masukkan Gambar ke Artikel
                  </button>
                </div>
              )}

              {/* Visual Canvas OR HTML Source Editor */}
              {sourceMode ? (
                <textarea
                  aria-label="Sumber HTML Artikel"
                  rows={12}
                  value={htmlContent}
                  onChange={(e) => setHtmlContent(e.target.value)}
                  className="w-full rounded-b-xl border border-t-0 border-slate-300 dark:border-slate-700 bg-[#0B1528] text-amber-200 font-mono-num text-xs p-4 leading-relaxed"
                />
              ) : (
                <div
                  ref={editorRef}
                  contentEditable
                  suppressContentEditableWarning
                  role="textbox"
                  aria-multiline="true"
                  aria-label="Editor Konten Visual Artikel"
                  data-testid="wysiwyg-content-canvas"
                  onInput={(e) => setHtmlContent(e.currentTarget.innerHTML)}
                  className="min-h-[280px] max-h-[520px] overflow-y-auto rounded-b-xl border border-t-0 border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 p-4 text-sm leading-relaxed focus:outline-none focus:ring-2 focus:ring-amber-500/50 [&_h2]:text-lg [&_h2]:font-extrabold [&_h2]:mt-3 [&_h2]:mb-1.5 [&_h3]:text-base [&_h3]:font-bold [&_h3]:mt-2.5 [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:pl-5 [&_blockquote]:border-l-4 [&_blockquote]:border-amber-500 [&_blockquote]:pl-3 [&_blockquote]:italic [&_img]:rounded-xl [&_img]:my-3 [&_img]:max-h-64"
                />
              )}
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="submit"
                data-testid="publish-article-btn"
                className="px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs inline-flex items-center gap-2 cursor-pointer shadow-sm"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>
                  {editingArticleId ? 'Simpan Perubahan Artikel' : 'Terbitkan Artikel ke Website'}
                </span>
              </button>
              <button
                type="button"
                onClick={resetToNewArticle}
                className="px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-bold cursor-pointer"
              >
                Reset Form
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT 4 COLS: Featured Image, Categories, Tags, Live SEO & GEO Indicator */}
        <div className="xl:col-span-4 space-y-5">
          {/* Featured Image Card */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 space-y-3">
            <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
              Featured Image (Gambar Utama)
            </h3>
            <ImageUploadField
              id="article-featured-image"
              label="Pilih atau Unggah Featured Image"
              value={featuredImage}
              defaultValue={PROJECT_INDUSTRIAL_IMG}
              presets={mediaPresets}
              previewClassName="h-36 w-full object-cover"
              onChange={setFeaturedImage}
            />
          </div>

          {/* Categories & Tags Card */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 space-y-4">
            <div className="space-y-2">
              <label htmlFor="article-category-select" className="text-xs font-extrabold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                <FolderOpen className="w-3.5 h-3.5 text-amber-500" />
                <span>Kategori Artikel</span>
              </label>
              <select
                id="article-category-select"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white px-3 py-2 text-xs font-semibold"
              >
                {allCategories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>

              <div className="flex gap-1.5">
                <input
                  type="text"
                  placeholder="Tambah kategori baru..."
                  value={newCategoryInput}
                  onChange={(e) => setNewCategoryInput(e.target.value)}
                  className="flex-1 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white px-2.5 py-1.5 text-xs"
                />
                <button
                  type="button"
                  onClick={handleAddCustomCategory}
                  className="px-3 py-1.5 rounded-lg bg-slate-900 dark:bg-slate-800 text-white text-xs font-bold cursor-pointer"
                >
                  + Tambah
                </button>
              </div>
            </div>

            {/* Tags Management */}
            <div className="space-y-2 pt-3 border-t border-slate-100 dark:border-slate-800">
              <label htmlFor="article-tag-input" className="text-xs font-extrabold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                <TagIcon className="w-3.5 h-3.5 text-emerald-500" />
                <span>Tag Artikel ({tags.length})</span>
              </label>

              <div className="flex flex-wrap gap-1.5">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-50 dark:bg-amber-500/15 border border-amber-200 dark:border-amber-500/40 text-amber-900 dark:text-amber-300 text-[11px] font-bold"
                  >
                    #{tag}
                    <button
                      type="button"
                      onClick={() => handleRemoveTag(tag)}
                      aria-label={`Hapus tag ${tag}`}
                      className="hover:text-rose-600 cursor-pointer"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>

              <div className="flex gap-1.5">
                <input
                  id="article-tag-input"
                  type="text"
                  placeholder="Ketik tag lalu tekan Enter..."
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleAddTag();
                    }
                  }}
                  className="flex-1 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white px-2.5 py-1.5 text-xs"
                />
                <button
                  type="button"
                  onClick={() => handleAddTag()}
                  className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Tag</span>
                </button>
              </div>

              <div className="flex flex-wrap gap-1 pt-1">
                {SUGGESTED_TAGS.filter((t) => !tags.includes(t))
                  .slice(0, 6)
                  .map((sTag) => (
                    <button
                      key={sTag}
                      type="button"
                      onClick={() => handleAddTag(sTag)}
                      className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 hover:bg-amber-100 dark:hover:bg-amber-500/20 text-slate-600 dark:text-slate-300 text-[10px] font-semibold cursor-pointer"
                    >
                      + {sTag}
                    </button>
                  ))}
              </div>
            </div>
          </div>

          {/* LIVE SEO & GEO INDICATOR CARD */}
          <div
            className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 space-y-4"
            data-testid="article-seo-indicator"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-amber-500" />
                <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                  Indikator SEO &amp; GEO Artikel
                </h3>
              </div>
              <span className={`px-2.5 py-1 rounded-lg border text-xs font-extrabold ${scoreTone}`}>
                {seoAnalysis.overallScore}/100
              </span>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-[11px] font-semibold text-slate-600 dark:text-slate-400">
                <span>{seoAnalysis.level}</span>
                <span>SEO {seoAnalysis.seoScore} · GEO {seoAnalysis.geoScore}</span>
              </div>
              <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${
                    seoAnalysis.overallScore >= 75
                      ? 'bg-emerald-500'
                      : seoAnalysis.overallScore >= 45
                      ? 'bg-amber-500'
                      : 'bg-rose-500'
                  }`}
                  style={{ width: `${seoAnalysis.overallScore}%` }}
                />
              </div>
            </div>

            <div>
              <label htmlFor="article-focus-kw" className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 mb-1">
                Focus Keyword Utama
              </label>
              <input
                id="article-focus-kw"
                type="text"
                value={focusKeyword}
                onChange={(e) => setFocusKeyword(e.target.value)}
                placeholder="Misal: biaya instalasi solar panel 100 kWp"
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white px-3 py-1.5 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
              />
            </div>

            <div>
              <div className="flex justify-between text-[11px] mb-1">
                <label htmlFor="article-meta-title" className="font-bold text-slate-700 dark:text-slate-300">
                  Meta Title
                </label>
                <span className="font-mono-num text-slate-500">{seoAnalysis.metaTitleLength}/68</span>
              </div>
              <input
                id="article-meta-title"
                type="text"
                value={seoTitle}
                onChange={(e) => setSeoTitle(e.target.value)}
                placeholder="Judul tampil di hasil pencarian Google..."
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white px-3 py-1.5 text-xs focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
              />
            </div>

            <div>
              <div className="flex justify-between text-[11px] mb-1">
                <label htmlFor="article-meta-desc" className="font-bold text-slate-700 dark:text-slate-300">
                  Meta Description
                </label>
                <span className="font-mono-num text-slate-500">{seoAnalysis.metaDescLength}/168</span>
              </div>
              <textarea
                id="article-meta-desc"
                rows={3}
                value={seoDescription}
                onChange={(e) => setSeoDescription(e.target.value)}
                placeholder="Deskripsi 120–160 karakter dengan angka ROI / kWp..."
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white px-3 py-1.5 text-xs focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
              />
            </div>

            {/* Live Google SERP Preview */}
            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-1">
              <div className="text-[10px] font-bold text-slate-400 uppercase">Pratinjau Google Search</div>
              <div className="text-[11px] text-emerald-700 dark:text-emerald-400 truncate font-mono-num">
                primasolarenergi.com/artikel/{slug || slugifyText(title) || 'slug-artikel'}
              </div>
              <div className="text-xs font-bold text-blue-700 dark:text-blue-400 line-clamp-1">
                {seoTitle || title || 'Judul Artikel Prima Solar Energi'}
              </div>
              <div className="text-[11px] text-slate-600 dark:text-slate-400 line-clamp-2">
                {seoDescription || excerpt || 'Ringkasan meta description akan tampil di sini pada hasil pencarian Google dan AI Overview.'}
              </div>
            </div>

            {/* 9-Point SEO & GEO Checklist */}
            <div className="space-y-1.5 max-h-56 overflow-y-auto pr-1">
              {seoAnalysis.checks.map((item) => (
                <div
                  key={item.id}
                  className="flex items-start gap-2 text-[11px] p-1.5 rounded-lg bg-slate-50/80 dark:bg-slate-950/70"
                >
                  {item.passed ? (
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                  ) : (
                    <AlertCircle className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                  )}
                  <div className="min-w-0">
                    <div className="font-bold text-slate-800 dark:text-slate-200">{item.label}</div>
                    <div className="text-slate-500 dark:text-slate-400">{item.detail}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </form>

      {/* Published Articles Management List */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-4">
        <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
          Daftar Artikel Terbit ({cmsState.articles.length})
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {cmsState.articles.map((art) => (
            <div
              key={art.id}
              className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950 flex gap-3.5 items-start"
            >
              {art.featuredImage && (
                <img
                  src={art.featuredImage}
                  alt={art.title}
                  className="w-16 h-16 rounded-lg object-cover shrink-0 border border-slate-200 dark:border-slate-800"
                />
              )}
              <div className="flex-1 min-w-0 space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-bold text-amber-700 dark:text-amber-400 uppercase">
                    {art.category}
                  </span>
                  <span className="text-[10px] text-slate-500">{art.publishedDate}</span>
                </div>
                <div className="text-xs font-bold text-slate-900 dark:text-white line-clamp-2">
                  {art.title}
                </div>
                {art.tags && art.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1">
                    {art.tags.slice(0, 3).map((t) => (
                      <span
                        key={t}
                        className="px-1.5 py-0.5 rounded bg-slate-200/70 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-[10px]"
                      >
                        #{t}
                      </span>
                    ))}
                  </div>
                )}
              </div>
              <div className="flex flex-col gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => loadArticleForEdit(art)}
                  aria-label={`Edit artikel ${art.title}`}
                  className="p-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-amber-500 cursor-pointer"
                >
                  <Pencil className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onUpdateState((prev) => ({
                      ...prev,
                      articles: prev.articles.filter((a) => a.id !== art.id)
                    }));
                    if (editingArticleId === art.id) resetToNewArticle();
                    onNotify(`Artikel "${art.title}" dihapus.`);
                  }}
                  aria-label={`Hapus artikel ${art.title}`}
                  className="p-1.5 rounded-lg bg-white dark:bg-slate-900 border border-rose-200 dark:border-rose-900 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/60 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
