export type Project = {
  title: string;
  category: string;
  status: string;
  problem: string;
  contribution: string;
  evidence?: string;
  stack: string[];
  link?: string;
  linkLabel?: string;
};

export const profile = {
  name: 'Jean Gabriel Mpuhwezimana',
  title: 'Applied AI & Software Engineer',
  bio: 'I build AI and software systems that expand access to opportunity. My work connects practical engineering, machine learning and research with real-world needs in education, healthcare, agriculture and energy.',
  github: 'https://github.com/Gabriel-mdv',
  linkedin: 'https://www.linkedin.com/in/workwithgabby/',
  cv: `${import.meta.env.BASE_URL}files/jean_gabriel_mpuhwezimana_cv.pdf`,
  avatar: `${import.meta.env.BASE_URL}avatar.png`,
};

export const projects: Project[] = [
  { title: 'TEK Scholars', category: 'Education & workforce', status: 'Active platform · AI workflow in development', problem: 'Connect young people to skills development and employment opportunities.', contribution: 'Co-founder and CTO; lead architecture and product development. Design AI-assisted skills extraction, matching, personalized learning and assessments, with human review as a planned safeguard.', evidence: '60,000+ community reach; 80 course enrollments and 76 completions reported in November 2026. Community reach is not active AI product usage.', stack: ['Full-stack', 'Applied AI', 'System design', 'EdTech'] },
  { title: 'AGSP: Efficient Vision-Language Models', category: 'Efficient AI', status: 'Research · 2026', problem: 'Reduce computation without unnecessarily sacrificing cross-modal alignment.', contribution: 'Co-authored attention-guided structural pruning research investigating efficient vision-language models and alignment preservation.', evidence: 'Best Paper Award, Deep Learning Indaba 2026.', stack: ['PyTorch', 'Vision-language models', 'Model pruning'] },
  { title: 'Livestock AI', category: 'Agriculture', status: 'Research in progress', problem: 'Support smallholder farmers with accessible livestock measurement and identification tools.', contribution: 'Develop image preprocessing, computer vision models, evaluation and inference optimization pipelines for pig identification and weight estimation. Investigate generalization and mobile inference.', evidence: 'Earlier work reported approximately 90% detection accuracy and inference latency below 200 ms; current research focuses on evaluation and generalization.', stack: ['Python', 'Computer vision', 'Model evaluation', 'Mobile AI'] },
  { title: 'BiliTrack', category: 'Healthcare', status: 'Prototype · redesign', problem: 'Improve accessibility of neonatal bilirubin assessment in resource-constrained settings.', contribution: 'Developed a dual-wavelength optical sensing prototype and extended the design toward five-wavelength non-invasive sensing. Explore physics-informed estimation and lightweight embedded instrumentation.', evidence: 'Earlier prototype tested in a laboratory; the non-invasive redesign still requires clinical validation.', stack: ['Optical sensing', 'Embedded systems', 'BLE', 'Machine learning'] },
  { title: 'Crop Sell-Timing Advisor', category: 'Agriculture', status: 'Academic engineering project', problem: 'Help smallholder farmers reason about when to sell perishable crops.', contribution: 'Develop short-horizon price forecasts using historical Rwandan farmgate data, with persistence baselines and storage-cost considerations.', stack: ['XGBoost', 'Time-series features', 'Python'], link: 'https://github.com/Gabriel-mdv/sell-time-estimation-aisd', linkLabel: 'View project repository' },
  { title: 'Raman Spectra Robustness', category: 'Healthcare AI', status: 'Academic team research', problem: 'Understand whether AI-based bacterial identification remains robust under degraded spectral measurements.', contribution: 'Compared convolutional and attention-based models under noise, blur, calibration shift and reduced sampling; evaluated degradation-aware training.', evidence: 'Degradation-aware training improved degraded-spectrum accuracy by 18–33 percentage points in controlled project experiments.', stack: ['Deep learning', 'Spectroscopy', 'Robustness', 'Evaluation'] },
  { title: 'ITARA Energy Solutions', category: 'Energy access', status: 'Pilot', problem: 'Support access to affordable household solar electricity.', contribution: 'Contributed to modular solar systems, remote monitoring, operational data analysis and engineering development.', evidence: 'IEEE Smart Village Meet the Entrepreneur 2026 winner; initial systems piloted in Rwanda.', stack: ['IoT', 'Embedded systems', 'Remote monitoring'] },
  { title: 'Dual-arm Robot Recovery Supervisor', category: 'Robotics', status: 'Team engineering project', problem: 'Detect task failures and support robot recovery rather than repeating memorized trajectories.', contribution: 'Collaborated on intelligent supervision for dual-arm robot task execution and recovery.', stack: ['Robotics', 'System integration', 'Failure detection'] },
  { title: 'Operations Management System', category: 'Software engineering', status: 'Professional project', problem: 'Simplify stock management and operational reporting across locations.', contribution: 'Led a two-developer team delivering inventory analytics, automated reporting and real-time notifications for AGCERAMOZ in Mozambique.', evidence: 'Reported reduction of daily reporting from one hour to one automated action and a 20% reduction in inventory imbalances.', stack: ['React', 'Redux', 'PostgreSQL', 'Firebase', 'Docker'] },
  { title: 'DevPulse', category: 'Education', status: 'Software project', problem: 'Help trainers understand learner progress and learning gaps.', contribution: 'Developed reporting and learner analytics features, API workflows, tests and CI/CD.', stack: ['React', 'MongoDB', 'GraphQL', 'Testing'] },
];

export const experience = [
  { role: 'Co-founder & Chief Technology Officer', org: 'TEK Scholars · Kigali, Rwanda', period: 'Feb 2026 – Present', bullets: ['Lead system architecture, software development and AI integration for a workforce platform connecting youth to skills training and employment opportunities.', 'Design AI-assisted workflows for skills extraction, personalized learning and assessment.'] },
  { role: 'Research Assistant', org: 'Carnegie Mellon University Africa · Kigali, Rwanda', period: 'Jan 2026 – Present', bullets: ['Develop computer vision pipelines for livestock identification and weight estimation, focusing on model evaluation, generalization and smartphone inference.', 'Contribute to real-time machine-learning research for resource-constrained field applications.'] },
  { role: 'Project Manager & Hardware Engineer', org: 'Kagoma Tech · Kigali, Rwanda', period: 'Dec 2023 – Jul 2025', bullets: ['Led hardware and firmware development for an automated motorcycle driving-test system.', 'Coordinated technical training and mentored four undergraduate embedded-systems interns.'] },
  { role: 'Full Stack Developer', org: 'AGCERAMOZ · Maputo, Mozambique (Remote)', period: 'Feb 2022 – Aug 2023', bullets: ['Led development of inventory-management and automated-reporting software.', 'Implemented time-series forecasting and real-time Firebase alerts for operational monitoring.'] },
  { role: 'Robotics Teacher / Mentor', org: 'FIRST Global / Team Rwanda Robotics · Kigali, Rwanda', period: 'Jul 2023 – Present', bullets: ['Coach students in Java, camera-based object detection and autonomous navigation.', 'Mentored teams at FIRST Global Challenge events in Singapore, Greece and Panama.'] },
  { role: 'Backend Software Developer Intern', org: 'PositiveO · Lagos, Nigeria (Remote)', period: 'Dec 2021 – Feb 2022', bullets: ['Built Node.js/Express appointment-booking features and Firebase notifications for a mental-health platform.'] },
  { role: 'Full-Stack Developer Intern', org: 'Kagoma Tech / Andela · Kigali, Rwanda', period: 'Feb 2021 – Sep 2021', bullets: ['Implemented REST APIs and React components for DevPulse, an educational platform for learner-progress tracking.'] },
];

export const research = [
  { title: 'Attention-Guided Structural Pruning for Cross-Modal Alignment Preservation in Vision-Language Models', venue: 'Deep Learning Indaba · 2026', note: 'Best Paper Award', summary: 'Attention-guided pruning for efficient multimodal AI.' },
  { title: 'Predicting Child Stunting Risk Across Sub-Saharan Africa', venue: 'Deep Learning Indaba · 2026', note: 'Research contribution', summary: 'Machine learning for population-level child stunting risk prediction.' },
  { title: 'Robust Bacterial Identification from Raman Spectra on Cheaper Instruments: Training Matters More Than Architecture', venue: 'Academic team project · 2026', note: 'Project research', summary: 'Controlled robustness evaluation of ResNet and RamanConformer under spectral degradation.' },
  { title: 'Analysis of Log Normalization Strategies on MTTD and MTTR', venue: 'Research project · 2025–2026', note: 'Technical evaluation', summary: 'Compared rule-based and LLM-assisted log normalization for anomaly detection and operational monitoring.' },
];

export const awards = [
  { period: '2026', title: 'Deep Learning Indaba Best Paper Award', note: 'Recognition for AGSP research on efficient vision-language models.' },
  { period: '2026', title: 'IEEE Smart Village Meet the Entrepreneur winner', note: 'Recognition for ITARA modular solar energy solutions.' },
  { period: 'Scholarship', title: 'Mastercard Foundation Scholars Program', note: 'Scholarship recipient.' },
  { period: '2019', title: 'National best physics performer, Rwanda', note: 'National academic recognition.' },
];

export const skills = [
  { name: 'Applied AI & machine learning', items: ['Python', 'PyTorch', 'scikit-learn', 'XGBoost', 'OpenCV', 'NumPy', 'pandas', 'Model evaluation'] },
  { name: 'Software & data systems', items: ['TypeScript', 'JavaScript', 'Java', 'React', 'Node.js', 'Express', 'FastAPI', 'GraphQL', 'PostgreSQL', 'MongoDB', 'Firebase'] },
  { name: 'Engineering & deployment', items: ['Git', 'Docker', 'Linux', 'CI/CD', 'Automated testing', 'C/C++', 'Embedded systems', 'IoT'] },
];

export const education = [
  { degree: 'MS in Engineering Artificial Intelligence', org: 'Carnegie Mellon University Africa · Kigali, Rwanda', period: 'Aug 2025 – Expected May 2027' },
  { degree: 'BSc (Hons) in Electronics and Telecommunication Engineering', org: 'University of Rwanda · Kigali, Rwanda', period: 'Apr 2021 – Jul 2025' },
];

export const leadership = [
  { title: 'President, Research Club', org: 'Carnegie Mellon University Africa', period: 'Oct 2026 – Present' },
  { title: 'Robotics Mentor', org: 'FIRST Global / Team Rwanda Robotics', period: '2023 – Present' },
  { title: 'Co-founder & Treasurer, Music & Arts Club', org: 'Carnegie Mellon University Africa', period: '2026 – Present' },
  { title: 'Vice President, Giants Electronics Group', org: 'University of Rwanda', period: '2023 – 2024' },
];

export const languages = ['English · Advanced', 'French · Intermediate', 'Kinyarwanda · Advanced'];

// Compatibility adapter for legacy components retained in the repository during the migration.
type LegacyProject = { title: string; description: string; techStack: string; dataAnalytics?: string; tools?: string; skills?: string; tags: string[]; github?: string };

export const profileData = {
  personal: { name: profile.name, title: profile.title, bio: profile.bio, avatar: profile.avatar },
  contact: { email: '', linkedin: profile.linkedin, github: profile.github },
  cv: { filename: 'jean_gabriel_mpuhwezimana_cv.pdf', path: profile.cv },
  skills: skills.map((skill) => ({ category: skill.name, items: skill.items })),
  projects: projects.map((project): LegacyProject => ({ title: project.title, description: `${project.problem} ${project.contribution}`, techStack: project.stack.join(', '), tags: project.stack, github: project.link })),
  research: research.map((item) => ({ title: item.title, period: item.venue, highlights: [item.summary], pdfPath: item.title.startsWith('Analysis of Log Normalization') ? `${import.meta.env.BASE_URL}files/log_normalization_mttd_mttr.pdf` : undefined })),
  education: education.map((item) => ({ degree: item.degree, institution: item.org, location: 'Rwanda', period: item.period })),
  leadership: leadership.map((item) => ({ role: item.title, organization: item.org, period: item.period })),
};
