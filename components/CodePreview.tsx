import { codeBlockMap } from "@/data/codeBlocks";
import type { CodeBlockId } from "@/types/game";
import { useI18n } from "@/i18n/I18nProvider";

type CodePreviewProps = {
  selectedBlocks: CodeBlockId[];
};

export default function CodePreview({ selectedBlocks }: CodePreviewProps) {
  const { t } = useI18n();

  return (
    <section className="mt-4 rounded-md border border-cyan-300/20 bg-black/35 p-4">
      <h3 className="text-xs font-black uppercase tracking-[0.18em] text-cyan-200">{t("codePreview")}</h3>
      <pre className="mt-3 min-h-24 whitespace-pre-wrap font-mono text-sm leading-7 text-cyan-100">
        {selectedBlocks.length === 0
          ? t("emptyPreview")
          : selectedBlocks.map((blockId, index) => `${index + 1}. ${codeBlockMap[blockId].label}`).join("\n")}
      </pre>
    </section>
  );
}
