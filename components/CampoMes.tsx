"use client";

import { useState } from "react";

const MESES = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];

/** Anos oferecidos: de 2024 (início do histórico) até 2 anos à frente. */
function anos(extra: string[]): number[] {
  const fim = new Date().getFullYear() + 2;
  const lista = new Set<number>();
  for (let a = 2024; a <= fim; a++) lista.add(a);
  for (const c of extra) lista.add(Number(c.slice(0, 4)));
  return [...lista].sort((a, b) => a - b);
}

/** "2026-10" + 1 → "2026-11". */
function proximo(c: string): string {
  const [a, m] = c.split("-").map(Number);
  return m === 12 ? `${a + 1}-01` : `${a}-${String(m + 1).padStart(2, "0")}`;
}

/**
 * Escolha do mês com duas listas (mês e ano), sem teclado: no celular abre a roda de opções.
 * Com `varios`, aparece o botão "+ Adicionar outro mês" para lançar a mesma despesa em mais meses.
 * Envia um campo `name` com "AAAA-MM" para cada mês escolhido.
 */
export function CampoMes({ name, valor, varios = false }: { name: string; valor?: string; varios?: boolean }) {
  const inicial = valor && /^\d{4}-\d{2}$/.test(valor) ? valor : new Date().toISOString().slice(0, 7);
  const [lista, setLista] = useState<string[]>([inicial]);
  const listaAnos = anos(lista);

  const trocar = (i: number, c: string) => setLista((l) => l.map((x, j) => (j === i ? c : x)));

  return (
    <span style={{ display: "grid", gap: 8 }}>
      {lista.map((c, i) => {
        const [a, m] = c.split("-");
        return (
          <span key={i} style={{ display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center" }}>
            <input type="hidden" name={name} value={c} />
            <select aria-label="Mês" value={m} onChange={(e) => trocar(i, `${a}-${e.target.value}`)}
              style={{ flex: "3 1 120px", width: "auto", textTransform: "capitalize" }}>
              {MESES.map((nome, k) => (
                <option key={nome} value={String(k + 1).padStart(2, "0")}>{nome}</option>
              ))}
            </select>
            <select aria-label="Ano" value={a} onChange={(e) => trocar(i, `${e.target.value}-${m}`)} style={{ flex: "2 1 90px", width: "auto" }}>
              {listaAnos.map((ano) => <option key={ano} value={ano}>{ano}</option>)}
            </select>
            {varios && lista.length > 1 && (
              <button type="button" className="botao contorno" aria-label="Tirar este mês"
                onClick={() => setLista((l) => l.filter((_, j) => j !== i))}
                style={{ width: 48, padding: 0, minHeight: 48, flex: "none" }}>×</button>
            )}
          </span>
        );
      })}
      {varios && (
        <button type="button" className="botao contorno"
          onClick={() => setLista((l) => [...l, proximo(l.reduce((x, y) => (y > x ? y : x)))])}>
          + Adicionar outro mês
        </button>
      )}
      {varios && lista.length > 1 && (
        <span className="dica">A mesma despesa, com o valor inteiro, será lançada em cada mês escolhido.</span>
      )}
    </span>
  );
}
