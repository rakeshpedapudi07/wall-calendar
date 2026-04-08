'use client'

import React, { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { StickyNote, Trash2, Save, BookOpen, CalendarRange, ChevronDown, ChevronUp } from 'lucide-react'
import { useCalendarStore } from '@/store/calendarStore'
import { monthKey, rangeKey, formatDateRange } from '@/lib/dateUtils'
import type { MonthTheme } from '@/types'
import { cn } from '@/lib/cn'

interface NotesPanelProps {
  theme: MonthTheme
}

type NoteTab = 'month' | 'range'

export function NotesPanel({ theme }: NotesPanelProps) {
  const { currentYear, currentMonth, dateRange, selectionState, notes, saveNote, deleteNote } =
    useCalendarStore()

  const hasSelection = selectionState === 'selected' && dateRange.start && dateRange.end

  const [activeTab, setActiveTab] = useState<NoteTab>('month')
  const [content, setContent] = useState('')
  const [saved, setSaved] = useState(false)
  const [isExpanded, setIsExpanded] = useState(true)
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  const mKey = monthKey(currentYear, currentMonth)
  const rKey = hasSelection ? rangeKey(dateRange) : null

  const currentKey = activeTab === 'range' && rKey ? rKey : mKey
  const currentNote = notes[currentKey]

  // Load note content when key changes
  useEffect(() => {
    setContent(currentNote?.content ?? '')
    setSaved(false)
  }, [currentKey, currentNote?.content])

  // Auto-switch to range tab when selection is made
  useEffect(() => {
    if (hasSelection) setActiveTab('range')
  }, [hasSelection])

  const handleSave = () => {
    if (!content.trim()) {
      // Delete empty note
      if (currentNote) deleteNote(currentKey)
      return
    }
    saveNote(currentKey, content.trim())
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const handleDelete = () => {
    deleteNote(currentKey)
    setContent('')
    setSaved(false)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 's') {
      e.preventDefault()
      handleSave()
    }
  }

  const autoResize = () => {
    const el = textareaRef.current
    if (!el) return
    el.style.height = 'auto'
    el.style.height = `${el.scrollHeight}px`
  }

  return (
    <div className="flex flex-col h-full">
      {/* Panel Header */}
      <button
        onClick={() => setIsExpanded((v) => !v)}
        className="flex items-center justify-between w-full group mb-3"
        aria-expanded={isExpanded}
      >
        <div className="flex items-center gap-2">
          <StickyNote size={14} style={{ color: theme.accentColor }} />
          <span className="font-display text-sm font-semibold text-ink-800 tracking-wide">
            Notes
          </span>
        </div>
        <div className="text-ink-600/40 group-hover:text-ink-600/70 transition-colors">
          {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
        </div>
      </button>

      <AnimatePresence initial={false}>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.32, 0.72, 0, 1] }}
            className="flex flex-col gap-3 overflow-hidden"
          >
            {/* Tabs */}
            <div className="flex gap-1 p-1 rounded-lg bg-ink-900/5">
              <TabButton
                active={activeTab === 'month'}
                onClick={() => setActiveTab('month')}
                icon={<BookOpen size={11} />}
                label="Month"
                accentColor={theme.accentColor}
              />
              <TabButton
                active={activeTab === 'range'}
                onClick={() => hasSelection && setActiveTab('range')}
                icon={<CalendarRange size={11} />}
                label={hasSelection ? 'Range' : 'Range (select dates)'}
                accentColor={theme.accentColor}
                disabled={!hasSelection}
              />
            </div>

            {/* Context label */}
            <div className="flex items-center gap-1.5">
              <div
                className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                style={{ background: theme.accentColor }}
              />
              <span className="text-xs font-mono text-ink-600/50 truncate">
                {activeTab === 'month'
                  ? `${new Date(currentYear, currentMonth).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}`
                  : formatDateRange(dateRange)}
              </span>
            </div>

            {/* Textarea */}
            <div className="relative">
              <textarea
                ref={textareaRef}
                value={content}
                onChange={(e) => {
                  setContent(e.target.value)
                  setSaved(false)
                  autoResize()
                }}
                onKeyDown={handleKeyDown}
                placeholder={
                  activeTab === 'month'
                    ? 'Monthly notes, reminders, goals…'
                    : 'Notes for this date range…'
                }
                className={cn(
                  'w-full min-h-[90px] max-h-[200px] resize-none rounded-xl p-3 text-sm font-body',
                  'bg-white/60 border border-ink-900/8 text-ink-800 placeholder:text-ink-600/30',
                  'focus:outline-none focus:ring-2 focus:border-transparent',
                  'transition-all duration-200 leading-relaxed',
                  'scrollbar-thin'
                )}
                style={{ ['--tw-ring-color' as string]: `${theme.accentColor}44` }}
              />

              {/* Character count */}
              {content.length > 0 && (
                <span className="absolute bottom-2 right-2 text-xs text-ink-600/30 font-mono pointer-events-none">
                  {content.length}
                </span>
              )}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2">
              <motion.button
                onClick={handleSave}
                disabled={!content.trim() && !currentNote}
                className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium text-white transition-all duration-150 disabled:opacity-30 disabled:cursor-not-allowed"
                style={{ background: theme.accentColor }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.96 }}
              >
                <Save size={11} />
                {saved ? 'Saved!' : 'Save'}
                <span className="opacity-50 text-[10px]">⌘S</span>
              </motion.button>

              {currentNote && (
                <motion.button
                  onClick={handleDelete}
                  className="w-8 h-8 flex items-center justify-center rounded-lg text-ink-600/40 hover:text-red-500 hover:bg-red-50 transition-all duration-150"
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.92 }}
                  title="Delete note"
                >
                  <Trash2 size={13} />
                </motion.button>
              )}
            </div>

            {/* Existing notes for this month */}
            <NotesSummary currentKey={currentKey} theme={theme} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

// ─── Tab Button ───────────────────────────────────────────────────────────────

interface TabButtonProps {
  active: boolean
  onClick: () => void
  icon: React.ReactNode
  label: string
  accentColor: string
  disabled?: boolean
}

function TabButton({ active, onClick, icon, label, accentColor, disabled }: TabButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={cn(
        'flex-1 flex items-center justify-center gap-1 px-2 py-1.5 rounded-md text-xs font-medium transition-all duration-150',
        active ? 'text-white shadow-sm' : 'text-ink-600/50 hover:text-ink-800',
        disabled && 'cursor-not-allowed opacity-40'
      )}
      style={{ background: active ? accentColor : 'transparent' }}
    >
      {icon}
      <span className="truncate max-w-[100px]">{label}</span>
    </button>
  )
}

// ─── Notes Summary (all notes list) ──────────────────────────────────────────

interface NotesSummaryProps {
  currentKey: string
  theme: MonthTheme
}

function NotesSummary({ currentKey, theme }: NotesSummaryProps) {
  const { notes } = useCalendarStore()

  const otherNotes = Object.entries(notes).filter(
    ([key, note]) => key !== currentKey && note.content
  )

  if (otherNotes.length === 0) return null

  return (
    <div className="mt-1 pt-3 border-t border-ink-900/8">
      <p className="text-xs font-mono uppercase tracking-wider text-ink-600/40 mb-2">
        Other notes
      </p>
      <div className="flex flex-col gap-1.5 max-h-[120px] overflow-y-auto">
        {otherNotes.slice(0, 5).map(([key, note]) => (
          <div
            key={key}
            className="flex items-start gap-2 p-2 rounded-lg bg-ink-900/3 group cursor-pointer"
          >
            <div
              className="w-1 h-1 rounded-full mt-1.5 flex-shrink-0"
              style={{ background: theme.accentColor }}
            />
            <div className="flex-1 min-w-0">
              <p className="text-xs text-ink-600/60 truncate font-mono">
                {key.includes('_') ? `📅 ${key.split('_')[0]}` : `📆 ${key}`}
              </p>
              <p className="text-xs text-ink-700 line-clamp-1 leading-relaxed mt-0.5">
                {note.content}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
