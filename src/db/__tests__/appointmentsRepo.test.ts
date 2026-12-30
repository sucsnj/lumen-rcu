import { beforeEach, describe, expect, it } from "vitest";
import { resetDbForTests } from "@/db/client";
import {
  createAppointmentExam,
  deleteAppointmentExam,
  listAppointmentsExams,
  updateAppointmentExam,
} from "@/db/repositories/appointmentsRepo";
import { makeAppointment } from "./helpers";

beforeEach(async () => {
  await resetDbForTests();
});

describe("appointmentsRepo", () => {
  it("cria consulta e exame, atualiza, lista ordenado e exclui", async () => {
    const consulta = await createAppointmentExam(makeAppointment({
      type: "consulta",
      date: "2026-12-01",
      title: "Consulta Gastro",
    }));
    const exame = await createAppointmentExam(makeAppointment({
      type: "exame",
      date: "2026-12-10",
      title: "Calprotectina Fecal",
      summary: "350 ug/g",
    }));

    await updateAppointmentExam(consulta.id as number, makeAppointment({
      type: "consulta",
      date: "2026-12-01",
      title: "Consulta Gastro",
      summary: "Manter mesalazina",
    }));

    const list = await listAppointmentsExams();
    expect(list.map((item) => item.title)).toEqual(["Calprotectina Fecal", "Consulta Gastro"]);
    expect(list[0].type).toBe("exame");
    expect(list[0].summary).toBe("350 ug/g");
    expect(list[1].summary).toBe("Manter mesalazina");

    await deleteAppointmentExam(exame.id as number);
    expect(await listAppointmentsExams()).toHaveLength(1);
    expect((await listAppointmentsExams())[0].title).toBe("Consulta Gastro");
  });
});
