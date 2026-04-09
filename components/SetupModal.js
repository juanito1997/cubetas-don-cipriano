const SOCIOS = ['Juancho', 'Leo', 'Juanpa', 'David'];

export default function SetupModal({ currentSocio, onSave, canClose, onClose }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-cafe-950/80 backdrop-blur-sm p-4">
      <div className="bg-crema-100 rounded-2xl shadow-2xl w-full max-w-sm overflow-hidden">
        {/* Header del modal */}
        <div className="bg-cafe-800 px-6 py-5 text-center">
          <p className="text-cafe-300 text-xs uppercase tracking-widest mb-1">Don Cipriano</p>
          <h2 className="text-crema-100 text-xl font-bold">¿Quién eres?</h2>
          <p className="text-cafe-300 text-sm mt-1">
            {currentSocio ? 'Cambiar usuario' : 'Selecciona tu nombre para continuar'}
          </p>
        </div>

        {/* Botones de socios */}
        <div className="p-6 grid grid-cols-2 gap-3">
          {SOCIOS.map((nombre) => (
            <button
              key={nombre}
              onClick={() => onSave(nombre)}
              className={`
                py-4 px-3 rounded-xl font-bold text-base transition-all
                active:scale-95 border-2
                ${currentSocio === nombre
                  ? 'bg-cafe-800 text-crema-100 border-cafe-800 shadow-lg'
                  : 'bg-crema-200 text-cafe-800 border-cafe-200 hover:border-cafe-500 hover:bg-crema-300'}
              `}
            >
              {nombre}
            </button>
          ))}
        </div>

        {/* Cerrar si ya hay socio */}
        {canClose && (
          <div className="px-6 pb-6">
            <button
              onClick={onClose}
              className="w-full py-3 rounded-xl text-cafe-600 text-sm font-medium
                         border-2 border-cafe-200 hover:border-cafe-400 transition-colors"
            >
              Cancelar
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
