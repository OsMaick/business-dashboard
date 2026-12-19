export const categories = ['Software', 'Consultoría', 'Soporte'];
const months = ['2026-01', '2026-02', '2026-03', '2026-04', '2026-05', '2026-06'];
export const sales = months.flatMap((month, m) =>
  categories.flatMap((category, c) =>
    Array.from({ length: 5 }, (_, n) => ({
      id: `V-${m + 1}${c + 1}${n + 1}`,
      date: `${month}-${String(3 + n * 6 + c).padStart(2, '0')}`,
      category,
      client: ['Norte Digital', 'Atlas Comercial', 'Horizonte', 'Grupo Prisma', 'Nova Studio'][n],
      amount: (c + 1) * 85 + m * 23 + n * 17,
    }))
  )
);

export function summarize(period = 6, category = '') {
  const count = period === 3 ? 3 : 6;
  const selectedMonths = months.slice(-count);
  const rows = sales.filter(s => selectedMonths.includes(s.date.slice(0, 7)) && (!category || s.category === category));
  const revenue = rows.reduce((sum, row) => sum + row.amount, 0);
  return {
    revenue,
    orders: rows.length,
    average: rows.length ? Math.round(revenue / rows.length) : 0,
    monthly: selectedMonths.map(month => ({
      month, amount: rows.filter(r => r.date.startsWith(month)).reduce((sum, r) => sum + r.amount, 0),
    })),
    breakdown: categories.map(name => ({
      name, amount: rows.filter(r => r.category === name).reduce((sum, r) => sum + r.amount, 0),
    })).filter(item => item.amount > 0),
    recent: [...rows].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 8),
    categories,
  };
}
