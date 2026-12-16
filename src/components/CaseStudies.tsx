import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CASE_STUDIES } from '../data';
import {
  Phone,
  MapPin,
  CheckCircle2,
  AlertCircle,
  Wrench,
  X,
  ZoomIn,
  ArrowLeft,
  ArrowRight,
  MessageSquare,
  ShieldCheck,
} from 'lucide-react';

interface CaseStudiesProps {
  onOpenInquiry: () => void;
}

export default function CaseStudies({ onOpenInquiry }: CaseStudiesProps) {
  const [active, setActive] = useState<{ caseIndex: number; stepIndex: number } | null>(null);

  const activeCase = active ? CASE_STUDIES[active.caseIndex] : null;
  const activeStep = activeCase ? activeCase.steps[active.stepIndex] : null;

  const movePhoto = (offset: number) => {
    if (!active || !activeCase) return;
    const total = activeCase.steps.length;
    setActive({ ...active, stepIndex: (active.stepIndex + offset + total) % total });
  };

  return (
    <section id="cases" className="py-24 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-brand-600 font-extrabold text-sm tracking-wider uppercase bg-brand-50 px-3 py-1.5 rounded-full">
            REAL WORK CASE
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mt-4 tracking-tight">
            관통사들이 직접 해결한 실제 시공사례
          </h2>
          <div className="w-16 h-1 bg-brand-600 mx-auto mt-4 rounded-full" />
          <p className="text-gray-600 mt-4 text-base font-medium">
            현장 사진과 배관 내시경 화면으로 작업 과정을 그대로 공개합니다. 원인 진단부터 통수 확인까지, 어떤 장비로 어떻게 해결했는지 확인해 보세요.
          </p>
        </div>

        {CASE_STUDIES.map((caseItem, caseIndex) => (
          <article
            key={caseItem.id}
            className="bg-white rounded-3xl border border-gray-100 shadow-xl shadow-gray-200/50 overflow-hidden"
          >
            {/* Case Head */}
            <div className="p-6 sm:p-8 md:p-10 border-b border-gray-100">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 bg-brand-600 text-white px-3 py-1.5 rounded-full text-[11px] font-extrabold tracking-tight shadow-sm">
                  <MapPin className="h-3.5 w-3.5 shrink-0" />
                  {caseItem.location}
                </span>
                {caseItem.tags.map((tag) => (
                  <span
                    key={tag}
                    className="bg-gray-50 text-gray-600 border border-gray-200/80 px-3 py-1.5 rounded-full text-[11px] font-bold"
                  >
                    #{tag}
                  </span>
                ))}
              </div>

              <h3 className="text-xl sm:text-2xl md:text-[28px] font-extrabold text-gray-900 mt-5 leading-snug tracking-tight">
                {caseItem.title}
              </h3>
              <p className="text-sm sm:text-base text-gray-600 mt-3 leading-relaxed font-medium">
                {caseItem.summary}
              </p>
            </div>

            {/* 4-Step Photo Gallery */}
            <div className="p-6 sm:p-8 md:p-10">
              <div className="flex items-center justify-between mb-5">
                <h4 className="text-xs font-extrabold text-gray-400 uppercase tracking-wider">
                  시공 과정 4단계
                </h4>
                <span className="text-[11px] font-bold text-gray-400">사진을 누르면 크게 볼 수 있습니다</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {caseItem.steps.map((step, idx) => (
                  <motion.div
                    key={step.step}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ duration: 0.45, delay: idx * 0.08 }}
                    className="group flex flex-col"
                  >
                    <button
                      type="button"
                      onClick={() => setActive({ caseIndex, stepIndex: idx })}
                      className="relative block w-full aspect-[4/5] rounded-2xl overflow-hidden bg-slate-100 border border-gray-100 cursor-pointer"
                      aria-label={`${step.title} 사진 크게 보기`}
                    >
                      <img
                        src={step.imageSrc}
                        alt={step.imageAlt}
                        loading="lazy"
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-transparent" />
                      <span className="absolute top-3 left-3 w-8 h-8 rounded-xl bg-white/95 text-brand-700 text-xs font-black flex items-center justify-center shadow-sm">
                        {step.step}
                      </span>
                      <span className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-black/40 backdrop-blur-sm text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <ZoomIn className="h-4 w-4" />
                      </span>
                      <span className="absolute bottom-3 left-3 text-white text-[13px] font-extrabold text-left leading-tight drop-shadow">
                        {step.title}
                      </span>
                    </button>
                    <p className="text-[12px] text-gray-600 mt-3 leading-relaxed font-semibold">
                      {step.description}
                    </p>
                  </motion.div>
                ))}
              </div>

              {/* Problem & Solution */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-10">
                <div className="bg-red-50/60 border border-red-100 rounded-2xl p-5 sm:p-6">
                  <h4 className="flex items-center gap-2 text-sm font-extrabold text-red-700">
                    <AlertCircle className="h-4 w-4 shrink-0" />
                    현장 증상
                  </h4>
                  <p className="text-[13px] text-gray-700 mt-3 leading-relaxed font-medium">
                    {caseItem.problem}
                  </p>
                </div>
                <div className="bg-emerald-50/60 border border-emerald-100 rounded-2xl p-5 sm:p-6">
                  <h4 className="flex items-center gap-2 text-sm font-extrabold text-emerald-700">
                    <Wrench className="h-4 w-4 shrink-0" />
                    관통사들 해결 방법
                  </h4>
                  <p className="text-[13px] text-gray-700 mt-3 leading-relaxed font-medium">
                    {caseItem.solution}
                  </p>
                </div>
              </div>

              {/* Highlights */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-5">
                {caseItem.highlights.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2.5 bg-gray-50 border border-gray-100 rounded-xl px-4 py-3"
                  >
                    <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                    <span className="text-[12px] font-bold text-gray-700">{item}</span>
                  </div>
                ))}
              </div>

              {/* Case Fact Sheet */}
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-5">
                {caseItem.details.map((detail) => (
                  <div
                    key={detail.label}
                    className="bg-white border border-gray-100 rounded-xl px-4 py-3"
                  >
                    <dt className="text-[11px] font-extrabold text-gray-400 tracking-tight">
                      {detail.label}
                    </dt>
                    <dd className="text-[12px] font-bold text-gray-700 mt-1 leading-relaxed">
                      {detail.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* CTA Band */}
            <div className="bg-brand-50/70 border-t border-brand-100 p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-5">
              <div className="flex items-start gap-3">
                <div className="p-2.5 bg-brand-600 text-white rounded-xl shadow-sm shrink-0">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-extrabold text-gray-900">같은 증상으로 고민 중이신가요?</p>
                  <p className="text-[12px] text-gray-600 font-semibold mt-1 leading-relaxed">
                    배관 막힘은 원인을 먼저 확인해야 불필요한 굴착·재시공 비용을 줄일 수 있습니다. 24시간 상담 가능합니다.
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 w-full md:w-auto shrink-0">
                <a
                  href="tel:010-6333-9873"
                  className="flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-3 rounded-xl font-bold text-sm shadow-sm transition-all"
                >
                  <Phone className="h-4 w-4 fill-current shrink-0" />
                  <span>010-6333-9873</span>
                </a>
                <button
                  type="button"
                  onClick={onOpenInquiry}
                  className="flex items-center justify-center gap-2 bg-brand-600 hover:bg-brand-700 text-white px-5 py-3 rounded-xl font-bold text-sm shadow-md transition-all cursor-pointer"
                >
                  <MessageSquare className="h-4 w-4 shrink-0" />
                  <span>무료 견적 문의</span>
                </button>
              </div>
            </div>
          </article>
        ))}

        <p className="text-center text-[11px] text-gray-400 font-semibold mt-6 leading-relaxed">
          ※ 실제 시공 현장 사진이며, 배관 상태와 현장 여건에 따라 작업 방법과 비용은 달라질 수 있습니다.
        </p>
      </div>

      {/* Photo Lightbox */}
      <AnimatePresence>
        {active && activeCase && activeStep && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <div
              onClick={() => setActive(null)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="relative z-10 w-full max-w-2xl bg-white rounded-3xl overflow-hidden shadow-2xl"
            >
              <div className="relative bg-black">
                <img
                  src={activeStep.imageSrc}
                  alt={activeStep.imageAlt}
                  className="w-full max-h-[65vh] object-contain"
                />
                <button
                  type="button"
                  onClick={() => setActive(null)}
                  className="absolute top-3 right-3 bg-black/50 hover:bg-black/70 text-white rounded-full p-2 transition-colors cursor-pointer"
                  aria-label="사진 닫기"
                >
                  <X className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => movePhoto(-1)}
                  className="absolute left-3 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white rounded-full p-2 transition-colors cursor-pointer"
                  aria-label="이전 사진"
                >
                  <ArrowLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => movePhoto(1)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white rounded-full p-2 transition-colors cursor-pointer"
                  aria-label="다음 사진"
                >
                  <ArrowRight className="h-5 w-5" />
                </button>
              </div>
              <div className="p-5">
                <span className="text-[11px] font-extrabold text-brand-600 tracking-wider">
                  STEP {activeStep.step}
                </span>
                <h4 className="text-base font-extrabold text-gray-900 mt-1">
                  {activeStep.title}
                </h4>
                <p className="text-[12px] text-gray-600 mt-2 leading-relaxed font-medium">
                  {activeStep.description}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
