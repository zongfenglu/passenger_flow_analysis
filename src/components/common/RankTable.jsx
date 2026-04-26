import clsx from 'clsx'

const medalColors = ['text-yellow-400', 'text-gray-300', 'text-amber-600']

export default function RankTable({ columns, rows, rankKey }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-[#1e3a5f]">
            <th className="py-2 px-2 text-left text-xs text-gray-400 w-8">排名</th>
            {columns.map((c) => (
              <th key={c.key} className={clsx('py-2 px-2 text-xs text-gray-400', c.align === 'right' ? 'text-right' : 'text-left')}>
                {c.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="border-b border-[#1e3a5f]/40 hover:bg-white/[0.02] transition-colors">
              <td className="py-2 px-2">
                <span className={clsx('font-bold text-sm', i < 3 ? medalColors[i] : 'text-gray-500')}>
                  {i + 1}
                </span>
              </td>
              {columns.map((c) => (
                <td key={c.key} className={clsx('py-2 px-2', c.align === 'right' ? 'text-right' : '')}>
                  {c.render ? c.render(row[c.key], row) : (
                    <span className={c.highlight ? 'text-blue-300 font-medium' : 'text-gray-300'}>
                      {row[c.key]}
                    </span>
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
