// Public portfolio. Leave unverified URLs and the public email empty to hide them.
export default {
  name: 'Rithwik VN',
  role: 'Aspiring Machine Learning Engineer',
  school: 'Amrita Vishwa Vidyapeetham',
  year: 'Class of 2029',
  bio: 'I’m a second-year Computer Science and Engineering student at Amrita Vishwa Vidyapeetham. I build tools for everyday problems and work with faculty on research.',
  goal: 'I want to build machine learning systems and explore where quantum computing can help solve ML problems.',
  experience: ['Class placement coordinator', 'Research and hackathon team lead'],
  otherHackathons: ['Smart India Hackathon (2025 & 2026)', 'GHCI (2026)', 'Atlassian Hackathon', 'RACI Hackathon'],
  projects: [
    {
      id: 'aum-sync', title: 'Software projects', category: 'Independent work',
      entries: [
        {
          id: 'commitcheck', title: 'CommitCheck', status: 'In development',
          summary: 'I’m building a tool to flag gaps between a commit message and the code it describes. The backend can already queue jobs and store their results.',
          focus: 'AI-powered commit intelligence · Software engineering',
          notes: [
            ['Implemented', 'I set up the repository and backend architecture, including persistent storage and asynchronous job processing. I also collected four candidate datasets.'],
            ['How the check would work', 'The system would compare the developer’s stated intent with the lines added or removed. For example, if a message says “Update documentation” but the commit also changes login logic, the reviewer would see which edits the message left out.'],
            ['Data preparation plan', 'I outlined how to clean and deduplicate examples, filter out unsuitable records, standardize their format and split the data before formatting examples for instruction tuning.'],
            ['Under consideration', 'I’m exploring local inference and fine-tuning, including Qwen, and a possible connection to autonomous maintenance agents. I haven’t selected a final model.'],
            ['Next milestone', 'Audit the datasets, preprocess the examples and choose a training strategy.'],
            ['Technology stack', 'Python, FastAPI, PostgreSQL, Redis, Celery, Next.js and Docker.']
          ]
        },
        {
          id: 'aum-sync', title: 'AUM SYNC', status: 'Built for personal use',
          summary: 'AUM SYNC downloads my marks from the university portal and converts them to the grading scale. I can check both scores side by side after each assessment.',
          focus: 'Academic automation',
          notes: [
            ['Why I built it', 'Each assessment can have a different maximum score. I wanted to check what each mark meant on the grading scale without repeating the arithmetic every time results came out.'],
            ['How I use it', 'The app retrieves my marks and keeps the original score visible alongside the converted value. That lets me trace a conversion back to the mark the university recorded.'],
            ['Example conversion', 'If an assessment worth 50 marks carries 20 points toward a grade, a score of 40 out of 50 converts to 16 out of 20. This example uses illustrative marks.']
          ]
        },
        {
          id: 'depthwizard', title: 'DepthWizard', status: 'Exploratory',
          summary: 'I’m exploring how to estimate which parts of a photograph are closer to the camera using a single image. The goal is a map of relative depth.',
          focus: 'Computer vision',
          notes: [
            ['Computer vision question', 'When one object blocks part of another, the overlap gives a clue about which is closer. I’m interested in how these clues combine with perspective and apparent size across a scene.'],
            ['What the output would show', 'A depth map would assign a relative depth to each pixel. In a street photograph, it could separate a nearby parked car from buildings farther down the road.'],
            ['Open challenge', 'A small nearby object can look the same size as a large distant one. Estimating their order is a different task from measuring their distances in metres.']
          ]
        }
      ]
    },
    {
      id: 'hackathons', title: 'Hackathons', category: 'Team projects',
      entries: [
        {
          id: 'nightops', title: 'NightOps', status: 'In development',
          event: 'Night Shift 2026',
          summary: 'A proposed maintenance workflow where software agents investigate issues, suggest repairs and verify changes independently.',
          focus: 'Autonomous software maintenance · Night Shift 2026 · WeMakeDevs, Sonar and Future AGI',
          source: 'https://github.com/rit894/Night_Shift',
          notes: [
            ['Architecture defined', 'The Planner and Worker agents have separate responsibilities. The implementation plan specifies real model inference, handoffs between agents and reports backed by execution evidence.'],
            ['Reliability requirements', 'The design calls for persistent checkpoints, recovery after a restart and safeguards against duplicate execution. Six hours of unattended operation is a target.'],
            ['Phase 1 milestone', 'Demonstrate a successful handoff between real agents and retain an execution record that survives a restart.'],
            ['Planned stack', 'TypeScript, Node.js, Omega, Tirion and large language models. SonarQube is planned for independent code quality checks.']
          ]
        },
        {
          id: 'warmroute', title: 'WarmRoute', status: 'Participation certificate received',
          event: 'AWS Winter Hacks 2026',
          summary: 'Winter relief logistics for coordinating donations, volunteers and shelter supplies as demand changes.',
          focus: 'Intelligent winter relief coordination · AWS Winter Hacks 2026 · WeMakeDevs and AWS Builder Center',
          source: 'https://github.com/rit894/WinterHacks_AWS_2026_Hacakthon',
          notes: [
            ['Event status', 'I received the official participation certificate. Final selection remains unconfirmed.'],
            ['My contribution', 'I worked on backend architecture, cloud infrastructure planning, database operations, security and testing. I reviewed GitHub branches and helped resolve integration issues.'],
            ['Implemented and tested', 'The team built inventory management and protection against concurrent claims. The backend uses transactions, version checks and idempotent operations to prevent conflicting or repeated updates. We tested backend behavior and allocation logic.'],
            ['Workflow design', 'For the Blanket Run challenge, we defined roles for coordinators, volunteers and shelter managers. The allocation and redistribution design accounts for changes in demand, partial deliveries, delivery verification and inventory reconciliation.'],
            ['Technology and plans', 'The stack includes TypeScript, Python, React and REST APIs. The AWS infrastructure plan covers DynamoDB, Lambda and API Gateway. An immersive 3D interface is planned.']
          ]
        }
      ]
    },
    {
      id: 'refix', title: 'Proposals', category: 'Hackathon projects',
      entries: [
        {
          id: 'refix', title: 'ReFix', status: 'Proposal submitted',
          event: 'BUILD2036 by Hack2Skill',
          summary: 'A civic monitoring proposal to flag recurring potholes by matching citizen reports to earlier repairs.',
          focus: 'Civic repair intelligence · BUILD2036 by Hack2Skill',
          notes: [
            ['Submission status', 'The proposal was under evaluation at the last check. Results are pending.'],
            ['Proposed workflow', 'Use geolocation to associate a new complaint with prior road defects, photographs, repair records and work orders. A human reviewer would verify a possible recurrence before it is treated as a repeat defect.'],
            ['Contractor accountability', 'The proposed decision support view would show the responsible contractor and applicable defect liability period alongside the repair history.']
          ]
        },
        {
          id: 'wattwise', title: 'WattWise', status: 'Priority proposal',
          summary: 'A plan to flag unusual electricity use in institutions and businesses and estimate potentially avoidable costs.',
          focus: 'Intelligent energy optimization · Sustainable Business · SDG 8 and SDG 12',
          notes: [
            ['Completed', 'I documented the problem and feasibility assessment and designed a time-series forecasting and anomaly detection pipeline.'],
            ['Proposed evaluation', 'The system would use unusual consumption patterns to recommend operational changes. I plan to replay historical data and compare predictions with baselines using quantitative measures.'],
            ['Next milestone', 'Inspect Building Data Genome 2 as a candidate dataset, validate feasibility and build a prototype.'],
            ['Proposed stack', 'Python, scikit-learn, XGBoost, FastAPI and Next.js.']
          ]
        },
        {
          id: 'platewise', title: 'PlateWise', status: 'Shortlisted alternative proposal',
          summary: 'A meal planning proposal for institutional kitchens that balances food waste, preparation costs and shortages.',
          focus: 'Intelligent food waste prevention · Sustainable Business',
          notes: [
            ['Completed', 'I documented the overproduction problem in university dining halls and identified potential dining datasets.'],
            ['Proposed method', 'Forecast meal demand, then use constrained optimization to adjust preparation quantities and schedule batches. Compare the recommendations with conventional kitchen planning.'],
            ['Next milestone', 'Await final problem selection and validate the candidate datasets.'],
            ['Proposed stack', 'Python, machine learning, Google OR-Tools, FastAPI and Next.js.']
          ]
        }
      ]
    }
  ],
  research: [
    {
      id: 'ev-detours', title: 'EV detour feasibility', status: 'Refining methodology and hypotheses',
      focus: 'Dr. Radhika N · Amrita Vishwa Vidyapeetham',
      summary: 'Can an electric vehicle finish a detour after a road closure with the battery energy it has left?',
      notes: [
        ['Working title', 'Disruption-Aware Uncertainty-Calibrated Deep Learning for Electric Vehicle Detour Feasibility Assessment'],
        ['Research so far', 'I narrowed the focus from charging demand and range forecasting to detours after disruptions. I reviewed 14 studies and identified limitations of fixed safety margins. My consolidated proposal documents the hypotheses, scope, experimental design, baselines and evaluation criteria.'],
        ['Proposed method', 'Estimate energy consumption and its uncertainty from route conditions. Compare usable battery energy against a route-specific margin, including when conditions differ from the training data.'],
        ['Objective', 'Reject fewer feasible detours while controlling the risk of approving a route the vehicle cannot complete.'],
        ['Next milestone', 'Formalize the mathematical problem, prepare the datasets and implement the experiments.']
      ]
    },
    {
      id: 'video-deepfakes', title: 'Live video call deepfake detection', status: 'Formulating the research problem',
      focus: 'Dr. Harini · Multimodal AI and cybersecurity',
      summary: 'Can timing information at the receiving device help distinguish manipulation from genuine audio and video delays?',
      notes: [
        ['Research question', 'At comparable deepfake detection rates, would receiver-side timing information reduce false alarms compared with using audiovisual inconsistencies alone?'],
        ['Proposed approach', 'Study speech, visual cues and their timing together using multimodal deep learning. The intended setting is real-time inference during a video call.'],
        ['Next milestone', 'Define the mathematical formulation, experimental design and dataset requirements.']
      ]
    },
    {
      id: 'quantum', title: 'Quantum computing', status: 'Early stage',
      focus: 'Dr. Rithwik',
      summary: 'I’m working with Dr. Rithwik to narrow down the research question.',
      notes: [['Current focus', 'Topic selection is still in progress.']]
    }
  ],
  skills: [
    { title: 'AI and machine learning', description: 'Artificial intelligence, machine learning and deep learning' },
    { title: 'Programming', description: 'Python, Java and C' },
    { title: 'Databases', description: 'SQL and SurrealDB' },
    { title: 'Web development', description: 'HTML and CSS' },
    { title: 'Embedded systems', description: 'Arduino and ESP32' }
  ],
  availability: 'Open to software engineering internships, computer vision research and systems collaborations.',
  email: '',
  contact: { GitHub: 'https://github.com/rit894', LinkedIn: '', Résumé: '' }
}

