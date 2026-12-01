import { test } from "node:test";
import assert from "node:assert/strict";
import { LATTES, LATTES_CHECKLIST, TEMAS } from "../src/data/guia.ts";
import type { Bloco, Tema } from "../src/data/guia.ts";

const todos: Tema[] = [...TEMAS, LATTES];

function textos(b: Bloco): string[] {
  if (b.tipo === "p") return [b.texto];
  if (b.tipo === "lista") return b.itens;
  if (b.tipo === "passos") return b.itens.flatMap((i) => [i.titulo, i.texto]);
  if (b.tipo === "aviso") return [b.titulo, b.texto];
  return [...b.cabecalho.filter((c, i) => i > 0 || c), ...b.linhas.flat()]; // a 1ª célula do cabeçalho pode ficar vazia (a página usa "Critério" para leitores de tela)
}

test("guia: endereços (slug) únicos e relacionados existentes", () => {
  const slugs = todos.map((t) => t.slug);
  assert.equal(new Set(slugs).size, slugs.length, "slug repetido");
  for (const t of todos) for (const r of t.relacionados) assert.ok(TEMAS.some((x) => x.slug === r), `${t.slug}: relacionado "${r}" não existe`);
});

test("guia: cada tema tem seções, blocos e textos preenchidos", () => {
  for (const t of todos) {
    assert.ok(t.titulo && t.resumo && t.chamada, `${t.slug}: faltam título, resumo ou chamada`);
    assert.match(t.atualizado, /^\d{4}-\d{2}-\d{2}$/, `${t.slug}: data de revisão inválida`);
    assert.ok(t.secoes.length >= 3, `${t.slug}: poucas seções`);
    const ids = new Set<string>();
    for (const s of t.secoes) {
      assert.ok(s.id && s.titulo && s.blocos.length, `${t.slug}/${s.id}: seção vazia`);
      assert.ok(!ids.has(s.id), `${t.slug}: seção "${s.id}" repetida`);
      ids.add(s.id);
      for (const b of s.blocos) for (const x of textos(b)) assert.ok(x.trim(), `${t.slug}/${s.id}: texto vazio`);
    }
  }
});

test("guia: negrito (**) sempre aberto e fechado", () => {
  for (const t of todos)
    for (const s of t.secoes)
      for (const b of s.blocos) for (const x of textos(b)) assert.equal((x.match(/\*\*/g) ?? []).length % 2, 0, `${t.slug}/${s.id}: ** sem par em "${x.slice(0, 50)}"`);
});

test("guia: tabelas com o mesmo número de colunas em todas as linhas", () => {
  for (const t of todos)
    for (const s of t.secoes)
      for (const b of s.blocos) if (b.tipo === "tabela") for (const l of b.linhas) assert.equal(l.length, b.cabecalho.length, `${t.slug}/${s.id}: linha "${l[0]}" com colunas a mais ou a menos`);
});

test("guia: fontes com https e sem repetição; botões de ação válidos", () => {
  for (const t of todos) {
    const urls = t.fontes.map((f) => f.url);
    assert.ok(urls.length > 0, `${t.slug}: sem fontes`);
    assert.equal(new Set(urls).size, urls.length, `${t.slug}: fonte repetida`);
    for (const f of t.fontes) assert.match(f.url, /^https:\/\//, `${t.slug}: link sem https`);
    for (const c of t.ctas ?? []) assert.ok(c.nivel ? "EBMD".includes(c.nivel) : ["programas", "lattes"].includes(c.destino ?? ""), `${t.slug}: botão "${c.rotulo}" inválido`);
  }
});

test("lattes: checklist com identificadores únicos", () => {
  const ids = LATTES_CHECKLIST.flatMap((g) => g.itens.map((i) => i.id));
  assert.equal(new Set(ids).size, ids.length);
  assert.ok(ids.length >= 10);
});
