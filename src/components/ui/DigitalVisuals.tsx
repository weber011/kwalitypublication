import {
  Play,
  Tablet,
  FileCheck2,
  Sparkles,
  Languages,
  ClipboardList,
  BookOpenCheck,
  Bot,
  Check,
} from 'lucide-react';

interface DigitalVisualProps {
  slug: string;
  compact?: boolean;
}

/**
 * Storybook White + Violet educational illustrations for all 8 Digital Learning Solutions.
 */
export function DigitalSolutionVisual({ slug, compact = false }: DigitalVisualProps) {
  switch (slug) {
    case 'video-lectures':
      return (
        <div className="relative overflow-hidden rounded-2xl border-2 border-[#FBCFE8] bg-gradient-to-br from-[#FDF2F8] via-white to-[#F5F0FF] p-4 text-[#BE185D]">
          <div className="flex items-center justify-between border-b border-[#FBCFE8] pb-2.5 text-[11px]">
            <span className="inline-flex items-center gap-1.5 font-extrabold text-[#BE185D]">
              <Play className="h-3.5 w-3.5 fill-current text-[#EC4899]" />
              Concept Video Module
            </span>
            <span className="rounded-full bg-white px-2.5 py-0.5 text-[10px] font-extrabold text-[#BE185D]">
              HD Visual
            </span>
          </div>
          <div className="my-4 flex flex-col items-center justify-center rounded-xl border border-[#DDD6FE] bg-white py-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#FCE7F3] text-[#BE185D] shadow-xs">
              <Play className="ml-0.5 h-5 w-5 fill-current" />
            </div>
            <p className="mt-2.5 text-xs font-extrabold text-[#1E1B4B]">
              Visual Concept Explanation
            </p>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-2 flex-1 overflow-hidden rounded-full bg-white">
              <div className="h-full w-2/3 rounded-full bg-[#7C3AED]" />
            </div>
            <span className="text-[10px] font-bold text-[#6D28D9]">Self-Paced</span>
          </div>
        </div>
      );

    case 'e-books':
      return (
        <div className="relative overflow-hidden rounded-2xl border-2 border-[#DDD6FE] bg-[#F5F0FF] p-4">
          <div className="mx-auto max-w-[260px] rounded-2xl border-[3px] border-[#8B5CF6] bg-white p-3 shadow-sm">
            <div className="mb-2 flex items-center justify-between border-b border-[#EFE7FF] pb-1.5">
              <span className="inline-flex items-center gap-1 text-[10px] font-extrabold text-[#5B21B6]">
                <Tablet className="h-3.5 w-3.5" />
                Digital Textbook
              </span>
              <span className="rounded-full bg-[#F5F0FF] px-2 py-0.5 text-[9px] font-bold text-[#5B21B6]">
                Page View
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <div className="rounded-lg bg-[#FAF7FF] p-2">
                <div className="mb-1.5 h-2 w-3/4 rounded-full bg-[#7C3AED]" />
                <div className="space-y-1">
                  <div className="h-1.5 w-full rounded bg-[#C4B5FD]" />
                  <div className="h-1.5 w-5/6 rounded bg-[#C4B5FD]" />
                  <div className="h-1.5 w-4/5 rounded bg-[#C4B5FD]" />
                </div>
                <div className="mt-2 h-8 rounded-md border border-[#DDD6FE] bg-white" />
              </div>
              <div className="rounded-lg bg-[#FDF2F8] p-2">
                <div className="mb-1.5 h-8 rounded-md border border-[#FBCFE8] bg-white" />
                <div className="space-y-1">
                  <div className="h-1.5 w-full rounded bg-[#F9A8D4]" />
                  <div className="h-1.5 w-3/4 rounded bg-[#F9A8D4]" />
                  <div className="h-1.5 w-5/6 rounded bg-[#F9A8D4]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      );

    case 'test-paper-generator':
      return (
        <div className="relative overflow-hidden rounded-2xl border-2 border-[#C4B5FD] bg-[#F5F0FF] p-4">
          <div className="rounded-xl border border-[#DDD6FE] bg-white p-3.5 shadow-2xs">
            <div className="flex items-center justify-between border-b border-[#EFE7FF] pb-2">
              <div className="flex items-center gap-2">
                <FileCheck2 className="h-4 w-4 text-[#6D28D9]" />
                <span className="text-xs font-extrabold text-[#4C1D95]">Assessment Builder</span>
              </div>
              <span className="rounded-full bg-[#EFE7FF] px-2.5 py-0.5 text-[10px] font-extrabold text-[#5B21B6]">
                Custom Paper
              </span>
            </div>
            <div className="mt-3 space-y-2 text-[11px] text-[#1E1B4B]">
              {['Select Chapter & Weightage', 'Choose MCQs & Short Q&A', 'Generate Printable Paper'].map(
                (label) => (
                  <div
                    key={label}
                    className="flex items-center justify-between rounded-lg bg-[#FAF7FF] px-2.5 py-1.5"
                  >
                    <span className="font-bold">{label}</span>
                    <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#EFE7FF] text-[#6D28D9]">
                      <Check className="h-2.5 w-2.5" />
                    </span>
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      );

    case 'ai-genie':
      return (
        <div className="relative overflow-hidden rounded-2xl border-2 border-[#C4B5FD] bg-white p-4 text-[#1E1B4B] shadow-sm">
          <div className="flex items-center justify-between border-b border-[#F5F0FF] pb-3">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#F5F0FF] to-[#EFE7FF] text-[#6D28D9]">
                <Bot className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-extrabold text-[#4C1D95]">AI Genie Academic Assistant</p>
                <p className="text-[10px] font-bold text-[#7C3AED]">
                  Textbook-Aligned Companion Concept
                </p>
              </div>
            </div>
            <Sparkles className="h-4 w-4 text-[#8B5CF6]" />
          </div>

          <div className="mt-3 space-y-2.5 text-xs">
            <div className="ml-auto max-w-[85%] rounded-2xl rounded-tr-none border border-[#DDD6FE] bg-[#FAF7FF] px-3.5 py-2 font-bold text-[#4C1D95]">
              Explain this chapter clearly &amp; create 5 revision MCQs + a lesson plan.
            </div>
            <div className="mr-auto max-w-[92%] rounded-2xl rounded-tl-none border border-[#C4B5FD] bg-[#F5F0FF] px-3.5 py-2.5 text-[#4C1D95]">
              <p className="font-extrabold text-[#6D28D9]">AI Genie Ready:</p>
              <ul className="mt-1 space-y-1 text-[11px] font-semibold text-[#1E1B4B]">
                <li>• Simplified chapter explanation &amp; summary</li>
                <li>• Customised lesson plan &amp; classroom activities</li>
                <li>• Chapter-wise MCQs, Q&amp;A &amp; practice worksheets</li>
              </ul>
            </div>
          </div>

          {!compact && (
            <div className="mt-3 flex flex-wrap gap-1.5 border-t border-[#F5F0FF] pt-2.5">
              {['Doubt Resolution', 'Lesson Plans', 'MCQs', 'Revision Notes'].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-[#DDD6FE] bg-[#FAF7FF] px-2.5 py-0.5 text-[10px] font-bold text-[#5B21B6]"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      );

    case 'language-translator':
      return (
        <div className="relative overflow-hidden rounded-2xl border-2 border-[#FBCFE8] bg-[#FDF2F8] p-4">
          <div className="flex items-center justify-between pb-2.5">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#BE185D]">
              <Languages className="h-4 w-4" />
              Multilingual Comprehension
            </span>
            <span className="rounded-full bg-white px-2.5 py-0.5 text-[10px] font-bold text-[#BE185D]">
              Inclusive Learning
            </span>
          </div>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <div className="rounded-xl border border-[#FBCFE8] bg-white p-2.5">
              <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#5B527A]">
                Textbook Concept
              </p>
              <p className="mt-1 text-xs font-bold text-[#1E1B4B]">
                Clear Academic Term &amp; Explanation
              </p>
            </div>
            <div className="rounded-xl border border-[#DDD6FE] bg-[#F5F0FF] p-2.5 text-[#5B21B6]">
              <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#6D28D9]">
                Familiar Language
              </p>
              <p className="mt-1 text-xs font-bold">आसान भाषा में स्पष्ट समझ</p>
            </div>
          </div>
        </div>
      );

    case 'worksheets':
      return (
        <div className="relative overflow-hidden rounded-2xl border-2 border-[#DDD6FE] bg-[#F5F0FF] p-4">
          <div className="rounded-xl border border-[#DDD6FE] bg-white p-3 shadow-2xs">
            <div className="flex items-center justify-between border-b border-[#EFE7FF] pb-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#5B21B6]">
                <ClipboardList className="h-4 w-4 text-[#6D28D9]" />
                Practice Worksheet
              </span>
              <span className="rounded-full bg-[#EFE7FF] px-2 py-0.5 text-[10px] font-extrabold text-[#5B21B6]">
                Reinforcement
              </span>
            </div>
            <div className="mt-2.5 space-y-2">
              {[
                'bg-[#FCE7F3] text-[#BE185D]',
                'bg-[#EFE7FF] text-[#5B21B6]',
                'bg-[#F5F0FF] text-[#6D28D9]',
              ].map((badgeStyle, idx) => (
                <div key={idx} className="flex items-center gap-2.5">
                  <span
                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md text-[10px] font-extrabold ${badgeStyle}`}
                  >
                    {idx + 1}
                  </span>
                  <div className="h-2 flex-1 rounded-full bg-[#F5F0FF]" />
                  <div className="h-4 w-10 rounded-md border border-dashed border-[#C4B5FD]" />
                </div>
              ))}
            </div>
          </div>
        </div>
      );

    case 'teachers-manuals':
      return (
        <div className="relative overflow-hidden rounded-2xl border-2 border-[#C4B5FD] bg-[#FAF7FF] p-4">
          <div className="flex items-start gap-3 rounded-xl border border-[#DDD6FE] bg-white p-3.5 shadow-2xs">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EFE7FF] text-[#6D28D9]">
              <BookOpenCheck className="h-5 w-5" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-extrabold text-[#4C1D95]">Educator’s E-Guide</p>
              <p className="mt-0.5 text-[11px] font-medium text-[#5B527A]">
                Lesson Plans • Exercise Solutions • Teaching Strategies
              </p>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                <span className="rounded-full bg-[#F5F0FF] px-2.5 py-0.5 text-[10px] font-extrabold text-[#5B21B6]">
                  Answer Keys
                </span>
                <span className="rounded-full bg-[#FDF2F8] px-2.5 py-0.5 text-[10px] font-extrabold text-[#BE185D]">
                  Activity Guide
                </span>
              </div>
            </div>
          </div>
        </div>
      );

    case 'animation':
    default:
      return (
        <div className="relative overflow-hidden rounded-2xl border-2 border-[#C4B5FD] bg-gradient-to-br from-[#FDF2F8] via-white to-[#F5F0FF] p-4">
          <div className="flex items-center justify-between pb-2.5">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#5B21B6]">
              <Sparkles className="h-4 w-4 text-[#EC4899]" />
              Animated Learning Storyboard
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {[
              { label: 'Visual Story', badge: 'bg-[#FCE7F3] text-[#BE185D]' },
              { label: 'Concept Motion', badge: 'bg-[#EFE7FF] text-[#5B21B6]' },
              { label: 'Active Recall', badge: 'bg-[#F5F0FF] text-[#6D28D9]' },
            ].map((frame, i) => (
              <div
                key={frame.label}
                className="flex flex-col items-center justify-center rounded-xl border border-[#DDD6FE] bg-white p-2.5 text-center shadow-2xs"
              >
                <span
                  className={`mb-1 flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-extrabold ${frame.badge}`}
                >
                  0{i + 1}
                </span>
                <span className="text-[10px] font-bold text-[#1E1B4B]">{frame.label}</span>
              </div>
            ))}
          </div>
        </div>
      );
  }
}
