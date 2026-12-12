import { Experience } from '../core/models/experience.model';
import { EmploymentType, WorkMode } from '../core/enums/experience.enum';

export const EXPERIENCE_DATA: Experience[] = [
  {
    company:  'Stridely Solutions',
    location: 'Ahmedabad, India',
    workMode: WorkMode.OnSite,
    roles: [
      {
        title:       'Trainee Engineer',
        type:        EmploymentType.FullTime,
        startDate:   '2025-07',
        endDate:     '2026-06',
        promoted:    true,
        description: [
          'Built InstaBuild360, an AI-powered 3D metal building configurator with a LangChain ReAct agent system and FastAPI backend.',
          'Implemented a WebSocket voice pipeline with OpenAI Whisper STT, TTS-1, and VAD silence detection integrated into the Angular 17 frontend.',
          'Reduced sequential agent latency using asyncio.gather parallelization and two-layer Redis plus LRU caching.',
        ],
      },
      {
        title:       'Trainee',
        type:        EmploymentType.Internship,
        startDate:   '2025-05',
        endDate:     '2025-07',
        description: [
          'Developed a Hiring Management System using Angular, .NET Core, and SQL Server to streamline recruitment tracking.',
        ],
      },
    ],
  },
  {
    company:  'Radixweb',
    location: 'Ahmedabad, India',
    workMode: WorkMode.OnSite,
    roles: [
      {
        title:       'Trainee Software Engineer',
        type:        EmploymentType.Apprenticeship,
        startDate:   '2024-09',
        endDate:     '2025-03',
        description: [
          'Designed and developed web applications using .NET Core, Angular, and MS SQL Server.',
          'Optimized REST API endpoints for full-stack product delivery.',
          'Participated in Agile sprints and code reviews to maintain consistent release quality.',
        ],
      },
    ],
  },
];
