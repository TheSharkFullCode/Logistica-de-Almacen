// Pinta el texto de un bloque o item: «En corto» como lista, o el texto oficial en párrafos.
import estilos from './Bloque.module.css';
import ConSiglas from './ConSiglas';

export type Modo = 'corto' | 'oficial';

interface Props {
  modo: Modo;
  textoOficial: string[];
  enCorto: string[];
}

export default function Texto({ modo, textoOficial, enCorto }: Props) {
  const usarCorto = modo === 'corto' && enCorto.length > 0;
  if (usarCorto) {
    return (
      <ul className={estilos.enCorto}>
        {enCorto.map((linea, i) => <li key={`${i}-${linea}`}><ConSiglas texto={linea} /></li>)}
      </ul>
    );
  }
  return (
    <>
      {textoOficial.map((parrafo, i) => <p key={`${i}-${parrafo}`} className={estilos.oficial}><ConSiglas texto={parrafo} /></p>)}
    </>
  );
}
