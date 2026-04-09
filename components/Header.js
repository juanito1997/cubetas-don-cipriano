import Image from 'next/image';

export default function Header({ socio, onChangeSocio }) {
  return (
    <header className="bg-cafe-800 text-crema-100 shadow-lg">
      <div className="max-w-lg mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo + título */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 relative rounded-full overflow-hidden bg-crema-200 flex-shrink-0">
            <Image
              src="/img/logo.png"
              alt="Don Cipriano"
              fill
              style={{ objectFit: 'cover' }}
              priority
            />
          </div>
          <div>
            <p className="text-xs text-cafe-300 leading-none uppercase tracking-widest">
              Don Cipriano
            </p>
            <h1 className="text-base font-bold leading-tight">
              Control de Cubetas
            </h1>
          </div>
        </div>

        {/* Socio + engranaje */}
        <button
          onClick={onChangeSocio}
          className="flex items-center gap-2 bg-cafe-700 hover:bg-cafe-600 active:bg-cafe-900
                     rounded-xl px-3 py-2 transition-colors"
          title="Cambiar usuario"
        >
          <span className="text-crema-200 text-sm font-medium">
            {socio || '...'}
          </span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-4 h-4 text-cafe-300"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
            <circle cx="12" cy="12" r="3" />
          </svg>
        </button>
      </div>
    </header>
  );
}
