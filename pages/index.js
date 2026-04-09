import { useState, useEffect } from 'react';
import Head from 'next/head';
import Header from '../components/Header';
import SetupModal from '../components/SetupModal';
import WeekForm from '../components/WeekForm';

export default function Home() {
  const [socio, setSocio] = useState(null);
  const [showSetup, setShowSetup] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const saved = localStorage.getItem('cubetas_socio');
    if (saved) {
      setSocio(saved);
    } else {
      setShowSetup(true);
    }
  }, []);

  function handleSetupSave(nombre) {
    localStorage.setItem('cubetas_socio', nombre);
    setSocio(nombre);
    setShowSetup(false);
  }

  function handleChangeSocio() {
    setShowSetup(true);
  }

  if (!mounted) return null;

  return (
    <>
      <Head>
        <title>Cubetas - Don Cipriano</title>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1" />
      </Head>

      <div className="min-h-screen bg-crema-200 pb-10">
        <Header socio={socio} onChangeSocio={handleChangeSocio} />
        <main className="max-w-lg mx-auto px-4 pt-4">
          {socio && <WeekForm socio={socio} />}
        </main>
      </div>

      {showSetup && (
        <SetupModal
          currentSocio={socio}
          onSave={handleSetupSave}
          canClose={!!socio}
          onClose={() => setShowSetup(false)}
        />
      )}
    </>
  );
}
