import { useState } from 'react';

const MESES = [
  'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
  'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre',
];
const MESES_CORTO = [
  'ene', 'feb', 'mar', 'abr', 'may', 'jun',
  'jul', 'ago', 'sep', 'oct', 'nov', 'dic',
];

const PRECIOS = { aaa: 24000, aa: 21000, a: 18000 };
const PRODUCTORES = ['Don Cipriano', 'Truchos'];

// Lunes que inicia la semana 1 del mes (el lunes de la semana que contiene el día 1)
function getFirstMondayOfMonth(year, month) {
  const firstDay = new Date(year, month, 1);
  const dow = firstDay.getDay(); // 0=Dom, 1=Lun, ..., 6=Sáb
  const daysBack = dow === 0 ? 6 : dow - 1;
  return new Date(year, month, 1 - daysBack);
}

// Devuelve array de { weekNum, start (Date lunes), end (Date domingo) }
function getWeeksOfMonth(year, month) {
  const firstMonday = getFirstMondayOfMonth(year, month);
  const lastDayOfMonth = new Date(year, month + 1, 0);

  const weeks = [];
  let current = new Date(firstMonday);
  let weekNum = 1;

  while (current <= lastDayOfMonth) {
    const start = new Date(current);
    const end = new Date(current);
    end.setDate(end.getDate() + 6);
    weeks.push({ weekNum, start, end });
    current = new Date(current);
    current.setDate(current.getDate() + 7);
    weekNum++;
  }

  return weeks;
}

// Devuelve el número de semana del mes en que cae hoy
function getCurrentWeekNum(year, month) {
  const weeks = getWeeksOfMonth(year, month);
  const today = new Date();
  const todayNorm = new Date(today.getFullYear(), today.getMonth(), today.getDate());

  for (const w of weeks) {
    if (todayNorm >= w.start && todayNorm <= w.end) return w.weekNum;
  }
  return 1;
}

// "30 mar – 5 abr" o "6–12 abr"
function formatWeekRange(start, end) {
  const sd = start.getDate();
  const sm = MESES_CORTO[start.getMonth()];
  const ed = end.getDate();
  const em = MESES_CORTO[end.getMonth()];

  if (start.getMonth() === end.getMonth()) {
    return `${sd}–${ed} ${sm}`;
  }
  return `${sd} ${sm} – ${ed} ${em}`;
}

function formatCOP(n) {
  return `$${new Intl.NumberFormat('es-CO').format(n)}`;
}

function formatDateISO(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export default function WeekForm({ socio }) {
  const today = new Date();
  const currentYear = today.getFullYear();
  const currentMonth = today.getMonth();

  const weeks = getWeeksOfMonth(currentYear, currentMonth);
  const currentWeekNum = getCurrentWeekNum(currentYear, currentMonth);

  const [semana, setSemana] = useState(currentWeekNum);
  const [productor, setProductor] = useState('Don Cipriano');
  const [aaa, setAaa] = useState('');
  const [aa, setAa] = useState('');
  const [a, setA] = useState('');
  const [estado, setEstado] = useState('idle'); // idle | loading | ok | error
  const [errorMsg, setErrorMsg] = useState('');

  const numAaa = parseInt(aaa) || 0;
  const numAa = parseInt(aa) || 0;
  const numA = parseInt(a) || 0;

  const totalBandejas = numAaa + numAa + numA;
  const valorTotal = numAaa * PRECIOS.aaa + numAa * PRECIOS.aa + numA * PRECIOS.a;

  async function handleSubmit(e) {
    e.preventDefault();

    if (totalBandejas === 0) {
      setErrorMsg('Ingresa al menos una bandeja.');
      return;
    }

    setEstado('loading');
    setErrorMsg('');

    const payload = {
      socio,
      fecha: formatDateISO(today),
      mes: MESES[currentMonth],
      semana: `Semana ${semana}`,
      productor,
      totalBandejas,
      aaa: numAaa,
      aa: numAa,
      a: numA,
      valorTotal,
    };

    try {
      const res = await fetch('/api/registrar', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || 'Error desconocido');
      }

      setEstado('ok');
      setAaa('');
      setAa('');
      setA('');
      setSemana(currentWeekNum);
      setProductor('Don Cipriano');

      setTimeout(() => setEstado('idle'), 3000);
    } catch (err) {
      setEstado('error');
      setErrorMsg(err.message);
    }
  }

  return (
    <div className="space-y-4">
      {/* Tarjeta de fecha actual */}
      <div className="card flex items-center justify-between">
        <div>
          <p className="text-cafe-500 text-xs uppercase tracking-widest font-semibold">
            Período actual
          </p>
          <p className="text-cafe-900 text-2xl font-bold mt-0.5">
            {MESES[currentMonth]} {currentYear}
          </p>
        </div>
        <div className="bg-cafe-800 text-crema-100 rounded-xl px-4 py-2 text-center">
          <p className="text-cafe-300 text-xs uppercase tracking-wide">Semana</p>
          <p className="text-2xl font-bold leading-none">{currentWeekNum}</p>
        </div>
      </div>

      {/* Formulario */}
      <form onSubmit={handleSubmit} className="card space-y-5">
        <h2 className="text-cafe-800 font-bold text-lg border-b border-crema-400 pb-3">
          Nuevo Registro
        </h2>

        {/* Semana */}
        <div>
          <label className="label">Semana</label>
          <div className="relative">
            <select
              value={semana}
              onChange={(e) => setSemana(Number(e.target.value))}
              className="select-field pr-10"
            >
              {weeks.map((w) => (
                <option key={w.weekNum} value={w.weekNum}>
                  Semana {w.weekNum} — {formatWeekRange(w.start, w.end)}
                </option>
              ))}
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center">
              <svg className="w-4 h-4 text-cafe-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
        </div>

        {/* Productor */}
        <div>
          <label className="label">Productor</label>
          <div className="relative">
            <select
              value={productor}
              onChange={(e) => setProductor(e.target.value)}
              className="select-field pr-10"
            >
              {PRODUCTORES.map((p) => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center">
              <svg className="w-4 h-4 text-cafe-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
        </div>

        {/* Bandejas */}
        <div>
          <label className="label">Bandejas pedidas</label>
          <div className="space-y-2">
            {/* AAA */}
            <div className="flex items-center gap-3 bg-crema-200 rounded-xl px-4 py-3">
              <div className="flex-1">
                <span className="text-cafe-800 font-bold text-sm">AAA</span>
                <span className="text-cafe-400 text-xs ml-2">{formatCOP(PRECIOS.aaa)}/bandeja</span>
              </div>
              <input
                type="number"
                inputMode="numeric"
                min="0"
                value={aaa}
                onChange={(e) => setAaa(e.target.value)}
                placeholder="0"
                className="w-20 bg-crema-100 border-2 border-cafe-200 rounded-lg px-3 py-2
                           text-cafe-900 text-center text-base font-bold
                           focus:outline-none focus:border-cafe-600"
              />
            </div>

            {/* AA */}
            <div className="flex items-center gap-3 bg-crema-200 rounded-xl px-4 py-3">
              <div className="flex-1">
                <span className="text-cafe-800 font-bold text-sm">AA</span>
                <span className="text-cafe-400 text-xs ml-2">{formatCOP(PRECIOS.aa)}/bandeja</span>
              </div>
              <input
                type="number"
                inputMode="numeric"
                min="0"
                value={aa}
                onChange={(e) => setAa(e.target.value)}
                placeholder="0"
                className="w-20 bg-crema-100 border-2 border-cafe-200 rounded-lg px-3 py-2
                           text-cafe-900 text-center text-base font-bold
                           focus:outline-none focus:border-cafe-600"
              />
            </div>

            {/* A */}
            <div className="flex items-center gap-3 bg-crema-200 rounded-xl px-4 py-3">
              <div className="flex-1">
                <span className="text-cafe-800 font-bold text-sm">A</span>
                <span className="text-cafe-400 text-xs ml-2">{formatCOP(PRECIOS.a)}/bandeja</span>
              </div>
              <input
                type="number"
                inputMode="numeric"
                min="0"
                value={a}
                onChange={(e) => setA(e.target.value)}
                placeholder="0"
                className="w-20 bg-crema-100 border-2 border-cafe-200 rounded-lg px-3 py-2
                           text-cafe-900 text-center text-base font-bold
                           focus:outline-none focus:border-cafe-600"
              />
            </div>
          </div>
        </div>

        {/* Resumen automático */}
        <div className="bg-cafe-900 rounded-xl p-4 space-y-2">
          <div className="result-row border-cafe-700">
            <span className="text-cafe-300 text-sm">Total bandejas</span>
            <span className="text-crema-200 font-bold text-base">{totalBandejas}</span>
          </div>
          <div className="result-row border-cafe-700">
            <span className="text-cafe-300 text-sm">Valor total</span>
            <span className="text-crema-100 font-bold text-lg">{formatCOP(valorTotal)}</span>
          </div>
        </div>

        {/* Error */}
        {errorMsg && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-3 text-red-700 text-sm">
            {errorMsg}
          </div>
        )}

        {/* Éxito */}
        {estado === 'ok' && (
          <div className="bg-green-50 border border-green-200 rounded-xl p-3 text-green-700 text-sm font-medium text-center">
            Registro guardado correctamente
          </div>
        )}

        {/* Botón guardar */}
        <button
          type="submit"
          disabled={estado === 'loading'}
          className="btn-primary"
        >
          {estado === 'loading' ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.37 0 0 5.37 0 12h4z" />
              </svg>
              Guardando...
            </span>
          ) : 'Guardar Registro'}
        </button>
      </form>
    </div>
  );
}
