import { useEffect, useState } from "react";
import { ConteudoTema } from "./Guia.tsx";
import { LATTES, LATTES_CHECKLIST, TEMAS } from "./data/guia.ts";

const CHAVE = "posguia:lattes";
const TOTAL = LATTES_CHECKLIST.reduce((n, g) => n + g.itens.length, 0);

function Checklist() {
  const [feitos, setFeitos] = useState<string[]>(() => {
    try {
      return JSON.parse(localStorage.getItem(CHAVE) || "[]");
    } catch {
      return [];
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem(CHAVE, JSON.stringify(feitos));
    } catch {
      /* armazenamento indisponível: segue sem salvar */
    }
  }, [feitos]);
  const marcar = (id: string) => setFeitos((f) => (f.includes(id) ? f.filter((x) => x !== id) : [...f, id]));
  const concluidos = LATTES_CHECKLIST.flatMap((g) => g.itens).filter((i) => feitos.includes(i.id)).length;

  return (
    <div className="lattes-check">
      <p>Marque o que já está pronto. O progresso fica salvo neste navegador.</p>
      <div className="lattes-progresso">
        <progress value={concluidos} max={TOTAL} aria-label="Progresso do checklist" />
        <span aria-live="polite">
          {concluidos} de {TOTAL} itens
        </span>
      </div>
      {LATTES_CHECKLIST.map((g) => (
        <fieldset key={g.grupo}>
          <legend>{g.grupo}</legend>
          {g.itens.map((i) => (
            <label key={i.id} className="lattes-item">
              <input type="checkbox" checked={feitos.includes(i.id)} onChange={() => marcar(i.id)} />
              <span>{i.texto}</span>
            </label>
          ))}
        </fieldset>
      ))}
      {feitos.length > 0 && (
        <button type="button" className="link-btn" onClick={() => setFeitos([])}>
          Limpar marcações
        </button>
      )}
    </div>
  );
}

/** Aba própria com dicas para montar o Currículo Lattes. */
export default function Lattes({ onAbrir }: { onAbrir: (slug: string) => void }) {
  const relacionados = LATTES.relacionados.map((r) => TEMAS.find((t) => t.slug === r)).filter(Boolean);
  return (
    <main className="page-content ajuda">
      <div className="page-hero compact">
        <div>
          <span className="section-kicker">{LATTES.chamada}</span>
          <h1>Dicas para montar o Currículo Lattes</h1>
          <p>{LATTES.resumo}</p>
          <p className="apoio-linha">
            <a className="more-btn apoio-btn" href="https://lattes.cnpq.br/" target="_blank" rel="noopener noreferrer">
              Abrir a Plataforma Lattes
            </a>
          </p>
        </div>
      </div>
      <ConteudoTema tema={LATTES} extra={<Checklist />} extraTitulo="Checklist antes de enviar" />
      <section className="ajuda-bloco" aria-labelledby="lattes-rel-t">
        <h2 id="lattes-rel-t">Leia também</h2>
        <div className="guia-cards">
          {relacionados.map(
            (r) =>
              r && (
                <button key={r.slug} type="button" className="guia-card" onClick={() => onAbrir(r.slug)}>
                  <strong>{r.titulo}</strong>
                  <span>{r.resumo}</span>
                </button>
              ),
          )}
        </div>
      </section>
    </main>
  );
}
