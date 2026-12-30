import { beforeEach, describe, expect, it } from "vitest";
import { resetDbForTests } from "@/db/client";
import {
  createDiseasePeriod,
  deleteDiseasePeriod,
  getCurrentDiseasePeriod,
  listDiseasePeriods,
  updateDiseasePeriod,
} from "@/db/repositories/periodsRepo";
import {
  createMedication,
  deleteMedication,
  listMedications,
  updateMedication,
} from "@/db/repositories/medicationsRepo";
import { makeMedication, makePeriod } from "./helpers";

beforeEach(async () => {
  await resetDbForTests();
});

describe("periodsRepo", () => {
  it("cria crise ativa, encerra e cria remissão, mantendo histórico e exclusão", async () => {
    const crisis = await createDiseasePeriod(makePeriod({ status: "crise", startDate: "2026-11-20" }));
    expect((await getCurrentDiseasePeriod())?.id).toBe(crisis.id);
    expect((await getCurrentDiseasePeriod())?.status).toBe("crise");

    await updateDiseasePeriod(crisis.id as number, makePeriod({
      status: "crise",
      startDate: "2026-11-20",
      endDate: "2026-12-01",
      notes: "Crise encerrada",
    }));
    const remission = await createDiseasePeriod(makePeriod({
      status: "remissao",
      startDate: "2026-12-02",
      notes: "Sem sintomas",
    }));

    const current = await getCurrentDiseasePeriod();
    expect(current?.id).toBe(remission.id);
    expect(current?.status).toBe("remissao");

    const history = await listDiseasePeriods();
    expect(history.map((period) => period.status)).toEqual(["remissao", "crise"]);
    expect(history[1].endDate).toBe("2026-12-01");

    await deleteDiseasePeriod(crisis.id as number);
    expect(await listDiseasePeriods()).toHaveLength(1);
    expect((await getCurrentDiseasePeriod())?.status).toBe("remissao");
  });
});

describe("medicationsRepo", () => {
  it("cria ativa, alterna para finalizada/inativa, lista e exclui", async () => {
    const created = await createMedication(makeMedication());
    expect(created.active).toBe(true);

    const finished = await updateMedication(created.id as number, makeMedication({
      active: false,
      endDate: "2026-12-15",
    }));
    expect(finished.active).toBe(false);
    expect(finished.endDate).toBe("2026-12-15");

    const other = await createMedication(makeMedication({ name: "Azatioprina", active: true }));
    const list = await listMedications();
    expect(list.map((med) => med.name)).toEqual(["Azatioprina", "Mesalazina"]);
    expect(list[0].id).toBe(other.id);
    expect(list[1].active).toBe(false);

    await deleteMedication(created.id as number);
    expect(await listMedications()).toHaveLength(1);
    expect((await listMedications())[0].name).toBe("Azatioprina");
  });
});
