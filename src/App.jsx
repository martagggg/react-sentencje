import ListaSentencji from './ListaSentencji.jsx';
import Formularz from './Formularz.jsx';
import { useEffect, useState } from 'react';
import SentencjaChwili from './SentencjaChwili.jsx';
import { Link, Route, Routes } from 'react-router';
import { MotywContext } from './MotywContext.js';
import Szczegoly from './Szczegoly.jsx';

function App() {

  const [lista, setLista] = useState([]);
  const [status, setStatus] = useState('wczytywanie');
  const [motyw, setMotyw] = useState('jasny');

  useEffect(() => {
    let ignoruj = false;

    async function wczytaj() {
      try {
      const odpowiedz = await fetch('/sentencje.json');
      const dane = await odpowiedz.json();
      if (!ignoruj) {
        setLista(dane);
        setStatus('gotowe');
      }
    } catch (blad) {
      console.error(blad);
      if (!ignoruj) {
        setStatus('blad');
     }
    }
  }
  wczytaj();

  return () => {
    ignoruj = true;
    };
  }, []);

  function zmienMotyw() {
    setMotyw(motyw === 'jasny' ? 'ciemny' : 'jasny');
  }

  function dodaj(tekst) {
    const nowa = { id: Date.now(), tekst: tekst };
    setLista([nowa, ...lista]);
  }

  return (
    <main>
      <h1>Sentencje</h1>
      <nav>
        <Link to="/">Sentencje</Link>
        <Link to="/dodaj">Dodaj</Link>
        <Link to="/chwila">Sentencja chwili</Link>
      </nav>
      <button onClick={zmienMotyw}>Motyw: {motyw}</button>
      {status === 'wczytywanie' && <p>Wczytywanie…</p>}
      {status === 'blad' && <p className="blad">Nie udało się wczytać sentencji.</p>}
      <MotywContext value={motyw}>
        {status === 'gotowe' && (
          <Routes>
            <Route path="/" element={<ListaSentencji lista={lista} />} />
            <Route path="/dodaj" element={<Formularz onDodaj={dodaj} />} />
            <Route path="/chwila" element={<SentencjaChwili lista={lista} />} />
            <Route path="/sentencja/:id" element={<Szczegoly lista={lista} />} />
          </Routes>
       )}
      </MotywContext>
    </main>
  );
}

export default App;