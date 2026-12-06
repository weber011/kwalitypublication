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
 * Pure White + Dark Green (#15803D) & Dark Pink (#BE185D) visual cards for Digital Learning Solutions.
 */
export function DigitalSolutionVisual({ slug, compact = false }: DigitalVisualProps) {
  switch (slug) {
    case 'video-lectures':
      return (
        <div className="relative overflow-hidden rounded-2xl border-2 border-[#15803D] bg-white p-4 text-[#111827]">
          <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-2.5 text-[11px]">
            <span className="inline-flex items-center gap-1.5 font-extrabold text-[#15803D]">
              <Play className="h-3.5 w-3.5 fill-current text-[#BE185D]" />
              Concept Video Module
            </span>
            <span className="rounded-full bg-[#BE185D] px-2.5 py-0.5 text-[10px] font-extrabold text-white">
              HD Visual
            </span>
          </div>
          <div className="my-4 flex flex-col items-center justify-center rounded-xl border border-[#E5E7EB] bg-white py-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#15803D] text-white shadow-xs">
              <Play className="ml-0.5 h-5 w-5 fill-current" />
            </div>
            <p className="mt-2.5 text-xs font-extrabold text-[#111827]">
              Visual Concept Explanation
            </p>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-2 flex-1 overflow-hidden rounded-full bg-[#E5E7EB]">
              <div className="h-full w-2/3 rounded-full bg-[#BE185D]" />
            </div>
            <span className="text-[10px] font-bold text-[#15803D]">Self-Paced</span>
          </div>
        </div>
      );

    case 'e-books':
      return (
        <div className="relative overflow-hidden rounded-2xl border-2 border-[#BE185D] bg-white p-4">
          <div className="mx-auto max-w-[260px] rounded-2xl border-2 border-[#15803D] bg-white p-3 shadow-sm">
            <div className="mb-2 flex items-center justify-between border-b border-[#E5E7EB] pb-1.5">
              <span className="inline-flex items-center gap-1 text-[10px] font-extrabold text-[#15803D]">
                <Tablet className="h-3.5 w-3.5" />
                Digital Textbook
              </span>
              <span className="rounded-full bg-[#BE185D] px-2 py-0.5 text-[9px] font-bold text-white">
                Page View
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <div className="rounded-lg border border-[#E5E7EB] bg-white p-2">
                <div className="mb-1.5 h-2 w-3/4 rounded-full bg-[#15803D]" />
                <div className="space-y-1">
                  <div className="h-1.5 w-full rounded bg-[#CBD5E1]" />
                  <div className="h-1.5 w-5/6 rounded bg-[#CBD5E1]" />
                  <div className="h-1.5 w-4/5 rounded bg-[#CBD5E1]" />
                </div>
                <div className="mt-2 h-8 rounded-md border border-[#15803D]/40 bg-white" />
              </div>
              <div className="rounded-lg border border-[#E5E7EB] bg-white p-2">
                <div className="mb-1.5 h-8 rounded-md border border-[#BE185D]/40 bg-white" />
                <div className="space-y-1">
                  <div className="h-1.5 w-full rounded bg-[#BE185D]/60" />
                  <div className="h-1.5 w-3/4 rounded bg-[#BE185D]/60" />
                  <div className="h-1.5 w-5/6 rounded bg-[#BE185D]/60" />
                </div>
              </div>
            </div>
          </div>
        </div>
      );

    case 'test-paper-generator':
      return (
        <div className="relative overflow-hidden rounded-2xl border-2 border-[#15803D] bg-white p-4">
          <div className="rounded-xl border border-[#E5E7EB] bg-white p-3.5 shadow-2xs">
            <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-2">
              <div className="flex items-center gap-2">
                <FileCheck2 className="h-4 w-4 text-[#15803D]" />
                <span className="text-xs font-extrabold text-[#111827]">Assessment Builder</span>
              </div>
              <span className="rounded-full bg-[#15803D] px-2.5 py-0.5 text-[10px] font-extrabold text-white">
                Custom Paper
              </span>
            </div>
            <div className="mt-3 space-y-2 text-[11px] text-[#111827]">
              {['Select Chapter & Weightage', 'Choose MCQs & Short Q&A', 'Generate Printable Paper'].map(
                (label) => (
                  <div
                    key={label}
                    className="flex items-center justify-between rounded-lg border border-[#E5E7EB] bg-white px-2.5 py-1.5"
                  >
                    <span className="font-bold">{label}</span>
                    <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#BE185D] text-white">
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
        <div className="relative overflow-hidden rounded-2xl border-2 border-[#BE185D] bg-white p-4 text-[#111827] shadow-sm">
          <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-3">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#15803D] text-white">
                <Bot className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-extrabold text-[#111827]">AI Genie Academic Assistant</p>
                <p className="text-[10px] font-bold text-[#BE185D]">
                  Textbook-Aligned Companion Concept
                </p>
              </div>
            </div>
            <Sparkles className="h-4 w-4 text-[#15803D]" />
          </div>

          <div className="mt-3 space-y-2.5 text-xs">
            <div className="ml-auto max-w-[85%] rounded-2xl rounded-tr-none border-2 border-[#BE185D] bg-white px-3.5 py-2 font-bold text-[#111827]">
              Explain this chapter clearly &amp; create 5 revision MCQs + a lesson plan.
            </div>
            <div className="mr-auto max-w-[92%] rounded-2xl rounded-tl-none border-2 border-[#15803D] bg-white px-3.5 py-2.5 text-[#111827]">
              <p className="font-extrabold text-[#15803D]">AI Genie Ready:</p>
              <ul className="mt-1 space-y-1 text-[11px] font-semibold text-[#374151]">
                <li>• Simplified chapter explanation &amp; summary</li>
                <li>• Customised lesson plan &amp; classroom activities</li>
                <li>• Chapter-wise MCQs, Q&amp;A &amp; practice worksheets</li>
              </ul>
            </div>
          </div>

          {!compact && (
            <div className="mt-3 flex flex-wrap gap-1.5 border-t border-[#E5E7EB] pt-2.5">
              {['Doubt Resolution', 'Lesson Plans', 'MCQs', 'Revision Notes'].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-[#15803D] bg-white px-2.5 py-0.5 text-[10px] font-bold text-[#15803D]"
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
        <div className="relative overflow-hidden rounded-2xl border-2 border-[#BE185D] bg-white p-4">
          <div className="flex items-center justify-between pb-2.5">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#BE185D]">
              <Languages className="h-4 w-4" />
              Multilingual Comprehension
            </span>
            <span className="rounded-full bg-[#15803D] px-2.5 py-0.5 text-[10px] font-bold text-white">
              Inclusive Learning
            </span>
          </div>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <div className="rounded-xl border border-[#BE185D] bg-white p-2.5">
              <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#BE185D]">
                Textbook Concept
              </p>
              <p className="mt-1 text-xs font-bold text-[#111827]">
                Clear Academic Term &amp; Explanation
              </p>
            </div>
            <div className="rounded-xl border border-[#15803D] bg-white p-2.5 text-[#111827]">
              <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#15803D]">
                Familiar Language
              </p>
              <p className="mt-1 text-xs font-bold">आसान भाषा में स्पष्ट समझ</p>
            </div>
          </div>
        </div>
      );

    case 'worksheets':
      return (
        <div className="relative overflow-hidden rounded-2xl border-2 border-[#15803D] bg-white p-4">
          <div className="rounded-xl border border-[#E5E7EB] bg-white p-3 shadow-2xs">
            <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#15803D]">
                <ClipboardList className="h-4 w-4 text-[#15803D]" />
                Practice Worksheet
              </span>
              <span className="rounded-full bg-[#BE185D] px-2 py-0.5 text-[10px] font-extrabold text-white">
                Reinforcement
              </span>
            </div>
            <div className="mt-2.5 space-y-2">
              {[
                'bg-[#15803D] text-white',
                'bg-[#BE185D] text-white',
                'bg-[#15803D] text-white',
              ].map((badgeStyle, idx) => (
                <div key={idx} className="flex items-center gap-2.5">
                  <span
                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md text-[10px] font-extrabold ${badgeStyle}`}
                  >
                    {idx + 1}
                  </span>
                  <div className="h-2 flex-1 rounded-full bg-[#E5E7EB]" />
                  <div className="h-4 w-10 rounded-md border border-dashed border-[#15803D]" />
                </div>
              ))}
            </div>
          </div>
        </div>
      );

    case 'teachers-manuals':
      return (
        <div className="relative overflow-hidden rounded-2xl border-2 border-[#BE185D] bg-white p-4">
          <div className="flex items-start gap-3 rounded-xl border border-[#E5E7EB] bg-white p-3.5 shadow-2xs">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#BE185D] text-white">
              <BookOpenCheck className="h-5 w-5" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-extrabold text-[#111827]">Educator’s E-Guide</p>
              <p className="mt-0.5 text-[11px] font-medium text-[#374151]">
                Lesson Plans • Exercise Solutions • Teaching Strategies
              </p>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                <span className="rounded-full bg-[#15803D] px-2.5 py-0.5 text-[10px] font-extrabold text-white">
                  Answer Keys
                </span>
                <span className="rounded-full bg-[#BE185D] px-2.5 py-0.5 text-[10px] font-extrabold text-white">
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
        <div className="relative overflow-hidden rounded-2xl border-2 border-[#15803D] bg-white p-4">
          <div className="flex items-center justify-between pb-2.5">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#15803D]">
              <Sparkles className="h-4 w-4 text-[#BE185D]" />
              Animated Learning Storyboard
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {[
              { label: 'Visual Story', badge: 'bg-[#15803D] text-white' },
              { label: 'Concept Motion', badge: 'bg-[#BE185D] text-white' },
              { label: 'Active Recall', badge: 'bg-[#15803D] text-white' },
            ].map((frame, i) => (
              <div
                key={frame.label}
                className="flex flex-col items-center justify-center rounded-xl border border-[#E5E7EB] bg-white p-2.5 text-center shadow-2xs"
              >
                <span
                  className={`mb-1 flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-extrabold ${frame.badge}`}
                >
                  0{i + 1}
                </span>
                <span className="text-[10px] font-bold text-[#111827]">{frame.label}</span>
              </div>
            ))}
          </div>
        </div>
      );
  }
}
