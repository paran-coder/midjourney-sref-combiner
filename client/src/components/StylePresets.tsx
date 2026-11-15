import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  PRESET_CATALOG_META,
  STYLE_PRESET_COUNT,
  styleCategories,
  type StylePreset,
} from "@/lib/presets";
import { Check, Copy, ExternalLink, ShieldCheck, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { createSrefCommand } from "@/lib/srefGenerator";

interface StylePresetsProps {
  onSelectPreset?: (preset: StylePreset) => void;
}

/** Displays curated preset categories whose SREF codes are build-validated against the DB. */
export function StylePresets({ onSelectPreset }: StylePresetsProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>(styleCategories[0].id);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const currentCategory = styleCategories.find((cat) => cat.id === selectedCategory);

  const handleCopyPreset = async (preset: StylePreset) => {
    try {
      const command = createSrefCommand(
        preset.codes.map((code, idx) => ({
          code,
          weight: preset.weights?.[idx],
        }))
      );
      await navigator.clipboard.writeText(command);
      onSelectPreset?.(preset);
      setCopiedId(preset.id);
      toast.success("프리셋 명령어가 복사되었습니다!");
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      toast.error("복사에 실패했습니다.");
    }
  };

  return (
    <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
      <CardHeader className="space-y-3">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <CardTitle className="text-lg flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-primary" />
              스타일 프리셋
            </CardTitle>
            <CardDescription className="mt-1">
              12개 실사용 카테고리의 {STYLE_PRESET_COUNT}개 큐레이션 프리셋
            </CardDescription>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-xs text-emerald-600 dark:text-emerald-400">
            <ShieldCheck className="h-3.5 w-3.5" />
            DB 검증
          </span>
        </div>
        <p className="text-xs leading-relaxed text-muted-foreground">
          모든 프리셋 코드는 빌드 시 SREF DB 존재 여부를 검사합니다. {PRESET_CATALOG_META.note}
        </p>
      </CardHeader>

      <CardContent className="space-y-5">
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
          {styleCategories.map((category) => {
            const selected = selectedCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => setSelectedCategory(category.id)}
                className={`relative rounded-lg border p-3 text-left transition-colors ${
                  selected
                    ? "border-primary/60 bg-primary/15 text-primary"
                    : "border-border/40 bg-muted/15 text-foreground hover:border-primary/40 hover:bg-muted/30"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xl" aria-hidden="true">{category.icon}</span>
                  <span className="rounded-full bg-background/60 px-1.5 py-0.5 text-[10px] text-muted-foreground">
                    {category.presets.length}개
                  </span>
                </div>
                <div className="mt-2 text-xs font-semibold leading-tight">{category.name}</div>
              </button>
            );
          })}
        </div>

        {currentCategory && (
          <div className="space-y-3">
            <div className="flex flex-wrap items-end justify-between gap-2 border-b border-border/40 pb-3">
              <div>
                <h3 className="text-sm font-semibold text-foreground">{currentCategory.name}</h3>
                <p className="mt-1 text-xs text-muted-foreground">{currentCategory.description}</p>
              </div>
              <span className="text-xs text-muted-foreground">{currentCategory.presets.length} presets</span>
            </div>

            <div className="grid gap-3 md:grid-cols-2">
              {currentCategory.presets.map((preset) => (
                <article
                  key={preset.id}
                  className="group flex min-h-[180px] flex-col justify-between rounded-lg border border-border/35 bg-muted/15 p-3 transition-colors hover:border-primary/45 hover:bg-muted/25"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h4 className="text-sm font-semibold text-foreground">{preset.name}</h4>
                        <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{preset.description}</p>
                      </div>
                      <Button
                        type="button"
                        onClick={() => handleCopyPreset(preset)}
                        size="sm"
                        variant="outline"
                        className="h-8 w-8 shrink-0 p-0"
                        aria-label={`${preset.name} 명령어 복사`}
                      >
                        {copiedId === preset.id ? (
                          <Check className="h-4 w-4 text-emerald-500" />
                        ) : (
                          <Copy className="h-4 w-4" />
                        )}
                      </Button>
                    </div>

                    <div className="mt-3 flex flex-wrap gap-1">
                      {preset.codes.map((code, idx) => (
                        <span
                          key={`${preset.id}-${code}`}
                          className="rounded bg-primary/10 px-2 py-1 font-mono text-[11px] text-primary"
                        >
                          {code}
                          {preset.weights && preset.weights[idx] !== 1 && (
                            <span className="ml-1 text-muted-foreground">({preset.weights[idx]})</span>
                          )}
                        </span>
                      ))}
                    </div>

                    <div className="mt-2 flex flex-wrap gap-1">
                      {preset.tags?.map((tag) => (
                        <span
                          key={`${preset.id}-${tag}`}
                          className="rounded-full border border-border/40 px-1.5 py-0.5 text-[10px] text-muted-foreground"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-3 flex items-center justify-between gap-2 border-t border-border/30 pt-2 text-[10px] text-muted-foreground">
                    <span>
                      {preset.sourceLabel}
                      {preset.testedVersion ? ` · ${preset.testedVersion}` : ""}
                    </span>
                    <a
                      href={preset.sourceUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 hover:text-primary"
                      onClick={(event) => event.stopPropagation()}
                    >
                      근거
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
