'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Compass, Coffee, Target, Sparkles, Minus, Plus, Check, ChevronLeft, ChevronRight, MessageCircle, Phone } from 'lucide-react'

interface QuizProps {
  initialSegment?: string
  onSegmentChange?: (segment: string) => void
}

interface QuizAnswers {
  format: string | null
  months: string[]
  datesFlexible: boolean
  duration: string | null
  adults: number
  children: number
  childrenAges: number[]
  groupFlexible: boolean
  budget: number
  name: string
  contact: string
  messenger: string | null
}

const MONTHS = [
  { id: '01', name: 'Янв' },
  { id: '02', name: 'Фев' },
  { id: '03', name: 'Мар' },
  { id: '04', name: 'Апр' },
  { id: '05', name: 'Май' },
  { id: '06', name: 'Июн' },
  { id: '07', name: 'Июл' },
  { id: '08', name: 'Авг' },
  { id: '09', name: 'Сен' },
  { id: '10', name: 'Окт' },
  { id: '11', name: 'Ноя' },
  { id: '12', name: 'Дек' },
]

const FORMAT_OPTIONS = [
  { id: 'active', icon: Compass, title: 'Активно', desc: 'Треккинги, экспедиции, приключения' },
  { id: 'relaxed', icon: Coffee, title: 'Спокойно', desc: 'Созерцание, комфорт, неспешность' },
  { id: 'balanced', icon: Target, title: 'Баланс', desc: 'Всего понемногу' },
  { id: 'surprise', icon: Sparkles, title: 'Удивите меня', desc: 'Доверяю вашему выбору' },
]

const DURATION_OPTIONS = [
  { id: 'short', label: '5-7 дней' },
  { id: 'medium', label: '8-10 дней' },
  { id: 'long', label: '11-14 дней' },
  { id: 'extended', label: '14+ дней' },
]

const overlayVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 }
}

const modalVariants = {
  hidden: { opacity: 0, scale: 0.95, y: 20 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.3, ease: [0.4, 0, 0.2, 1] }
  },
  exit: {
    opacity: 0,
    scale: 0.95,
    y: 20,
    transition: { duration: 0.2 }
  }
}

const stepVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 50 : -50,
    opacity: 0
  }),
  center: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.3, ease: [0.4, 0, 0.2, 1] }
  },
  exit: (direction: number) => ({
    x: direction > 0 ? -50 : 50,
    opacity: 0,
    transition: { duration: 0.2 }
  })
}

export default function Quiz({ initialSegment, onSegmentChange }: QuizProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [step, setStep] = useState(0)
  const [direction, setDirection] = useState(1)
  const [isSubmitting, setIsSubmitting] = useState(false)
  
  const [answers, setAnswers] = useState<QuizAnswers>({
    format: null,
    months: [],
    datesFlexible: false,
    duration: null,
    adults: 2,
    children: 0,
    childrenAges: [],
    groupFlexible: false,
    budget: 150000,
    name: '',
    contact: '',
    messenger: null
  })

  // Lock body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  const openQuiz = () => {
    setIsOpen(true)
    setStep(0)
  }

  const closeQuiz = () => {
    setIsOpen(false)
    setStep(0)
    setAnswers({
      format: null,
      months: [],
      datesFlexible: false,
      duration: null,
      adults: 2,
      children: 0,
      childrenAges: [],
      groupFlexible: false,
      budget: 150000,
      name: '',
      contact: '',
      messenger: null
    })
  }

  const goNext = () => {
    setDirection(1)
    setStep(prev => prev + 1)
  }

  const goBack = () => {
    setDirection(-1)
    setStep(prev => prev - 1)
  }

  const selectFormat = (formatId: string) => {
    setAnswers(prev => ({ ...prev, format: formatId }))
    setTimeout(() => goNext(), 300)
  }

  const handleSubmit = async () => {
    if (!answers.name.trim() || !answers.contact.trim()) return
    
    setIsSubmitting(true)
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      goNext()
    } catch (error) {
      console.error('Error submitting quiz:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  const scrollToTours = () => {
    closeQuiz()
    const toursSection = document.getElementById('tours')
    if (toursSection) {
      toursSection.scrollIntoView({ behavior: 'smooth' })
    }
  }

  // Progress dots (5 steps: format, dates, group, budget, contacts)
  const totalSteps = 5
  const currentProgress = Math.min(step, totalSteps)

  const renderProgressDots = () => (
    <div className="flex justify-center gap-2 mt-8">
      {Array.from({ length: totalSteps }).map((_, i) => (
        <div
          key={i}
          className={`w-2 h-2 rounded-full transition-all duration-300 ${
            i < currentProgress
              ? 'bg-[#B89968]/50'
              : i === currentProgress
              ? 'bg-[#B89968]'
              : 'bg-[#E5E7EB]'
          }`}
        />
      ))}
    </div>
  )

  return (
    <>
      {/* CTA Section */}
      <section id="quiz" className="pt-12 md:pt-16 lg:pt-20 pb-16 md:pb-20 lg:pb-24 bg-[#f8f9fa]">
        <div className="container max-w-[1280px] mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="type-h2 text-[var(--c-navy)] mb-4">
              Подберём маршрут под ваши даты
            </h2>
            <p className="text-[var(--c-text-2)] text-base md:text-lg mb-8">
              Ответьте на несколько вопросов, и мы подготовим персональную подборку туров
            </p>
            <button
              onClick={openQuiz}
              className="px-8 py-4 text-white rounded-sm text-base font-medium transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:opacity-90"
              style={{ backgroundColor: 'var(--c-primary)' }}
            >
              Получить программу под ваши даты
            </button>
          </div>
        </div>
      </section>

      {/* Quiz Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center"
            initial="hidden"
            animate="visible"
            exit="hidden"
          >
            {/* Overlay */}
            <motion.div
              variants={overlayVariants}
              className="absolute inset-0 bg-[#21272D]/85 backdrop-blur-[4px]"
              onClick={closeQuiz}
            />

            {/* Modal Content */}
            <motion.div
              variants={modalVariants}
              className="relative w-full max-w-[600px] max-h-[90vh] m-5 p-8 md:p-12 bg-white rounded-sm shadow-[0_25px_50px_-12px_rgba(0,0,0,0.25)] overflow-y-auto
                         max-md:max-w-full max-md:max-h-full max-md:h-full max-md:m-0 max-md:p-6 max-md:rounded-none"
            >
              {/* Close Button */}
              <button
                onClick={closeQuiz}
                className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center text-[var(--c-text-2)] hover:text-[var(--c-navy)] transition-colors"
              >
                <X className="w-6 h-6" />
              </button>

              {/* Step Content */}
              <AnimatePresence mode="wait" custom={direction}>
                {/* Step 0: Welcome */}
                {step === 0 && (
                  <motion.div
                    key="welcome"
                    variants={stepVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    custom={direction}
                    className="relative text-center py-8 -mx-8 md:-mx-12 -mt-8 md:-mt-12 px-8 md:px-12 pt-16 pb-12"
                  >
                    {/* Background Image */}
                    <div 
                      className="absolute inset-0 bg-cover bg-center opacity-10"
                      style={{ backgroundImage: 'url(/hero-fullscreen/epic-hero.webp)' }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-white/80 via-white/90 to-white" />
                    
                    <div className="relative z-10">
                      <h3 className="type-h3 text-[var(--c-navy)] mb-4">
                        Давайте создадим ваше идеальное путешествие
                      </h3>
                      <p className="text-[var(--c-text-2)] text-base md:text-lg mb-8">
                        Ответьте на несколько вопросов, и мы подберём маршрут именно для вас
                      </p>
                      <button
                        onClick={goNext}
                        className="px-8 py-4 bg-white text-primary border border-primary rounded-sm text-base font-medium hover:bg-[#FDFBF9] transition-all duration-300"
                      >
                        Начать подбор
                      </button>
                      <div className="flex justify-center gap-2 mt-8">
                        {Array.from({ length: totalSteps }).map((_, i) => (
                          <div key={i} className="w-2 h-2 rounded-full bg-[#E5E7EB]" />
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Step 1: Format */}
                {step === 1 && (
                  <motion.div
                    key="format"
                    variants={stepVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    custom={direction}
                  >
                    <h3 className="type-h3 text-[var(--c-navy)] mb-6 text-center">
                      Как вы предпочитаете путешествовать?
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {FORMAT_OPTIONS.map((option) => {
                        const Icon = option.icon
                        const isSelected = answers.format === option.id
                        return (
                          <button
                            key={option.id}
                            onClick={() => selectFormat(option.id)}
                            className={`flex flex-col items-center p-6 border rounded-sm cursor-pointer transition-all duration-300
                              ${isSelected
                                ? 'border-2 border-[#B89968] bg-[#B89968]/5'
                                : 'border-[#E5E7EB] hover:border-primary hover:shadow-[0_4px_12px_rgba(0,0,0,0.08)]'
                              }`}
                          >
                            <Icon className={`w-8 h-8 mb-3 ${isSelected ? 'text-[#B89968]' : 'text-[var(--c-navy)]'}`} />
                            <span className="font-semibold text-[var(--c-navy)] mb-1">{option.title}</span>
                            <span className="text-sm text-[var(--c-text-2)] text-center">{option.desc}</span>
                          </button>
                        )
                      })}
                    </div>
                    {renderProgressDots()}
                  </motion.div>
                )}

                {/* Step 2: Dates */}
                {step === 2 && (
                  <motion.div
                    key="dates"
                    variants={stepVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    custom={direction}
                  >
                    <h3 className="type-h3 text-[var(--c-navy)] mb-6 text-center">
                      Когда планируете поездку?
                    </h3>

                    {/* Compact Year + Months Horizontal Scroll */}
                    <div className="space-y-3 mb-6">
                      {[2026, 2027].map(year => (
                        <div key={year} className="flex items-center gap-3">
                          <span className="text-sm font-medium text-[var(--c-navy)] w-10 shrink-0">{year}</span>
                          <div className="flex gap-1.5 overflow-x-auto scrollbar-hide pb-1 -mb-1">
                            {MONTHS.map(month => {
                              const fullId = `${month.id}-${year}`
                              const isSelected = answers.months.includes(fullId)
                              return (
                                <button
                                  key={fullId}
                                  onClick={() => {
                                    setAnswers(prev => ({
                                      ...prev,
                                      months: isSelected
                                        ? prev.months.filter(m => m !== fullId)
                                        : [...prev.months, fullId]
                                    }))
                                  }}
                                  className={`px-3 py-1.5 rounded-sm text-xs font-medium transition-all whitespace-nowrap shrink-0
                                    ${isSelected
                                      ? 'bg-primary text-white'
                                      : 'bg-[#F3F4F6] text-[var(--c-text-2)] hover:bg-[#E5E7EB]'
                                    }`}
                                >
                                  {month.name}
                                </button>
                              )
                            })}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Flexible Dates Checkbox */}
                    <label className="flex items-center gap-3 mb-6 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={answers.datesFlexible}
                        onChange={(e) => setAnswers(prev => ({ ...prev, datesFlexible: e.target.checked }))}
                        className="w-5 h-5 rounded border-[#E5E7EB] text-primary focus:ring-primary"
                      />
                      <span className="text-[var(--c-text-2)]">Точные даты пока не определены</span>
                    </label>

                    {/* Duration Chips */}
                    <p className="text-sm text-[var(--c-text-2)] mb-3">Продолжительность:</p>
                    <div className="flex flex-wrap gap-2 mb-8">
                      {DURATION_OPTIONS.map(option => (
                        <button
                          key={option.id}
                          onClick={() => setAnswers(prev => ({ ...prev, duration: option.id }))}
                          className={`px-4 py-2 rounded-sm text-sm transition-all
                            ${answers.duration === option.id
                              ? 'bg-[#B89968]/15 border border-[#B89968] text-[#8F7A52]'
                              : 'border border-[#E5E7EB] text-[var(--c-navy)] hover:border-primary'
                            }`}
                        >
                          {option.label}
                        </button>
                      ))}
                    </div>

                    {/* Navigation */}
                    <div className="flex gap-4">
                      <button
                        onClick={goBack}
                        className="flex-1 py-3 border border-[#E5E7EB] text-[var(--c-text-2)] rounded-sm font-medium hover:border-[#6B7280] hover:text-[var(--c-navy)] transition-all"
                      >
                        Назад
                      </button>
                      <button
                        onClick={goNext}
                        className="flex-1 py-3 bg-primary text-white rounded-sm font-medium hover:opacity-90 transition-all"
                      >
                        Продолжить
                      </button>
                    </div>
                    {renderProgressDots()}
                  </motion.div>
                )}

                {/* Step 3: Group */}
                {step === 3 && (
                  <motion.div
                    key="group"
                    variants={stepVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    custom={direction}
                  >
                    <h3 className="type-h3 text-[var(--c-navy)] mb-8 text-center">
                      Кто едет с вами?
                    </h3>

                    {/* Adults Counter */}
                    <div className="flex items-center justify-between py-4 border-b border-[#E5E7EB]">
                      <div>
                        <p className="font-medium text-[var(--c-navy)]">Взрослые</p>
                        <p className="text-sm text-[var(--c-text-2)]">18+ лет</p>
                      </div>
                      <div className="flex items-center gap-4">
                        <button
                          onClick={() => setAnswers(prev => ({ ...prev, adults: Math.max(1, prev.adults - 1) }))}
                          disabled={answers.adults <= 1}
                          className="w-10 h-10 flex items-center justify-center border border-[#E5E7EB] rounded-sm text-[var(--c-navy)] hover:border-primary disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                        >
                          <Minus className="w-5 h-5" />
                        </button>
                        <span className="w-10 text-center text-xl font-semibold text-[var(--c-navy)]">
                          {answers.adults}
                        </span>
                        <button
                          onClick={() => setAnswers(prev => ({ ...prev, adults: Math.min(12, prev.adults + 1) }))}
                          disabled={answers.adults >= 12}
                          className="w-10 h-10 flex items-center justify-center border border-[#E5E7EB] rounded-sm text-[var(--c-navy)] hover:border-primary disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                        >
                          <Plus className="w-5 h-5" />
                        </button>
                      </div>
                    </div>

                    {/* Children Counter */}
                    <div className={`flex items-center justify-between py-4 border-b border-[#E5E7EB] ${answers.children > 0 ? 'mb-4' : 'mb-6'}`}>
                      <div>
                        <p className="font-medium text-[var(--c-navy)]">Дети</p>
                        <p className="text-sm text-[var(--c-text-2)]">до 14 лет</p>
                      </div>
                      <div className="flex items-center gap-4">
                        <button
                          onClick={() => setAnswers(prev => ({
                            ...prev,
                            children: Math.max(0, prev.children - 1),
                            childrenAges: prev.childrenAges.slice(0, -1)
                          }))}
                          disabled={answers.children <= 0}
                          className="w-10 h-10 flex items-center justify-center border border-[#E5E7EB] rounded-sm text-[var(--c-navy)] hover:border-primary disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                        >
                          <Minus className="w-5 h-5" />
                        </button>
                        <span className="w-10 text-center text-xl font-semibold text-[var(--c-navy)]">
                          {answers.children}
                        </span>
                        <button
                          onClick={() => setAnswers(prev => ({
                            ...prev,
                            children: Math.min(8, prev.children + 1),
                            childrenAges: [...prev.childrenAges, 7]
                          }))}
                          disabled={answers.children >= 8}
                          className="w-10 h-10 flex items-center justify-center border border-[#E5E7EB] rounded-sm text-[var(--c-navy)] hover:border-primary disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                        >
                          <Plus className="w-5 h-5" />
                        </button>
                      </div>
                    </div>

                    {/* Children Ages Selection */}
                    <AnimatePresence>
                      {answers.children > 0 && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.2 }}
                          className="mb-6 overflow-hidden"
                        >
                          <p className="text-sm text-[var(--c-text-2)] mb-3">Возраст детей:</p>
                          <div className="grid grid-cols-2 gap-3">
                            {answers.childrenAges.map((age, index) => (
                              <div key={index} className="relative">
                                <select
                                  value={age}
                                  onChange={(e) => {
                                    const newAges = [...answers.childrenAges]
                                    newAges[index] = parseInt(e.target.value)
                                    setAnswers(prev => ({ ...prev, childrenAges: newAges }))
                                  }}
                                  className="w-full px-3 py-2.5 pr-8 border border-[#E5E7EB] rounded-sm text-[var(--c-navy)] text-sm bg-white appearance-none cursor-pointer hover:border-primary focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                                >
                                  <option value="" disabled>Возраст</option>
                                  {[...Array(15)].map((_, i) => (
                                    <option key={i} value={i}>
                                      {i === 0 ? 'до 1 года' : i === 1 ? '1 год' : i < 5 ? `${i} года` : `${i} лет`}
                                    </option>
                                  ))}
                                </select>
                                <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-[var(--c-text-2)]">
                                  <ChevronRight className="w-4 h-4 rotate-90" />
                                </div>
                                <span className="absolute -top-2 left-2 px-1 text-[10px] text-[var(--c-text-2)] bg-white">
                                  Ребёнок {index + 1}
                                </span>
                              </div>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Flexible Group Checkbox */}
                    <label className="flex items-center gap-3 mb-8 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={answers.groupFlexible}
                        onChange={(e) => setAnswers(prev => ({ ...prev, groupFlexible: e.target.checked }))}
                        className="w-5 h-5 rounded border-[#E5E7EB] text-primary focus:ring-primary"
                      />
                      <span className="text-[var(--c-text-2)]">Возможно, состав изменится</span>
                    </label>

                    {/* Navigation */}
                    <div className="flex gap-4">
                      <button
                        onClick={goBack}
                        className="flex-1 py-3 border border-[#E5E7EB] text-[var(--c-text-2)] rounded-sm font-medium hover:border-[#6B7280] hover:text-[var(--c-navy)] transition-all"
                      >
                        Назад
                      </button>
                      <button
                        onClick={goNext}
                        className="flex-1 py-3 bg-primary text-white rounded-sm font-medium hover:opacity-90 transition-all"
                      >
                        Продолжить
                      </button>
                    </div>
                    {renderProgressDots()}
                  </motion.div>
                )}

                {/* Step 4: Budget */}
                {step === 4 && (
                  <motion.div
                    key="budget"
                    variants={stepVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    custom={direction}
                  >
                    <h3 className="type-h3 text-[var(--c-navy)] mb-8 text-center">
                      Комфортный бюджет на человека
                    </h3>

                    {/* Budget Slider */}
                    <div className="px-4 mb-4">
                      <div className="relative pt-8 pb-4">
                        {/* Value Display */}
                        <div
                          className="absolute -top-1 transform -translate-x-1/2 px-3 py-1 bg-primary text-white text-sm font-medium rounded-sm whitespace-nowrap"
                          style={{ left: `${((answers.budget - 80000) / (300000 - 80000)) * 100}%` }}
                        >
                          {answers.budget >= 300000 ? '300 000+ ₽' : `${(answers.budget / 1000).toFixed(0)} 000 ₽`}
                        </div>
                        
                        {/* Slider Track */}
                        <input
                          type="range"
                          min={80000}
                          max={300000}
                          step={10000}
                          value={answers.budget}
                          onChange={(e) => setAnswers(prev => ({ ...prev, budget: parseInt(e.target.value) }))}
                          className="w-full h-1 bg-[#E5E7EB] rounded-full appearance-none cursor-pointer
                            [&::-webkit-slider-thumb]:appearance-none
                            [&::-webkit-slider-thumb]:w-5
                            [&::-webkit-slider-thumb]:h-5
                            [&::-webkit-slider-thumb]:bg-white
                            [&::-webkit-slider-thumb]:border-2
                            [&::-webkit-slider-thumb]:border-[#B89968]
                            [&::-webkit-slider-thumb]:rounded-full
                            [&::-webkit-slider-thumb]:shadow-[0_2px_8px_rgba(0,0,0,0.15)]
                            [&::-webkit-slider-thumb]:cursor-grab"
                        />
                      </div>
                      
                      {/* Min/Max Labels */}
                      <div className="flex justify-between text-sm text-[var(--c-text-2)]">
                        <span>от 80 000 ₽</span>
                        <span>до 300 000+ ₽</span>
                      </div>
                    </div>

                    <p className="text-center text-sm text-[var(--c-text-2)] mb-8">
                      Включает: перелёт, проживание, экскурсии, питание
                    </p>

                    {/* Navigation */}
                    <div className="flex gap-4">
                      <button
                        onClick={goBack}
                        className="flex-1 py-3 border border-[#E5E7EB] text-[var(--c-text-2)] rounded-sm font-medium hover:border-[#6B7280] hover:text-[var(--c-navy)] transition-all"
                      >
                        Назад
                      </button>
                      <button
                        onClick={goNext}
                        className="flex-1 py-3 bg-primary text-white rounded-sm font-medium hover:opacity-90 transition-all"
                      >
                        Продолжить
                      </button>
                    </div>
                    {renderProgressDots()}
                  </motion.div>
                )}

                {/* Step 5: Contacts */}
                {step === 5 && (
                  <motion.div
                    key="contacts"
                    variants={stepVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    custom={direction}
                  >
                    <h3 className="type-h3 text-[var(--c-navy)] mb-6 text-center">
                      Куда отправить подборку?
                    </h3>

                    {/* Name Input */}
                    <input
                      type="text"
                      placeholder="Ваше имя"
                      value={answers.name}
                      onChange={(e) => setAnswers(prev => ({ ...prev, name: e.target.value }))}
                      className="w-full h-[52px] px-4 mb-4 bg-white border border-[#E5E7EB] rounded-sm text-[var(--c-navy)] placeholder-[#9CA3AF] focus:outline-none focus:border-primary transition-colors"
                    />

                    {/* Contact Input */}
                    <input
                      type="text"
                      placeholder="+7 или email"
                      value={answers.contact}
                      onChange={(e) => setAnswers(prev => ({ ...prev, contact: e.target.value }))}
                      className="w-full h-[52px] px-4 mb-6 bg-white border border-[#E5E7EB] rounded-sm text-[var(--c-navy)] placeholder-[#9CA3AF] focus:outline-none focus:border-primary transition-colors"
                    />

                    {/* Messenger Options */}
                    <p className="text-sm text-[var(--c-text-2)] mb-3">Удобный способ связи:</p>
                    <div className="flex flex-wrap gap-3 mb-8">
                      {[
                        { id: 'whatsapp', label: 'WhatsApp', icon: MessageCircle },
                        { id: 'telegram', label: 'Telegram', icon: MessageCircle },
                        { id: 'phone', label: 'Позвонить', icon: Phone }
                      ].map(option => {
                        const Icon = option.icon
                        return (
                          <button
                            key={option.id}
                            onClick={() => setAnswers(prev => ({ ...prev, messenger: option.id }))}
                            className={`flex items-center gap-2 px-4 py-2 rounded-sm text-sm transition-all
                              ${answers.messenger === option.id
                                ? 'bg-[#B89968]/15 border border-[#B89968] text-[#8F7A52]'
                                : 'border border-[#E5E7EB] text-[var(--c-navy)] hover:border-primary'
                              }`}
                          >
                            <Icon className="w-4 h-4" />
                            {option.label}
                          </button>
                        )
                      })}
                    </div>

                    {/* Navigation */}
                    <div className="flex gap-4">
                      <button
                        onClick={goBack}
                        className="flex-1 py-3 border border-[#E5E7EB] text-[var(--c-text-2)] rounded-sm font-medium hover:border-[#6B7280] hover:text-[var(--c-navy)] transition-all"
                      >
                        Назад
                      </button>
                      <button
                        onClick={handleSubmit}
                        disabled={!answers.name.trim() || !answers.contact.trim() || isSubmitting}
                        className="flex-1 py-3 bg-primary text-white rounded-sm font-medium hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                      >
                        {isSubmitting ? 'Отправка...' : 'Получить подборку'}
                      </button>
                    </div>

                    <p className="text-center text-sm text-[var(--c-text-2)] mt-4">
                      Ответим в течение 2 часов в рабочее время
                    </p>
                    {renderProgressDots()}
                  </motion.div>
                )}

                {/* Step 6: Success */}
                {step === 6 && (
                  <motion.div
                    key="success"
                    variants={stepVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    custom={direction}
                    className="text-center py-8"
                  >
                    {/* Animated Check */}
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                      className="w-20 h-20 mx-auto mb-6 rounded-full bg-[#3D6B5C]/10 flex items-center justify-center"
                    >
                      <motion.svg
                        viewBox="0 0 24 24"
                        className="w-10 h-10 text-[#3D6B5C]"
                      >
                        <motion.path
                          d="M5 13l4 4L19 7"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth={2.5}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          initial={{ pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 0.5, delay: 0.2 }}
                        />
                      </motion.svg>
                    </motion.div>

                    <h3 className="type-h3 text-[var(--c-navy)] mb-4">
                      {answers.name ? `${answers.name}, спасибо!` : 'Спасибо!'}
                    </h3>
                    <p className="text-[var(--c-text-2)] mb-2">
                      Мы уже подбираем для вас маршруты.
                    </p>
                    <p className="text-[var(--c-text-2)] mb-6">
                      Персональная подборка будет готова в течение 2 часов.
                    </p>
                    <p className="text-sm text-[var(--c-text-2)] mb-8">
                      А пока — посмотрите наши самые популярные направления
                    </p>
                    <button
                      onClick={scrollToTours}
                      className="px-8 py-4 bg-primary text-white rounded-sm text-base font-medium hover:opacity-90 transition-all duration-300"
                    >
                      Смотреть туры
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}