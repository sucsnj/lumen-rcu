export type BristolScale = 1 | 2 | 3 | 4 | 5 | 6 | 7;
export type BloodLevel = 0 | 1 | 2 | 3;
export type Score0to10 = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;
export type PeriodStatus = "remissao" | "crise" | "observacao";
export type MealType = "cafe" | "almoco" | "jantar" | "lanche";
export type AppointmentType = "consulta" | "exame";

export interface DailyLog {
  id?: number;
  date: string; // ISO date YYYY-MM-DD
  bristolScale: BristolScale | null;
  bowelMovements: number;
  urgency: boolean;
  blood: BloodLevel;
  mucus: boolean;
  abdominalPain: Score0to10;
  fatigue: Score0to10;
  stress: Score0to10;
  menstruating: boolean;
  notes: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface DailyLogInput extends Omit<DailyLog, "id" | "createdAt" | "updatedAt"> {}

export interface MealLog {
  id?: number;
  dateTime: string; // ISO datetime
  mealType: MealType;
  description: string;
  triggerTags: string[];
  notes: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface MealLogInput extends Omit<MealLog, "id" | "createdAt" | "updatedAt"> {}

export interface DiseasePeriod {
  id?: number;
  status: PeriodStatus;
  startDate: string; // ISO date
  endDate: string | null; // ISO date
  notes: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface DiseasePeriodInput extends Omit<DiseasePeriod, "id" | "createdAt" | "updatedAt"> {}

export interface Medication {
  id?: number;
  name: string;
  dosage: string;
  frequency: string;
  active: boolean;
  startDate: string; // ISO date
  endDate: string | null; // ISO date
  notes: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface MedicationInput extends Omit<Medication, "id" | "createdAt" | "updatedAt"> {}

export interface AppointmentExam {
  id?: number;
  type: AppointmentType;
  date: string; // ISO date or datetime
  title: string;
  summary: string; // ex: calprotectina fecal, PCR, colonoscopia
  notes: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface AppointmentExamInput extends Omit<AppointmentExam, "id" | "createdAt" | "updatedAt"> {}
