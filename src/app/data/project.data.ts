import { Project } from '../core/models/project.model';

export const PROJECT_DATA: Project[] = [
  {
    title:        'InstaBuild360',
    imageUrl:     'assets/projects/instabuild360.svg',
    imageAlt:     'InstaBuild360 architecture diagram showing Angular 17 client, FastAPI WebSocket voice pipeline, LangChain agent, Redis cache, and Python calculation engine.',
    whatItDoes:   'AI-powered 3D metal building configurator with a LangChain ReAct agent and real-time WebSocket voice assistant.',
    theHardPart:  'Keeping voice interactions responsive while running deterministic Python structural calculations behind LLM tool calls.',
    whatHappened: 'Shipped on Azure with Redis and LRU multi-layer caching plus asyncio.gather parallelization to cut sequential LLM latency.',
    linkLabel:    'Request architecture walkthrough',
    linkUrl:      'mailto:hardik.khandala22@gmail.com?subject=InstaBuild360%20Walkthrough',
    isExternal:   false,
  },
  {
    title:        'Attendance System',
    imageUrl:     'assets/projects/attendance-system.svg',
    imageAlt:     'Attendance System pipeline showing live frame capture, Face++ identity matching at 98 percent confidence, and Django PostgreSQL logging.',
    whatItDoes:   'Automated student attendance platform using facial recognition and a Django management portal.',
    theHardPart:  'Verifying student identities reliably in real time while preventing proxy attendance check-ins.',
    whatHappened: 'Integrated the Face++ API with PostgreSQL logging, reaching 98% recognition accuracy across test runs.',
    linkLabel:    'View repository on GitHub',
    linkUrl:      'https://github.com/hardik-khandala/Attendance-System',
    isExternal:   true,
  },
  {
    title:        'Hand Gesture Detection',
    imageUrl:     'assets/projects/hand-gesture.svg',
    imageAlt:     'Hand Gesture Detection diagram showing a 21-point MediaPipe hand landmark graph feeding into an OpenCV and TensorFlow classifier.',
    whatItDoes:   'Real-time hand gesture recognition pipeline built with OpenCV, MediaPipe, and TensorFlow.',
    theHardPart:  'Classifying continuous webcam hand movements with low enough latency for live interaction.',
    whatHappened: 'Trained a TensorFlow classifier on MediaPipe hand landmarks for smooth real-time gesture detection.',
    linkLabel:    'View repository on GitHub',
    linkUrl:      'https://github.com/hardik-khandala/Hand-Gesture-detection',
    isExternal:   true,
  },
];
