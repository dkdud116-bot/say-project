'use client'

interface OptionButtonProps {
  label: string
  emoji?: string
  selected: boolean
  onClick: () => void
}

export default function OptionButton({ label, emoji, selected, onClick }: OptionButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`flex flex-col items-center justify-center gap-1.5 p-4 rounded-2xl border-2 text-center transition-all active:scale-95 ${
        selected
          ? 'border-orange-500 bg-orange-50 text-orange-600 shadow-sm'
          : 'border-stone-100 bg-white text-stone-600 hover:border-orange-200 hover:bg-orange-50/50'
      }`}
    >
      {emoji && <span className="text-2xl">{emoji}</span>}
      <span className={`text-sm font-semibold ${selected ? 'text-orange-600' : 'text-stone-600'}`}>{label}</span>
    </button>
  )
}
