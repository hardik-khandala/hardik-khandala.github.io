import { Component } from '@angular/core';
import { EXPERIENCE_DATA } from '../../data/experience.data';
import { PROJECT_DATA } from '../../data/project.data';
import { SKILLS_LIST, SKILLS_PROSE } from '../../data/about.data';
import { EmploymentType, WorkMode } from '../../core/enums/experience.enum';
import { companyRange, formatRange } from '../../core/utils/experience-date.util';

interface ExperienceRoleView {
  title: string;
  type: EmploymentType;
  rangeLabel: string;
  promotionNote?: string;
  bullets: string[];
}

interface ExperienceCompanyView {
  company: string;
  location: string;
  workMode: WorkMode;
  rangeLabel: string;
  roles: ExperienceRoleView[];
}

@Component({
  selector: 'app-workspace',
  imports: [],
  templateUrl: './workspace.html',
  styleUrl: './workspace.css',
})
export class Workspace {
  readonly companies: ExperienceCompanyView[] = EXPERIENCE_DATA.map((exp) => {
    const overall = companyRange(exp.roles);
    return {
      company: exp.company,
      location: exp.location,
      workMode: exp.workMode,
      rangeLabel: formatRange(overall.start, overall.end),
      roles: exp.roles.map((role) => ({
        title: role.title,
        type: role.type,
        rangeLabel: formatRange(role.startDate, role.endDate),
        promotionNote: role.promotionNote,
        bullets: role.description,
      })),
    };
  });

  readonly projects = PROJECT_DATA;
  readonly skillsProse = SKILLS_PROSE;
  readonly skillsLine = SKILLS_LIST.join(' · ');
}
