import clsx from 'clsx'

export default function SectionHeader({ title, action, className }) {
  return (
    <div className={clsx('flex items-center justify-between mb-3', className)}>
      <div className="flex items-center gap-2">
        <span className="w-1 h-4 bg-blue-500 rounded-full inline-block" />
        <span className="text-sm font-semibold text-white">{title}</span>
      </div>
      {action && <div className="text-xs text-gray-400">{action}</div>}
    </div>
  )
}
