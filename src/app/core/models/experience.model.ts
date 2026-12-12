import { EmploymentType, WorkMode } from '../enums/experience.enum';

export type YearMonth = `${number}-${number}`;

export interface Role {
  title:       string;
  type:        EmploymentType;
  startDate:   YearMonth;
  endDate:     YearMonth | null;
  description: string[];
  skills?:     string[];
  promoted?:   boolean;
}

export interface Experience {
  company:  string;
  location: string;
  workMode: WorkMode;
  roles:    Role[];
}
