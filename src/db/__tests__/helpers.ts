import type {
  AppointmentExamInput,
  DailyLogInput,
  DiseasePeriodInput,
  MealLogInput,
  MedicationInput,
} from "@/types/domain";

export function makeDailyLog(overrides: Partial<DailyLogInput> = {}): DailyLogInput {
  return {
    date: "2026-12-01",
    bristolScale: 4,
    bowelMovements: 2,
    urgency: false,
    blood: 0,
    mucus: false,
    abdominalPain: 2,
    fatigue: 2,
    stress: 2,
    menstruating: false,
    notes: "",
    ...overrides,
  };
}

export function makeMealLog(overrides: Partial<MealLogInput> = {}): MealLogInput {
  return {
    dateTime: "2026-12-01T12:30:00",
    mealType: "almoco",
    description: "Arroz e feijão",
    triggerTags: ["Fibra alta"],
    notes: "",
    ...overrides,
  };
}

export function makePeriod(overrides: Partial<DiseasePeriodInput> = {}): DiseasePeriodInput {
  return {
    status: "crise",
    startDate: "2026-12-01",
    endDate: null,
    notes: "",
    ...overrides,
  };
}

export function makeMedication(overrides: Partial<MedicationInput> = {}): MedicationInput {
  return {
    name: "Mesalazina",
    dosage: "1g",
    frequency: "1x ao dia",
    active: true,
    startDate: "2026-12-01",
    endDate: null,
    notes: "",
    ...overrides,
  };
}

export function makeAppointment(overrides: Partial<AppointmentExamInput> = {}): AppointmentExamInput {
  return {
    type: "consulta",
    date: "2026-12-01",
    title: "Consulta Gastro",
    summary: "Manter medicação",
    notes: "",
    ...overrides,
  };
}
