import type { ReactNode } from "react";
import { LATTES, TEMAS, type Bloco, type Cta, type Tema } from "./data/guia.ts";
import { fmtDate } from "./lib/editais.ts";

/** Converte **trechos** em negrito. */
const rich = (t: string): ReactNode[] => t.split("**").map((parte, i) => (i % 2 ? <strong key={i}>{parte}</strong> : parte));
export const irPara = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });

function Blocos({ blocos }: { blocos: Bloco[] }) {
  return (
    <>
      {blocos.map((b, i) => {
        if (b.tipo === "p") return <p key={i}>{rich(b.texto)}</p>;
        if (b.tipo === "lista")
          return (
            <ul key={i} className="guia-lista">
              {b.itens.map((t) => (
                <li key={t}>{rich(t)}</li>
              ))}
            </ul>
          );
        if (b.tipo === "passos")
          return (
            <ol key={i} className="guia-passos">
              {b.itens.map((s) => (
                <li key={s.titulo}>
                  <strong>{s.titulo}</strong>
                  <span>{rich(s.texto)}</span>
                </li>
              ))}
            </ol>
          );
        if (b.tipo === "aviso")
          return (
            <aside key={i} className={`guia-aviso ${b.estilo ?? "atencao"}`} role="note">
              <strong>{b.titulo}</strong>
              <p>{rich(b.texto)}</p>
            </aside>
          );
        return (
          <div key={i} className="guia-tabela" tabIndex={0} role="region" aria-label="Tabela comparativa">
            <table>
              <thead>
                <tr>
                  {b.cabecalho.map((c, j) => (
                    <th key={j} scope="col">
                      {c || <span className="sr-only">Critério</span>}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {b.linhas.map((l) => (
                  <tr key={l[0]}>
                    {l.map((c, j) => (j === 0 ? <th key={j} scope="row">{c}</th> : <td key={j}>{rich(c)}</td>))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      })}
    </>
  );
}

/** Índice, seções e fontes de um tema (usado pelas páginas do guia e pela aba Lattes). */
export function ConteudoTema({ tema, extra, extraTitulo }: { tema: Tema; extra?: ReactNode; extraTitulo?: string }) {
  const id = (s: string) => `${tema.slug}-${s}`;
  return (
    <>
      <nav className="ajuda-nav" aria-label="Nesta página">
        {tema.secoes.map((s) => (
          <button key={s.id} type="button" className="quiz-opt" onClick={() => irPara(id(s.id))}>
            {s.titulo}
          </button>
        ))}
        {extra && extraTitulo && (
          <button type="button" className="quiz-opt" onClick={() => irPara(id("extra"))}>
            {extraTitulo}
          </button>
        )}
      </nav>
      {tema.secoes.map((s) => (
        <section key={s.id} id={id(s.id)} className="ajuda-bloco guia-secao" aria-labelledby={`${id(s.id)}-t`}>
          <h2 id={`${id(s.id)}-t`}>{s.titulo}</h2>
          <Blocos blocos={s.blocos} />
        </section>
      ))}
      {extra && (
        <section id={id("extra")} className="ajuda-bloco guia-secao" aria-labelledby={`${id("extra")}-t`}>
          <h2 id={`${id("extra")}-t`}>{extraTitulo}</h2>
          {extra}
        </section>
      )}
      <section className="ajuda-bloco" aria-labelledby={`${id("fontes")}-t`}>
        <h2 id={`${id("fontes")}-t`}>Fontes e referências</h2>
        <ul className="fontes">
          {tema.fontes.map((f) => (
            <li key={f.url}>
              <a href={f.url} target="_blank" rel="noopener noreferrer">
                {f.rotulo}
              </a>
            </li>
          ))}
        </ul>
        <p className="ajuda-nota">
          Conteúdo informativo, revisado em {fmtDate(tema.atualizado)}. As regras mudam e variam entre instituições: confirme sempre no edital, no regimento do programa e nos sites oficiais.
        </p>
      </section>
    </>
  );
}

type Navegacao = {
  onAbrir: (slug: string) => void;
  onVerCursos: (nivel: string) => void;
  onProgramas: () => void;
  onLattes: () => void;
};

/** Página própria de um tema do guia (Especialização, MBA, Mestrado, Doutorado, Aluno especial e créditos). */
export function GuiaTema({ slug, onVoltar, onAbrir, onVerCursos, onProgramas, onLattes }: { slug: string; onVoltar: () => void } & Navegacao) {
  const tema = TEMAS.find((t) => t.slug === slug);
  if (!tema) return null;
  const acionar = (c: Cta) => (c.nivel ? onVerCursos(c.nivel) : c.destino === "programas" ? onProgramas() : onLattes());
  const relacionados = tema.relacionados.map((r) => TEMAS.find((t) => t.slug === r)).filter(Boolean) as Tema[];
  return (
    <main className="page-content ajuda guia-pagina">
      <button type="button" className="link-btn guia-voltar" onClick={onVoltar}>
        ← Voltar ao Guia de escolha
      </button>
      <div className="page-hero compact">
        <div>
          <span className="section-kicker">{tema.chamada}</span>
          <h1>{tema.titulo}</h1>
          <p>{tema.resumo}</p>
          {tema.ctas && (
            <p className="apoio-linha">
              {tema.ctas.map((c, i) => (
                <button key={c.rotulo} type="button" className={i === 0 ? "more-btn" : "quiz-opt"} onClick={() => acionar(c)}>
                  {c.rotulo}
                </button>
              ))}
            </p>
          )}
        </div>
      </div>
      <ConteudoTema tema={tema} />
      <section className="ajuda-bloco" aria-labelledby="guia-rel-t">
        <h2 id="guia-rel-t">Continue lendo</h2>
        <div className="guia-cards">
          {relacionados.map((r) => (
            <button key={r.slug} type="button" className="guia-card" onClick={() => onAbrir(r.slug)}>
              <strong>{r.titulo}</strong>
              <span>{r.resumo}</span>
            </button>
          ))}
          <button type="button" className="guia-card" onClick={onLattes}>
            <strong>Currículo Lattes</strong>
            <span>{LATTES.resumo}</span>
          </button>
        </div>
      </section>
    </main>
  );
}

/** Cartões que levam às páginas detalhadas, exibidos na aba Guia de escolha. */
export function GuiaHub({ onAbrir, onLattes }: { onAbrir: (slug: string) => void; onLattes: () => void }) {
  return (
    <section className="guia-hub" aria-labelledby="guia-hub-t">
      <h2 id="guia-hub-t">Guias detalhados</h2>
      <p>Uma página para cada caminho, com regras, etapas e cuidados.</p>
      <div className="guia-cards">
        {TEMAS.map((t) => (
          <button key={t.slug} type="button" className="guia-card" onClick={() => onAbrir(t.slug)}>
            <small>{t.chamada}</small>
            <strong>{t.titulo}</strong>
            <span>{t.resumo}</span>
            <em>Ler guia →</em>
          </button>
        ))}
        <button type="button" className="guia-card" onClick={onLattes}>
          <small>{LATTES.chamada}</small>
          <strong>{LATTES.titulo}</strong>
          <span>{LATTES.resumo}</span>
          <em>Ver dicas →</em>
        </button>
      </div>
    </section>
  );
}
