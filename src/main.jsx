import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

const money = value => new Intl.NumberFormat('es', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value);
const monthLabel = value => new Intl.DateTimeFormat('es', { month: 'short', timeZone: 'UTC' }).format(new Date(value + '-01T12:00:00Z'));

function App() {
  const [period, setPeriod] = useState('6');
  const [category, setCategory] = useState('');
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  useEffect(() => {
    const controller = new AbortController();
    setError('');
    fetch('/api/dashboard?period=' + period + '&category=' + encodeURIComponent(category), { signal: controller.signal })
      .then(response => { if (!response.ok) throw new Error('No se pudo cargar el panel.'); return response.json(); })
      .then(setData)
      .catch(err => { if (err.name !== 'AbortError') setError('No se pudo conectar con la API. Inicia el proyecto con npm run dev.'); });
    return () => controller.abort();
  }, [period, category]);
  const max = Math.max(1, ...(data?.monthly.map(row => row.amount) || []));
  return <main className="shell">
    <header className="top"><div className="brand"><span className="brand-icon" aria-hidden="true"><svg viewBox="0 0 32 32" fill="none"><path d="M5 26V17h5v9M14 26V11h5v15M23 26V5h5v21M3 27h27" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/></svg></span><div><strong>Business Dashboard</strong><small>Analítica comercial</small></div></div><span className="badge">Datos de demostración</span></header>
    <section className="intro"><div><span className="eyebrow">VISIÓN GENERAL</span><h1>Panel de negocio</h1><p>Ingresos, pedidos y distribución por servicio.</p></div>
      <div className="filters"><label>Periodo<select value={period} onChange={e => setPeriod(e.target.value)}><option value="6">6 meses</option><option value="3">3 meses</option></select></label>
      <label>Categoría<select value={category} onChange={e => setCategory(e.target.value)}><option value="">Todas</option>{(data?.categories || ['Software','Consultoría','Soporte']).map(c => <option key={c}>{c}</option>)}</select></label></div>
    </section>
    {error && <p role="alert" className="error">{error}</p>}
    {!data && !error && <p role="status">Cargando indicadores…</p>}
    {data && <>
      <section className="kpis" aria-label="Indicadores">
        {[['Ingresos', money(data.revenue)], ['Pedidos', data.orders], ['Ticket medio', money(data.average)]].map(([label, value]) => <article className="card kpi" key={label}><span>{label}</span><strong>{value}</strong></article>)}
      </section>
      <section className="charts">
        <article className="card"><h2>Ingresos por mes</h2><p>Importes en USD</p><div className="bars" role="img" aria-label={data.monthly.map(r => monthLabel(r.month) + ': ' + money(r.amount)).join(', ')}>
          {data.monthly.map(row => <div className="bar-col" key={row.month}><small>{money(row.amount)}</small><div className="bar-track"><div className="bar" style={{ height: (row.amount / max * 100) + '%' }} /></div><span>{monthLabel(row.month)}</span></div>)}
        </div></article>
        <article className="card"><h2>Por categoría</h2><p>Participación en ingresos</p><div className="breakdown">{data.breakdown.map(row => <div key={row.name}><div><strong>{row.name}</strong><span>{data.revenue ? Math.round(row.amount / data.revenue * 100) : 0}%</span></div><div className="track"><i style={{width: (data.revenue ? row.amount / data.revenue * 100 : 0) + '%'}} /></div></div>)}</div></article>
      </section>
      <section className="card recent"><h2>Ventas recientes</h2><div className="table-wrap"><table><thead><tr><th>Referencia</th><th>Fecha</th><th>Cliente</th><th>Categoría</th><th>Importe</th></tr></thead><tbody>{data.recent.map(row => <tr key={row.id}><td>{row.id}</td><td>{row.date}</td><td>{row.client}</td><td>{row.category}</td><td>{money(row.amount)}</td></tr>)}</tbody></table></div></section>
    </>}
  </main>;
}
createRoot(document.getElementById('root')).render(<App />);

