import React, { useState } from 'react';
import { Sparkles, CheckCircle2, Globe, BarChart3, Plus, ChevronDown, ChevronUp } from 'lucide-react';
import { analyzeWordingSeoGeo } from '../../utils/seoGeoAnalyzer';

interface SeoGeoFieldAssistantProps {
  text: string;
  fieldLabel?: string;
  minChars?: number;
  maxChars?: number;
  onInsertKeyword?: (keyword: string) => void;
  defaultExpanded?: boolean;
}

export const SeoGeoFieldAssistant: React.FC<SeoGeoFieldAssistantProps> = ({
  text,
  fieldLabel,
  minChars = 30,
  maxChars = 320,
  onInsertKeyword,
  defaultExpanded = false
}) => {
  const [expanded, setExpanded] = useState<boolean>(defaultExpanded);
  const analysis = analyzeWordingSeoGeo(text, { minChars, maxChars });

  const badgeTone =
    analysis.overallScore >= 75
      ? 'bg-emerald-100 text-emerald-800 border-emerald-200 dark:bg-emerald-950/70 dark:text-emerald-300 dark:border-emerald-800'
      : analysis.overallScore >= 45
      ? 'bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-950/70 dark:text-amber-300 dark:border-amber-800'
      : 'bg-rose-100 text-rose-800 border-rose-200 dark:bg-rose-950/70 dark:text-rose-300 dark:border-rose-800';

  const barColor =
    analysis.overallScore >= 75
      ? 'bg-emerald-500'
      : analysis.overallScore >= 45
      ? 'bg-amber-500'
      : 'bg-rose-500';

  return (
    <div
      className="mt-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/90 dark:bg-slate-950/80 px-3.5 py-2.5 text-xs space-y-2"
      data-testid="seo-geo-field-assistant"
    >
      {/* Compact Always-Visible SEO & GEO Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-lg border font-bold ${badgeTone}`}>
            <Sparkles className="w-3 h-3 shrink-0" />
            <span>
              SEO &amp; GEO: {analysis.overallScore}/100 ({analysis.level})
            </span>
          </span>
          <span className="text-[11px] font-mono-num text-slate-600 dark:text-slate-400">
            SEO {analysis.seoScore} · GEO {analysis.geoScore} · {analysis.charCount} kar ({analysis.wordCount} kata)
          </span>
        </div>

        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-700 dark:text-amber-400 hover:underline cursor-pointer"
        >
          <span>{expanded ? 'Tutup Detail SEO/GEO' : 'Detail & Saran Keyword'}</span>
          {expanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
        </button>
      </div>

      {/* Slim Progress Indicator */}
      <div className="w-full h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-300 ${barColor}`}
          style={{ width: `${analysis.overallScore}%` }}
        />
      </div>

      {/* Detected Keywords Quick Preview */}
      {analysis.matchedKeywords.length > 0 && !expanded && (
        <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
          <span className="text-slate-500 dark:text-slate-400 font-semibold">Terdeteksi:</span>
          {analysis.matchedKeywords.slice(0, 4).map((kw) => (
            <span
              key={kw}
              className="px-2 py-0.5 rounded-md bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200/80 dark:border-emerald-800 font-semibold"
            >
              ✓ {kw}
            </span>
          ))}
          {analysis.matchedKeywords.length > 4 && (
            <span className="text-slate-500 dark:text-slate-400">
              +{analysis.matchedKeywords.length - 4} lainnya
            </span>
          )}
        </div>
      )}

      {/* Expanded Diagnostic & 1-Click Keyword Suggestions */}
      {expanded && (
        <div className="pt-2 border-t border-slate-200 dark:border-slate-800 space-y-2.5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <div className="p-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1">
              <div className="flex items-center gap-1.5 font-bold text-slate-800 dark:text-slate-200 text-[11px]">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                <span>Keyword Strategis Terpasang ({analysis.matchedKeywords.length})</span>
              </div>
              {analysis.matchedKeywords.length > 0 ? (
                <div className="flex flex-wrap gap-1">
                  {analysis.matchedKeywords.map((kw) => (
                    <span
                      key={kw}
                      className="px-1.5 py-0.5 rounded bg-emerald-50 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300 text-[10px] font-semibold"
                    >
                      {kw}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Belum ada keyword PLTS strategis terdeteksi pada {fieldLabel || 'teks ini'}.
                </p>
              )}
            </div>

            <div className="p-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1">
              <div className="flex items-center gap-1.5 font-bold text-slate-800 dark:text-slate-200 text-[11px]">
                <Globe className="w-3.5 h-3.5 text-sky-500" />
                <span>Sinyal GEO &amp; Data AI Search</span>
              </div>
              <div className="flex flex-wrap gap-1">
                {analysis.geoSignals.map((geo) => (
                  <span
                    key={geo}
                    className="px-1.5 py-0.5 rounded bg-sky-50 dark:bg-sky-950/70 text-sky-700 dark:text-sky-300 text-[10px] font-semibold uppercase"
                  >
                    LOC: {geo}
                  </span>
                ))}
                {analysis.dataSignals.map((sig) => (
                  <span
                    key={sig}
                    className="px-1.5 py-0.5 rounded bg-amber-50 dark:bg-amber-950/70 text-amber-800 dark:text-amber-300 text-[10px] font-semibold"
                  >
                    DATA: {sig}
                  </span>
                ))}
                {analysis.geoSignals.length === 0 && analysis.dataSignals.length === 0 && (
                  <span className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-1">
                    <BarChart3 className="w-3 h-3" />
                    Tambahkan kota (Indonesia/Jakarta) atau angka (kWp, ROI, ISO 9001:2015).
                  </span>
                )}
              </div>
            </div>
          </div>

          {onInsertKeyword && analysis.suggestedKeywords.length > 0 && (
            <div className="space-y-1.5">
              <div className="text-[11px] font-bold text-slate-700 dark:text-slate-300">
                Sisipkan Cepat Saran Keyword SEO &amp; GEO:
              </div>
              <div className="flex flex-wrap gap-1.5">
                {analysis.suggestedKeywords.map((kw) => (
                  <button
                    key={kw}
                    type="button"
                    onClick={() => onInsertKeyword(kw)}
                    className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 hover:border-amber-500 dark:hover:border-amber-400 text-slate-700 dark:text-slate-200 text-[11px] font-semibold transition-colors cursor-pointer"
                  >
                    <Plus className="w-3 h-3 text-amber-600 dark:text-amber-400" />
                    <span>{kw}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
