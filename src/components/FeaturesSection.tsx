import { useState, useRef, useId, type KeyboardEvent } from 'react'
import { motion } from '@/components/Motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { features, type Feature } from '@/data/features'
import { fadeUpView } from '@/lib/motion'

function FeatureContent({ feature }: { feature: Feature }) {
  const Icon = feature.icon
  return (
    <>
      <div className={`mb-6 inline-flex rounded-xl border p-3 ${feature.bg} ${feature.border}`}>
        <Icon size={28} className={feature.color} aria-hidden />
      </div>
      <h3 className="text-2xl font-bold tracking-tight text-white sm:text-4xl">{feature.title}</h3>
      <p className="mt-4 max-w-xl text-base leading-relaxed text-gray-400">{feature.description}</p>
      <ul className="mt-8 grid gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 sm:grid-cols-2">
        {feature.items.map((item) => (
          <li
            key={item}
            className="flex items-center gap-3 bg-[#111828] px-4 py-4 text-sm text-gray-200"
          >
            <span
              className={`h-1.5 w-1.5 shrink-0 rounded-full bg-current ${feature.color}`}
              aria-hidden
            />
            {item}
          </li>
        ))}
      </ul>
    </>
  )
}

export default function FeaturesSection() {
  const uid = useId()
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const [index, setIndex] = useState(0)

  function handleTabKey(event: KeyboardEvent<HTMLButtonElement>, current: number) {
    let target: number
    switch (event.key) {
      case 'ArrowDown':
      case 'ArrowRight':
        target = (current + 1) % features.length
        break
      case 'ArrowUp':
      case 'ArrowLeft':
        target = (current - 1 + features.length) % features.length
        break
      case 'Home':
        target = 0
        break
      case 'End':
        target = features.length - 1
        break
      default:
        return
    }
    event.preventDefault()
    setIndex(target)
    tabs.current[target]?.focus()
  }

  const feature = features[index]

  return (
    <section id="features" className="pt-8 pb-16" aria-labelledby={`${uid}-heading`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div {...fadeUpView()} className="mb-8 text-center">
          <h2
            id={`${uid}-heading`}
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight max-w-3xl mx-auto sm:leading-10 lg:leading-none"
          >
            Explore your email workflow
          </h2>
          <p className="mt-5 text-lg text-gray-400 max-w-2xl mx-auto">
            Explore planned capabilities, from pre-send checks to delivery events. We confirm
            availability and scope during onboarding.
          </p>
        </motion.div>

        <motion.div
          {...fadeUpView(0.1)}
          className="overflow-hidden rounded-3xl border border-white/10 bg-[#0c1220] md:flex"
        >
          <div
            className="requires-js grid grid-cols-2 gap-1 border-b border-white/10 bg-white/[0.02] p-3 md:block md:w-68 md:shrink-0 md:border-b-0 md:border-r md:p-4"
            role="tablist"
            aria-label="Workflow topics"
          >
            {features.map((topic, i) => {
              const Icon = topic.icon
              const isSelected = i === index
              return (
                <button
                  key={topic.title}
                  ref={(node) => {
                    tabs.current[i] = node
                  }}
                  id={`${uid}-tab-${i}`}
                  role="tab"
                  tabIndex={isSelected ? 0 : -1}
                  aria-controls={`${uid}-panel`}
                  onKeyDown={(event) => handleTabKey(event, i)}
                  aria-selected={isSelected}
                  onClick={() => setIndex(i)}
                  className={`relative flex min-h-12 w-full items-center gap-2 rounded-lg py-2 pl-2 pr-1 text-left text-xs font-medium transition-colors focus-ring md:gap-3 md:pr-3 md:text-sm ${
                    isSelected
                      ? 'bg-white/10 text-white'
                      : 'text-gray-400 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {i < features.length - 1 && (
                    <span
                      className="absolute left-6 top-10 z-10 hidden h-4 w-px bg-white/15 md:block"
                      aria-hidden
                    />
                  )}
                  <span
                    className={`relative z-10 grid size-8 shrink-0 place-items-center rounded-lg border ${isSelected ? `${topic.bg} ${topic.border} ${topic.color}` : 'border-white/10 bg-[#111828]'}`}
                  >
                    <Icon size={16} aria-hidden />
                  </span>
                  {topic.title}
                </button>
              )
            })}
          </div>

          <div className="min-w-0 flex-1">
            <div
              id={`${uid}-panel`}
              role="tabpanel"
              aria-labelledby={`${uid}-tab-${index}`}
              tabIndex={0}
              className="relative min-h-80 rounded-xl p-5 focus-ring sm:p-8 lg:p-10"
            >
              <div
                className={`pointer-events-none absolute top-0 right-0 h-48 w-1/2 opacity-25 blur-3xl ${feature.bg}`}
                aria-hidden
              />
              <div className="relative">
                <FeatureContent feature={feature} />
              </div>
            </div>

            <div className="requires-js flex justify-end gap-2 border-t border-white/10 px-5 py-3 sm:px-8 lg:px-10">
              <button
                onClick={() => setIndex((i) => (i - 1 + features.length) % features.length)}
                aria-label="Previous feature"
                className="grid size-11 place-items-center rounded-lg border border-white/10 text-gray-300 transition-colors hover:bg-white/10 hover:text-white focus-ring"
              >
                <ChevronLeft size={18} aria-hidden />
              </button>
              <button
                onClick={() => setIndex((i) => (i + 1) % features.length)}
                aria-label="Next feature"
                className="grid size-11 place-items-center rounded-lg border border-white/10 text-gray-300 transition-colors hover:bg-white/10 hover:text-white focus-ring"
              >
                <ChevronRight size={18} aria-hidden />
              </button>
              <span className="sr-only" aria-live="polite">
                {feature.title}
              </span>
            </div>
          </div>
        </motion.div>
        <noscript>
          <div className="mt-6 space-y-6">
            {features.slice(1).map((item) => (
              <article
                key={item.title}
                className="card py-6 px-4 sm:py-10 sm:px-8"
                aria-label={item.title}
              >
                <FeatureContent feature={item} />
              </article>
            ))}
          </div>
        </noscript>
      </div>
    </section>
  )
}
