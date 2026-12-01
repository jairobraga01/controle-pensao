import { describe, expect, test } from "vitest";
import { lerMes, lerMeses, mesParaTela } from "./mes";

describe("lerMes", () => {
  test("aceita mês/ano e ano-mês", () => {
    expect(lerMes("10/2024")).toBe("2024-10");
    expect(lerMes(" 1/2025 ")).toBe("2025-01");
    expect(lerMes("2024-10")).toBe("2024-10");
  });
  test("recusa o que não é mês", () => {
    expect(lerMes("")).toBeNull();
    expect(lerMes("13/2024")).toBeNull();
    expect(lerMes("outubro")).toBeNull();
  });
  test("mostra como mês/ano", () => {
    expect(mesParaTela("2024-10")).toBe("10/2024");
  });
});

describe("lerMeses", () => {
  test("junta vários meses, sem repetir e em ordem", () => {
    expect(lerMeses(["2026-12", "10/2026", "2026-10"])).toEqual(["2026-10", "2026-12"]);
  });
  test("recusa lista vazia ou com mês inválido", () => {
    expect(lerMeses([])).toBeNull();
    expect(lerMeses(["2026-10", "13/2026"])).toBeNull();
  });
});
