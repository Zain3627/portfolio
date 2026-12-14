// All portfolio content lives here. Pages only render it.

import bankLogin from '../media/java_banking_system/login_page.jpg'
import bankOperations from '../media/java_banking_system/operations.jpg'
import chatFirstPage from '../media/chatroom/first_page.jpg'
import chatSendMessages from '../media/chatroom/send_messages.jpg'
import chatServerSide from '../media/chatroom/server_side.jpg'
import chatShareMedia from '../media/chatroom/share_media.jpg'
import chatUsersJoining from '../media/chatroom/users_are_joining.jpg'
import faceMainMenu from '../media/facial_recognition_system/main_menu.jpg'
import faceRegister from '../media/facial_recognition_system/register_users_page.jpg'
import faceTest from '../media/facial_recognition_system/test_recognition.jpg'
import fplMainMenu from '../media/fpl_vision/main_menu.jpg'
import fplNewFeatures from '../media/fpl_vision/new_features_in_main_menu.jpg'
import fplPoints from '../media/fpl_vision/points_predictions.jpg'
import fplStats from '../media/fpl_vision/stats_preview.jpg'
import plPipelines from '../media/pl_predictor/pipelines.jpg'
import plPipelines2 from '../media/pl_predictor/pipelines2.jpg'
import plPipelines3 from '../media/pl_predictor/pipelines3.jpg'
import plPredictionPage from '../media/pl_predictor/prediction_page.jpg'
import awsLogo from '../media/aws-cloud-club-core-team.png'
import cpcLogo from '../media/cpc-club.png'
import gharbiyaLogo from '../media/gharbiya-logo.png'
import aastmtLogo from '../media/aastmt-logo.png'
import ragArchitecture from '../media/rag_chatbot/RAG_summary_pipeline.png'
import ragChatWindow from '../media/rag_chatbot/chat_window.png'
import ragIntegration from '../media/rag_chatbot/chat_integration.png'
import whoSummary from '../media/who_covid/summary.png'
import carAtRest from '../media/car/car_at_rest.png'
import carPoints from '../media/car/points.jpeg'
import carSetsHeading from '../media/car/car_sets_heading.png'
import carReachesGoal from '../media/car/reaches_goal.png'
import awsWorkshopOne from '../media/aws/1.jpg'
import awsWorkshopTwo from '../media/aws/2.jpg'
import awsFeedback from '../media/aws/feedback.png'
import cpcTasks from '../media/cpc/1.png'
import cpcHackathonOne from '../media/cpc/2.jpg'
import cpcHackathonTwo from '../media/cpc/3.jpg'
import traditionalAugmentation from '../media/data_augmentation/traditional_augmentation.png'
import channelTransfer from '../media/data_augmentation/channel_transfer.png'
import bookstoreAdd from '../media/bookstore/1.png'
import bookstorePurchase from '../media/bookstore/2.png'
import bookstoreRemove from '../media/bookstore/3.png'
import shopProducts from '../media/ecommerce/1.png'
import shopCustomer from '../media/ecommerce/4.png'
import shopBalance from '../media/ecommerce/6.png'
import shopReceipt from '../media/ecommerce/9.png'
import mipsWaveform from '../media/mips/simulation_waveform.png'
import mipsRegfile from '../media/mips/register_file_simulation.png'
import mipsDataMemory from '../media/mips/data_memory_simulation.png'
import mipsControl from '../media/mips/control_unit.png'
import mipsAlu from '../media/mips/alu.png'
import posterSteel from '../media/capstones/poster_19202.jpg'
import posterHydro from '../media/capstones/poster_19323.jpg'
export { default as profilePhoto } from '../media/profile.jpg'

export const cvs = [
  {
    label: 'Research CV',
    description: 'Research interests, papers reviewed, and academic work',
    href: new URL('../media/cvs/research_zain_tamer.pdf', import.meta.url).href,
    file: 'Zain-Tamer-Research-CV.pdf',
  },
  {
    label: 'Technical CV',
    description: 'Machine learning engineering experience, projects, and skills',
    href: new URL('../media/cvs/Zain_Tamer_CV.pdf', import.meta.url).href,
    file: 'Zain-Tamer-Technical-CV.pdf',
  },
]
export const transcriptUrl = new URL('../media/transcript.pdf', import.meta.url).href

// ─── Shared types ────────────────────────────────────────────────────────────

export type Media = { src: string; label: string; fit?: 'cover' | 'contain' }
export type FileLink = { label: string; href: string }

// ─── Profile & contact ───────────────────────────────────────────────────────

export const profile = {
  name: 'Zain Tamer',
  fullName: 'Zain Tamer Zain ElAbdin Awad',
  headline: 'AI researcher and engineer, focused on NLP',
  statement: 'I take language models from paper to production, and check every claim on the way.',
  affiliation: 'B.Sc. Computer Engineering, AASTMT · graduating Jan 2027',
  location: 'Alexandria, Egypt',
  email: 'zaintamer10@gmail.com',
  phone: '+20 109 433 2424',
  phoneHref: 'tel:+201094332424',
}

export const onlineProfiles = [
  { label: 'GitHub', handle: 'Zain3627', href: 'https://github.com/Zain3627' },
  { label: 'LinkedIn', handle: 'zaintamer', href: 'https://linkedin.com/in/zaintamer' },
  { label: 'Codeforces', handle: 'Zain3627', href: 'https://codeforces.com/profile/Zain3627' },
  { label: 'Kaggle', handle: 'zaintamer', href: 'https://www.kaggle.com/zaintamer' },
  { label: 'Hugging Face', handle: 'Zain3627', href: 'https://huggingface.co/Zain3627' },
] as const

export const keyFacts = [
  { value: '3.98', label: 'CGPA out of 4.00' },
  { value: '2nd', label: 'in my Computer Engineering class' },
  { value: '7', label: 'AI papers reviewed in depth, in an ongoing open-source project', to: '/research' },
  { value: 'Specialist', label: 'on Codeforces, max rating 1448', to: '/honors' },
]

export type Interest = { title: string; text: string; evidence: { label: string; to: string }[] }

// A fixed set of research interests, each tied to work that already exists.
export const interests: Interest[] = [
  {
    title: 'How AI models represent what they learn',
    text: 'What neural networks encode inside, and where: neurons, directions, and embeddings. In language models, my current focus is how Arabic LLMs separate dialects from Modern Standard Arabic, and whether those representations can steer generation.',
    evidence: [
      { label: 'Arabic dialect steering review', to: '/research' },
      { label: 'VICReg review', to: '/research' },
    ],
  },
  {
    title: 'Arabic and its dialects',
    text: 'Arabic models default to Modern Standard Arabic, while people write in their dialects. As a native Egyptian Arabic speaker, I want models that understand and generate the Arabic people actually use.',
    evidence: [{ label: 'Arabic dialect steering review', to: '/research' }],
  },
  {
    title: 'Honest evaluation',
    text: 'Controlled comparisons, a test set touched once, and per-class metrics: measuring what a model really learned, and whether the data or the model sets the limit.',
    evidence: [
      { label: 'Caltech-101 study', to: '/research' },
      { label: 'Intent classifier', to: '/projects/ai-aided-ivr-routing-companion' },
    ],
  },
  {
    title: 'Efficient, deployable NLP',
    text: 'Small, fast language models that keep their quality: compact transformers, INT8 quantization, and retrieval that can be debugged.',
    evidence: [
      { label: 'ELECTRA-Small + INT8', to: '/projects/ai-aided-ivr-routing-companion' },
      { label: 'RAG chatbot', to: '/projects/rag-knowledge-base-chatbot' },
    ],
  },
]

export type Field = { title: string; icon: 'research' | 'nlp' | 'ml' | 'vision' | 'code'; text: string; highlight: string; work: { label: string; to: string }[] }

export const fields: Field[] = [
  {
    title: 'Research',
    icon: 'research',
    text: 'Critical paper reviews and controlled experiments, written up as reports.',
    highlight: '7 paper reviews · 2 written studies',
    work: [
      { label: 'Research Notes', to: '/research' },
      { label: 'Augmentation study', to: '/research' },
      { label: 'Selection algorithms', to: '/research' },
    ],
  },
  {
    title: 'Natural language processing',
    icon: 'nlp',
    text: 'Fine-tuned transformers and retrieval-augmented LLM applications.',
    highlight: '99.75% macro-F1 · 7.2 ms per message',
    work: [
      { label: 'IVR intent classifier', to: '/projects/ai-aided-ivr-routing-companion' },
      { label: 'RAG chatbot', to: '/projects/rag-knowledge-base-chatbot' },
    ],
  },
  {
    title: 'Machine learning & MLOps',
    icon: 'ml',
    text: 'Reproducible pipelines, experiment tracking, deployment, and monitored retraining.',
    highlight: 'Zindi: 15th of 2,000+',
    work: [
      { label: 'Premier League Predictor', to: '/projects/premier-league-predictor' },
      { label: 'FPL Vision', to: '/projects/fpl-vision' },
    ],
  },
  {
    title: 'Computer vision',
    icon: 'vision',
    text: 'Face recognition with embeddings, and image-classification experiments.',
    highlight: '98% recognition accuracy',
    work: [
      { label: 'Facial recognition', to: '/projects/facial-recognition-system' },
      { label: 'Caltech-101 study', to: '/research' },
    ],
  },
  {
    title: 'Software engineering',
    icon: 'code',
    text: 'Algorithms, concurrency, and backend services, sharpened by competitive programming.',
    highlight: 'Codeforces Specialist · ECPC finalist',
    work: [
      { label: 'LAN chat room', to: '/projects/lan-chat-room' },
      { label: 'Competitions', to: '/honors' },
    ],
  },
]
// ─── Education ───────────────────────────────────────────────────────────────

export type Education = {
  institution: string
  degree: string
  period: string
  logo: string
  highlights: string[]
  coursework?: string[]
  transcriptUrl?: string
  related?: { label: string; to: string }
}

export const education: Education[] = [
  {
    institution: 'Arab Academy for Science, Technology & Maritime Transport (AASTMT)',
    degree: 'B.Sc. in Computer Engineering',
    period: 'Sep 2022 – Jan 2027 (expected)',
    logo: aastmtLogo,
    highlights: [
      'CGPA 3.98 / 4.00, ranked 2nd in my class.',
      'Software engineering and AI projects with several teams.',
    ],
    coursework: [
      'Artificial Intelligence',
      'Probability & Statistical Analysis',
      'Data Analytics and Optimization',
      'Discrete Mathematics',
      'Data Structures & Algorithms',
      'Computing Algorithms',
      'Object-Oriented Programming',
      'Database Systems',
      'Distributed and Parallel Systems',
      'Embedded Systems Design',
      'Cyber Security',
      'Intro to Intelligent Human–Computer Interaction',
    ],
    transcriptUrl,
  },
  {
    institution: 'Gharbiya STEM High School',
    degree: 'STEM High School Diploma',
    period: 'Sep 2019 – Jul 2022',
    logo: gharbiyaLogo,
    related: { label: 'See my capstone projects and posters', to: '/projects#capstone' },
    highlights: [
      'Graduated 2nd in my school and 34th nationally.',
      'Completed three year-long interdisciplinary capstone projects, defended before university faculty.',
      'Three years at a selective boarding school, living away from home from age 15.',
    ],
  },
]

// ─── Skills ──────────────────────────────────────────────────────────────────

const skillIcons = import.meta.glob('../media/skills/*.{svg,png,jpg,jpeg,webp}', {
  eager: true,
  import: 'default',
}) as Record<string, string>

function icon(fileName: string): string | undefined {
  const wanted = fileName.toLowerCase()
  const match = Object.entries(skillIcons).find(([path]) => {
    const base = path.split('/').pop()!.replace(/\.[^.]+$/, '').toLowerCase()
    return base === wanted
  })
  return match?.[1]
}

export type Skill = { name: string; icon?: string }
const skill = (name: string, fileName = name): Skill => ({ name, icon: icon(fileName) })

export const skillGroups: { title: string; skills: Skill[] }[] = [
  {
    title: 'Programming',
    skills: [skill('Python'), skill('C++', 'Cplus-plus'), skill('C'), skill('C#', 'Csharp'), skill('Java'), skill('SQL'), skill('Bash')],
  },
  {
    title: 'Machine learning',
    skills: [skill('PyTorch'), skill('TensorFlow'), skill('Keras'), skill('scikit-learn'), skill('Hugging Face', 'hugging_face'), skill('OpenCV'), skill('LangChain')],
  },
  {
    title: 'Data analysis',
    skills: [skill('Pandas'), skill('NumPy'), skill('Matplotlib'), skill('Seaborn'), skill('Plotly')],
  },
  {
    title: 'Cloud & MLOps',
    skills: [skill('AWS'), skill('Azure'), skill('Docker'), skill('Kubernetes'), skill('MLflow'), skill('ZenML'), skill('GitHub Actions'), skill('FastAPI')],
  },
  {
    title: 'Systems & tools',
    skills: [skill('Linux'), skill('Git'), skill('GitHub'), skill('Apache Hadoop'), skill('Arduino'), skill('LaTeX')],
  },
]

// ─── Research ────────────────────────────────────────────────────────────────

const notesRepo = 'https://github.com/Zain3627/ai-research-summary'
const notesBlob = `${notesRepo}/blob/main`

export const researchNotes = {
  title: 'Research Notes: Understanding AI One Paper at a Time',
  date: 'Sep 2026 – present',
  status: 'Ongoing',
  role: 'Independent researcher and technical writer',
  abstract:
    'An open-source collection of in-depth reviews of the papers that shaped modern AI. Each review goes beyond the abstract: it breaks down the problem, the method, the evidence, the strengths and limitations, and what it would take to reproduce the results, and it ends with my own critical reading of the work.',
  contributions: [
    'Wrote every review in my own words, using one consistent structure so papers can be compared.',
    'Read results critically: checked which claims the experiments actually support, and which need further ablations.',
    'Added diagrams and figures that explain each architecture step by step.',
    'Chose papers that trace how language models developed, then extended the series to how Arabic LLMs represent dialects; reproducing selected experiments is the next stage.',
  ],
  reviewed: [
    { year: 2013, short: 'Word2Vec', area: 'NLP', title: 'Distributed Representations of Words and Phrases and their Compositionality', idea: 'Efficient word and phrase embeddings with negative sampling.', href: `${notesBlob}/papers/NLP/Word2Vec/Word2Vec.md` },
    { year: 2017, short: 'Transformer', area: 'Language models', title: 'Attention Is All You Need', idea: 'Replacing recurrence with multi-head self-attention.', href: `${notesBlob}/papers/LLM/attention%20is%20all%20you%20need/attention_is_all_you_need.md` },
    { year: 2017, short: 'Mixture-of-Experts', area: 'Language models', title: 'Outrageously Large Neural Networks: The Sparsely-Gated Mixture-of-Experts Layer', idea: 'Scaling capacity through sparse conditional computation.', href: `${notesBlob}/papers/LLM/MoE/MoE.md` },
    { year: 2018, short: 'BERT', area: 'Language models', title: 'BERT: Pre-training of Deep Bidirectional Transformers for Language Understanding', idea: 'Deep bidirectional pre-training with masked language modelling.', href: `${notesBlob}/papers/LLM/BERT/BERT.md` },
    { year: 2020, short: 'Conformer', area: 'Speech', title: 'Conformer: Convolution-augmented Transformer for Speech Recognition', idea: 'Attention for global context, convolution for local patterns.', href: `${notesBlob}/papers/Speach%20Recognition/Conformer/Conformer.md` },
    { year: 2021, short: 'VICReg', area: 'Representation learning', title: 'VICReg: Variance-Invariance-Covariance Regularization for Self-Supervised Learning', idea: 'Preventing embedding collapse with explicit variance and covariance terms.', href: `${notesBlob}/papers/Computer%20Vision/VICReg/VICReg.md` },
    { year: 2026, short: 'Arabic dialect steering', area: 'Interpretability', title: 'Can Dialects Be Steered Like Languages? Sparse Neurons and Distributed Directions in Arabic LLMs', idea: 'Dialects are encoded both in sparse neurons and in distributed directions that can steer generation.', href: `${notesBlob}/papers/LLM/Arabic%20Dialect%20Steering/Arabic%20Dialect%20Steering.md` },
  ],
  framework: ['Problem', 'Challenges', 'Method', 'Contributions', 'Results', 'Strengths', 'Limitations', 'Personal notes', 'Reproducibility'],
  openQuestion: {
    label: 'A question from my Mixture-of-Experts review',
    text: 'Are Mixture-of-Experts experts real specialists, or just learned partitions of the computation?',
    source: 'Read the review',
    href: `${notesBlob}/papers/LLM/MoE/MoE.md`,
  },
  links: [{ label: 'Repository', href: notesRepo }],
}

export const augmentationStudy = {
  title: 'An Experimental Analysis of Data Augmentation and Hyperparameter Tuning for Image Classification',
  date: 'Oct – Dec 2025',
  kind: 'Supervised research study',
  authors: ['Adham Mahmoud Waheeb', 'Zain Tamer Zain El-Abdin'],
  supervisor: 'Supervised by Prof. Sherin Youssef, Head of Computer Engineering, AASTMT',
  question: 'If the data and the model both shape the outcome, which one sets the limit?',
  abstract:
    'Small, imbalanced datasets make CNNs overfit. On Caltech-101 (9,146 images, 102 classes), we compared a CNN trained from scratch with an EfficientNet-B0 transfer-learning model under identical splits, class-weighted loss, and early stopping. Each model was trained without augmentation, with traditional augmentation, and with three advanced augmentations: pairwise channel transfer, object occlusion, and structured masking.',
  findings: [
    'Transfer learning won clearly: EfficientNet-B0 reached about 93% accuracy against under 50% for the CNN trained from scratch.',
    'With advanced augmentation, EfficientNet-B0 kept its accuracy and started overfitting later (epoch 70 instead of 56).',
    'The small CNN did not have the capacity to benefit from advanced augmentation: its accuracy fell to 31.8%.',
  ],
  figures: [
    { src: traditionalAugmentation, label: 'Traditional augmentations: flips, translation, and rotation', fit: 'contain' },
    { src: channelTransfer, label: 'Advanced augmentation: pairwise channel transfer between two images', fit: 'contain' },
  ] as Media[],
  links: [
    { label: 'Paper (PDF)', href: new URL('../media/data_augmentation/caltech_report.pdf', import.meta.url).href },
    { label: 'Repository', href: 'https://github.com/Zain3627/An-Experimental-Analysis-of-Data-Augmentation-and-Hyperparameter-Tuning-for-Image-Classification' },
  ],
}

export const selectionStudy = {
  title: 'Comparison of Quicksort and BFPRT Algorithms for the K-th Element Selection Problem',
  date: 'Feb 2025',
  kind: 'Course research project',
  authors: ['Zain Tamer Zain El-Abdin Awad'],
  context: 'AASTMT, Computing Algorithms',
  abstract:
    'Theory says BFPRT (median of medians) selects the k-th element in O(n), while sorting with quicksort costs O(n log n). I implemented both from scratch and timed them, averaging 1,000 runs per array size from 100 to 1,000,000 elements, to see when the asymptotic advantage actually shows up.',
  findings: [
    'With the textbook groups of 5, quicksort was faster for arrays below about 100,000 elements: BFPRT’s linear bound hides a large constant factor.',
    'Above that size, BFPRT with groups of 5 overtook quicksort.',
    'Using groups of 10 instead of 5 lowered the constant enough to make BFPRT about 2.7× faster than quicksort at one million elements.',
    'The value of k had almost no effect on the runtime of either algorithm.',
  ],
  links: [
    { label: 'Report (PDF)', href: new URL('../media/C_project_analysis/AlgoReport.pdf', import.meta.url).href },
    { label: 'Repository', href: 'https://github.com/Zain3627/quicksort-bfprt-kth-selection-analysis' },
  ],
}
// ─── Projects ────────────────────────────────────────────────────────────────

export type ProjectArea = 'nlp' | 'ml' | 'software' | 'systems' | 'capstone'

export const projectAreas: { id: ProjectArea; title: string; description: string }[] = [
  {
    id: 'nlp',
    title: 'NLP & language models',
    description: 'Fine-tuned transformers and retrieval-augmented LLM applications.',
  },
  {
    id: 'ml',
    title: 'Machine learning, MLOps & data',
    description: 'Models taken from data to deployed, monitored applications.',
  },
  {
    id: 'software',
    title: 'Software engineering & OOP',
    description: 'Object-oriented design, design patterns, and networked applications.',
  },
  {
    id: 'systems',
    title: 'Systems, hardware & embedded',
    description: 'From assemblers and processor design to embedded control.',
  },
  {
    id: 'capstone',
    title: 'High-school capstone projects',
    description: 'Year-long interdisciplinary projects at Gharbiya STEM, defended before university faculty.',
  },
]

export type Metric = { value: string; label: string }

export type Project = {
  title: string
  subtitle: string
  year: string
  area: ProjectArea
  summary: string
  tech: string[]
  built: string[]
  outcomes: string[]
  media: Media[]
  /** A drawn diagram, used as the cover when there are no screenshots. */
  diagram?: 'ivr' | 'mips' | 'sicxe'
  /** Skills learned or practised in the project. */
  skills?: string[]
  links?: FileLink[]
  metrics?: Metric[]
  team?: string
  github?: string
  context?: { label: string; to: string }
}

export const ivrModels = [
  { model: 'ELECTRA-Small', latencyMs: 7.2, params: '13.6M parameters', chosen: true },
  { model: 'DistilBERT', latencyMs: 23.6, params: 'about 5× more parameters' },
  { model: 'MiniLM-L12', latencyMs: 28.9, params: '' },
]

export const projects: Project[] = [
  {
    title: 'AI-Aided IVR Routing Companion',
    subtitle: 'Transformer intent classifier for customer-service routing',
    year: '2026',
    area: 'nlp',
    team: 'Team of 2',
    summary:
      'Routes customer-service messages to one of 27 intents, such as cancelling an order, asking for a refund, or reaching a human agent. I owned the data preparation, the model, its deployment artifact, and the retraining pipeline; my teammate built the data platform and the inference API.',
    tech: ['PyTorch', 'Hugging Face Transformers', 'Optimum', 'ONNX Runtime', 'INT8 quantization', 'scikit-learn', 'pandas'],
    built: [
      'Prepared the Bitext customer-support dataset (26,872 rows): removed 2,237 duplicate instructions, checked for label conflicts, filled template placeholders with seeded synthetic values, and made a stratified 70/10/20 split.',
      'Ran a controlled comparison of three fine-tuned transformers (ELECTRA-Small, MiniLM-L12, DistilBERT) on the same data and pipeline, selecting by validation macro-F1 with single-message latency breaking near-ties.',
      'Exported the winner to ONNX with graph optimizations and dynamic INT8 quantization, behind parity gates: FP32 had to match every PyTorch label, and INT8 had to agree with FP32 on at least 99% of examples.',
      'Built a retraining CLI that validates new data, fine-tunes from the deployed checkpoint, picks the token length from the data, writes a versioned manifest, and publishes atomically, so a half-written model is never served.',
    ],
    outcomes: [
      'The test set was used once, at the end: 99.80% accuracy and 99.75% macro-F1.',
      'All three models scored about 99.5% macro-F1, so latency decided: ELECTRA-Small runs in 7.2 ms per message, against 23.6 ms for DistilBERT and 28.9 ms for MiniLM, with 5× fewer parameters than DistilBERT.',
      'Quantization shrank the model from 54 MB to 14 MB with 99.88% agreement and no loss in macro-F1.',
    ],
    metrics: [
      { value: '99.75%', label: 'test macro-F1' },
      { value: '7.2 ms', label: 'per message' },
      { value: '54 → 14 MB', label: 'after INT8' },
      { value: '27', label: 'intents' },
    ],
    media: [],
    diagram: 'ivr',
  },
  {
    title: 'RAG Knowledge Base Chatbot',
    subtitle: 'Retrieval-augmented LLM application',
    year: '2026',
    area: 'nlp',
    summary:
      'An end-to-end retrieval-augmented generation (RAG) chatbot that answers questions over a custom knowledge base, using LangChain, hybrid search, and a FastAPI backend deployed on AWS.',
    tech: ['Python', 'LangChain', 'FAISS', 'BM25', 'FastAPI', 'Docker', 'AWS EC2', 'LangSmith'],
    built: [
      'Built a LangChain RAG pipeline that combines retrieval, prompt engineering, and LLM inference.',
      'Implemented hybrid retrieval: FAISS semantic search and BM25 keyword search merged with an EnsembleRetriever.',
      'Exposed retrieval and question answering through a FastAPI REST backend.',
      'Containerized the service with Docker and deployed it on an AWS EC2 instance.',
      'Added LangSmith tracing to monitor latency and debug failed retrievals.',
    ],
    outcomes: [
      'Powered the assistant on this portfolio while its AWS hosting was active.',
      'Combining semantic and lexical search improved retrieval quality over either method alone.',
    ],
    media: [
      { src: ragIntegration, label: 'Chatbot embedded in the portfolio' },
      { src: ragChatWindow, label: 'Chat window' },
      { src: ragArchitecture, label: 'LangSmith tracing and monitoring' },
    ],
    github: 'https://github.com/Zain3627/zain-chatbot',
  },
  {
    title: 'Premier League Predictor',
    subtitle: 'End-to-end MLOps system',
    year: '2026',
    area: 'ml',
    summary:
      'A pipeline that fetches football data, trains a match-outcome classifier, predicts fixtures, and projects the league table in a Streamlit dashboard, with scheduled jobs that monitor model performance.',
    tech: ['ZenML', 'MLflow', 'Supabase', 'SQL', 'AWS S3', 'Docker', 'AWS ECR', 'AWS EC2', 'cron'],
    built: [
      'Designed ingestion, training, evaluation, and deployment as reproducible ZenML pipelines.',
      'Used MLflow for experiment tracking, the model registry, and champion-model promotion.',
      'Stored intermediate datasets in Supabase PostgreSQL to keep the stages decoupled.',
      'Containerized the system with Docker and deployed it to AWS EC2 through AWS ECR.',
      'Scheduled a weekly cron evaluation that triggers retraining when live accuracy drops below a threshold.',
    ],
    outcomes: [
      'Runs in production on AWS EC2 with automated weekly retraining checks.',
      'A complete MLOps case study, from data ingestion to monitored deployment.',
    ],
    media: [
      { src: plPredictionPage, label: 'Fixture prediction dashboard' },
      { src: plPipelines, label: 'Pipeline orchestration overview' },
      { src: plPipelines2, label: 'Pipeline execution detail' },
      { src: plPipelines3, label: 'Retraining and evaluation path' },
    ],
    github: 'https://github.com/Zain3627/pl_predictor',
  },
  {
    title: 'FPL Vision',
    subtitle: 'AI assistant for Fantasy Premier League',
    year: '2025–26',
    area: 'ml',
    summary:
      'A web assistant for Fantasy Premier League managers that recommends players and projects expected points with a trained XGBoost model.',
    tech: ['Python', 'XGBoost', 'Streamlit', 'PostgreSQL', 'Docker', 'Azure App Service', 'Azure Blob Storage', 'GitHub Actions'],
    built: [
      'Collected and engineered features from the FPL REST API for 700+ players and 20 teams.',
      'Trained a model that predicts each player’s points and stored the predictions in PostgreSQL, refreshed every gameweek.',
      'Built a Streamlit dashboard that combines predictions with live player and team statistics.',
      'Hosted the container on Azure App Service and automated deployment with GitHub Actions.',
    ],
    outcomes: [
      'An end-to-end assistant combining machine learning, data engineering, and product design.',
      'Publicly deployed on Azure for easy access.',
    ],
    media: [
      { src: fplMainMenu, label: 'Main menu' },
      { src: fplNewFeatures, label: 'Feature highlights' },
      { src: fplPoints, label: 'Expected-points predictions' },
      { src: fplStats, label: 'Player statistics' },
    ],
    github: 'https://github.com/Zain3627/Fantasy_Premier_League_Predictor',
  },
  {
    title: 'Facial Recognition System',
    subtitle: 'Real-time recognition with user enrollment',
    year: '2025',
    area: 'ml',
    summary:
      'A real-time facial recognition pipeline built on a FaceNet backbone with a fine-tuned classification head and a user-enrollment workflow.',
    tech: ['FaceNet', 'MediaPipe', 'Vector embeddings', 'Cosine similarity', 'Docker', 'Hugging Face Spaces'],
    built: [
      'Trained and evaluated the model on the LFW dataset.',
      'Built multi-face detection and 128-dimensional embedding matching for real-time use.',
      'Containerized the demo and published it on Hugging Face Spaces.',
    ],
    outcomes: ['Reached 98% recognition accuracy on the evaluation set.', 'Delivered as the team capstone of the DEPI internship.'],
    media: [
      { src: faceMainMenu, label: 'Main menu' },
      { src: faceRegister, label: 'User registration' },
      { src: faceTest, label: 'Recognition test' },
    ],
    github: 'https://github.com/Zain3627/Facial-Recognition-System',
    context: { label: 'DEPI internship capstone', to: '/experience' },
  },
  {
    title: 'WHO COVID-19 Global Daily Data Analysis',
    subtitle: 'Exploratory data analysis',
    year: '2025',
    area: 'ml',
    summary:
      'Exploratory analysis of more than 250,000 daily records from over 200 countries and regions to uncover public-health trends.',
    tech: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Plotly'],
    built: [
      'Cleaned and transformed a large public dataset into analysis-ready tables.',
      'Used statistical plots and feature engineering to compare trends across countries and regions.',
      'Structured the notebook as a data story with clear findings.',
    ],
    outcomes: ['A careful, reproducible analysis of a large real-world dataset.'],
    media: [{ src: whoSummary, label: 'Analysis summary dashboard' }],
    github: 'https://github.com/Zain3627/WHO-COVID-19-global-daily-data-analysis-project',
  },
  {
    title: 'Autonomous Point-to-Point Smart Car',
    subtitle: 'Embedded navigation with voice control',
    year: '2025–26',
    area: 'systems',
    summary:
      'An autonomous ground vehicle that drives to user-specified coordinates using onboard IMU localization and motion control.',
    tech: ['Arduino', 'MQTT', 'IMU localization', 'Voice recognition'],
    built: [
      'Integrated wireless MQTT commands and voice-based target input.',
      'Connected the motion logic to sensor-driven localization.',
      'Built the control loop around embedded communication and navigation.',
    ],
    outcomes: ['The car sets its heading and reaches the requested coordinates on its own.'],
    media: [
      { src: carAtRest, label: 'Car at its starting position' },
      { src: carPoints, label: 'Point-to-point navigation setup' },
      { src: carSetsHeading, label: 'Aligning with the target heading' },
      { src: carReachesGoal, label: 'Reaching the target coordinates' },
    ],
  },
  {
    title: 'LAN Chat Room',
    subtitle: 'Real-time text, voice, and video over a local network',
    year: '2025',
    area: 'software',
    summary:
      'A LAN chat application supporting text, voice, and video, built with socket programming and multithreaded coordination.',
    tech: ['Python', 'Sockets', 'Multithreading', 'Client–server architecture'],
    built: [
      'Implemented message exchange, presence handling, and media sharing.',
      'Built the client–server protocol to support up to 10 concurrent users.',
      'Kept the client responsive while switching between media types.',
    ],
    outcomes: ['A working real-time networking application built on low-level sockets.'],
    media: [
      { src: chatFirstPage, label: 'Room entry screen' },
      { src: chatSendMessages, label: 'Sending messages' },
      { src: chatServerSide, label: 'Server control panel' },
      { src: chatShareMedia, label: 'Media sharing' },
      { src: chatUsersJoining, label: 'Users joining the room' },
    ],
    github: 'https://github.com/Zain3627/Chatroom',
  },
  {
    title: 'Java Banking System',
    subtitle: 'Desktop banking application',
    year: '2024',
    area: 'software',
    summary:
      'A JavaFX banking application with secure login and core banking operations, structured with object-oriented principles and design patterns.',
    tech: ['Java', 'JavaFX', 'OOP', 'Design patterns'],
    built: [
      'Separated authentication from the post-login banking workflow.',
      'Designed the interface so common banking actions are easy to follow.',
      'Applied object-oriented design to keep the code structure clear.',
    ],
    outcomes: ['A compact, well-structured example of applied OOP.'],
    media: [
      { src: bankLogin, label: 'Login page' },
      { src: bankOperations, label: 'Banking operations' },
    ],
    github: 'https://github.com/Zain3627/Banking-System-Java-Project',
  },
  {
    title: 'Quantum Bookstore',
    subtitle: 'Inventory system for paper, e-book, and showcase books',
    year: '2025',
    area: 'software',
    summary:
      'A Java bookstore inventory system that adds, searches, sells, and removes books of three kinds, each with its own delivery rules, built around a single shared inventory.',
    tech: ['Java', 'IntelliJ IDEA'],
    skills: ['Java', 'OOP', 'Inheritance', 'Polymorphism', 'Singleton pattern', 'Custom exceptions', 'Testing'],
    built: [
      'Modelled a Book base class with three subclasses: PaperBook (stock and shipping), EBook (file type and email delivery), and ShowcaseBook (display only, not for sale).',
      'Made the inventory a Singleton, so every part of the program works on one shared inventory.',
      'Implemented adding, searching by ISBN, purchasing with stock checks, and removing books older than a given number of years.',
      'Delegated delivery to separate shipping and mail services, and reported invalid operations through a custom exception.',
      'Wrote a test class that runs every scenario, including duplicate books, unknown ISBNs, negative quantities, and buying a showcase book.',
    ],
    outcomes: ['Every rule and error case is exercised by the test run, as the screenshots show.'],
    media: [
      { src: bookstoreAdd, label: 'Adding books, rejecting a duplicate, and searching by ISBN' },
      { src: bookstorePurchase, label: 'Buying paper books and e-books, with the expected errors' },
      { src: bookstoreRemove, label: 'Removing outdated books and the final inventory' },
    ],
    github: 'https://github.com/Zain3627/Quantum-Bookstore',
  },
  {
    title: 'E-Commerce Console Application',
    subtitle: 'Shopping cart with expiry and shipping rules',
    year: '2025',
    area: 'software',
    summary:
      'A Java console application that simulates an online shop: products with optional expiry dates and weights, a customer cart with balance checks, and a checkout that adds shipping by total weight.',
    tech: ['Java', 'IntelliJ IDEA'],
    skills: ['Java', 'OOP', 'Interfaces', 'Inheritance', 'Input validation', 'Custom exceptions'],
    built: [
      'Modelled products that can expire, be shipped, or both, using a Shippable interface and product subclasses.',
      'Built the cart: add and remove items, block expired products, and check stock and the customer’s balance.',
      'Implemented checkout with a shipment notice, a receipt, and a shipping fee calculated from the total package weight.',
      'Validated every user input, with custom exceptions for negative values and malformed answers.',
    ],
    outcomes: ['A complete checkout flow, from entering products to the final receipt and remaining balance.'],
    media: [
      { src: shopReceipt, label: 'Checkout: shipment notice, receipt, and remaining balance' },
      { src: shopProducts, label: 'Entering products, with input validation' },
      { src: shopCustomer, label: 'Customer menu and empty-cart checks' },
      { src: shopBalance, label: 'Rejecting an item the customer cannot afford' },
    ],
    github: 'https://github.com/Zain3627/E-commerce-Console-Application',
  },
  {
    title: 'SIC/XE Two-Pass Assembler',
    subtitle: 'Assembler for the SIC/XE architecture',
    year: '2025',
    area: 'systems',
    summary:
      'A two-pass assembler in C++ that translates SIC/XE assembly programs into object code and writes the final object file as Header, Text, Modification, and End records.',
    tech: ['C++', 'STL'],
    skills: ['C++', 'Systems programming', 'Computer architecture', 'Parsing', 'Data structures'],
    built: [
      'Pass 1: tracked the location counter, built the symbol table, and processed the RESW, RESB, BYTE, WORD, and BASE directives.',
      'Pass 2: generated object code for instruction formats 1, 2, 3, and 4, resolving forward references through the symbol table.',
      'Supported immediate, indirect, and indexed addressing, choosing between PC-relative and base-relative displacement.',
      'Wrote the object program as HTME records, with modification records for format-4 addresses that need relocation.',
    ],
    outcomes: ['Produces the intermediate file, symbol table, listing with object codes, and final object file for any input program.'],
    media: [],
    diagram: 'sicxe',
    github: 'https://github.com/Zain3627/SICXE-Assembler',
  },
  {
    title: 'Single-Cycle MIPS Processor',
    subtitle: '32-bit processor designed in VHDL',
    year: '2024',
    area: 'systems',
    summary:
      'A single-cycle 32-bit MIPS processor written in VHDL, built from its individual components and verified in simulation with a testbench for each part and for the whole processor.',
    tech: ['VHDL', 'Xilinx ISE', 'ISim'],
    skills: ['VHDL', 'Digital design', 'Computer architecture', 'Hardware verification'],
    built: [
      'Designed each component: program counter, instruction and data memories, 32-register file, ALU, ALU control, main control unit, sign extension, shifters, and multiplexers.',
      'Connected them into a single-cycle datapath that executes R-type instructions (add, sub, and, or, nor, slt), lw, sw, and beq.',
      'Wrote a testbench for each component and a full-processor testbench that runs a program from instruction memory.',
    ],
    outcomes: ['The simulation waveforms and the final register and memory contents confirm that the test program runs correctly.'],
    media: [
      { src: mipsWaveform, label: 'Full-processor simulation waveform' },
      { src: mipsRegfile, label: 'Register file after the test program' },
      { src: mipsDataMemory, label: 'Data memory after the test program' },
      { src: mipsControl, label: 'Main control unit in VHDL' },
      { src: mipsAlu, label: 'ALU in VHDL' },
    ],
    diagram: 'mips',
    context: { label: 'Computer Architecture course, AASTMT', to: '/#education' },
  },
  {
    title: 'Steel Utopia',
    subtitle: 'Reusing steel-plant wastewater · Grade 11 capstone',
    year: '2020–21',
    area: 'capstone',
    team: 'Team of 4',
    summary:
      'Steel making produces both acidic and alkaline wastewater. We changed the process so the two neutralise each other: an Arduino-controlled syringe pump doses the acidic water precisely, and a coagulant then removes dissolved solids, so the water can be reused in the plant.',
    tech: ['Arduino', 'Syringe pump', '3D printing', 'Titration'],
    skills: ['Arduino programming', 'Chemistry', 'Prototyping', 'Experimental design', 'Scientific writing'],
    built: [
      'Built an acrylic prototype with laser-cut containers and heat-fused pipes that carry water between process stages.',
      'Programmed an Arduino to drive a 3D-printed syringe pump, using titration and flow-rate equations to add exactly the acid needed to neutralise the water.',
      'Added aluminium sulphate as a coagulant at neutral pH to lower the total dissolved solids (TDS).',
      'Ran three test trials and improved the design after each one.',
    ],
    outcomes: [
      'The final water reached an average pH of 7.3 and a TDS of 244.5 mg/L, down from 2,720 mg/L.',
      'Presented as a scientific poster with the team: Ahmed Ashraf, Ebram Atef, Youssef Morsy, and Zain Tamer.',
    ],
    media: [{ src: posterSteel, label: 'Project poster', fit: 'contain' }],
    links: [{ label: 'Poster (PDF)', href: new URL('../media/capstones/19202 poster pdf.pdf', import.meta.url).href }],
    context: { label: 'Gharbiya STEM High School', to: '/#education' },
  },
  {
    title: 'Hydropower Controller',
    subtitle: 'Automating hydropower generation and distribution · Grade 12 capstone',
    year: '2021–22',
    area: 'capstone',
    team: 'Team of 3',
    summary:
      'A scale model of a hydropower dam, inspired by the Aswan High Dam, that measures the electricity it generates and distributes it to homes, with a web application that lets each consumer monitor and switch off part of their supply.',
    tech: ['Arduino UNO', 'Water-level sensor', 'Flow-rate sensor', 'Relay module', 'Web application'],
    skills: ['Arduino programming', 'Sensors', 'Web development', 'Databases', 'Physics'],
    built: [
      'Built a headwater and tailwater model with a penstock and a 12 V turbine.',
      'Used an Arduino UNO with water-level and mass-flow sensors to calculate the generated power, and a servo to control the water tap.',
      'Split the distribution into primary and secondary power lines, with a relay on the secondary line.',
      'Built a web application with a database and user authentication, where consumers monitor their consumption and can switch off the secondary line.',
    ],
    outcomes: [
      'After redesigning the penstock, generated power rose from 0.0045 W to 0.0522 W in the second trial.',
      'A second distribution trial added authentication, so each consumer can only see and control their own line.',
      'Presented as a scientific poster with the team: Belal Mohammed, Mazen Yasser, and Zain Tamer.',
    ],
    media: [{ src: posterHydro, label: 'Project poster', fit: 'contain' }],
    links: [{ label: 'Poster (PDF)', href: new URL('../media/capstones/19323 poster pdf.pdf', import.meta.url).href }],
    context: { label: 'Gharbiya STEM High School', to: '/#education' },
  },
]

export function projectSlug(title: string) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

// ─── Experience ──────────────────────────────────────────────────────────────

export type Course = { title: string; role: string; meta: string; summary: string; topics: string[] }

export type Experience = {
  organization: string
  role: string
  period: string
  logo?: string
  logoOnDark?: boolean
  summary: string
  points: string[]
  courses?: Course[]
  media?: Media[]
  links?: FileLink[]
  related?: { label: string; to: string }
}

export const internships: Experience[] = [
  {
    organization: 'Digital Egypt Pioneers Initiative (DEPI), Ministry of Communications & IT',
    role: 'Machine Learning Engineer Intern · Microsoft ML Engineer track',
    period: 'Jun – Dec 2025',
    summary:
      'A structured 180-hour applied program covering data engineering, computer vision, NLP, predictive analytics, and cloud deployment, with hands-on delivery in each area.',
    points: [
      'Built and deployed end-to-end ML solutions: preprocessing, feature engineering, training, evaluation, and deployment with Azure Machine Learning, Azure App Service, and Azure Blob Storage.',
      'Delivered the team capstone, a real-time facial recognition system with 98% recognition accuracy.',
      'Coordinated task ownership, Git integration, and milestone delivery within the capstone team.',
    ],
    links: [{ label: 'Certificate', href: new URL('../media/certificates/Zain Tamer Zain ElAbdin.pdf', import.meta.url).href }],
    related: { label: 'Capstone project', to: '/projects/facial-recognition-system' },
  },
]

export const teaching: Experience[] = [
  {
    organization: 'AWS Student Builder Group, AASTMT',
    role: 'Core Team Member · Tutor and Workshop Lead',
    period: 'Mar 2026 – present',
    logo: awsLogo,
    summary:
      'I help students move from hearing cloud terminology to understanding how real services fit together, and then give them space to build on their own.',
    points: [
      'Delivered a two-workshop series: one session on concepts, the next on guided hands-on practice.',
      'Covered AWS Regions and Availability Zones, IaaS/PaaS/SaaS, scalability, fault tolerance, high availability, IAM, security, and core services such as EC2, S3, and RDS.',
      'Guided learners through AWS Skill Builder labs, up to launching a web page on an EC2 instance.',
      'Attendees reported moving from knowing little about cloud computing to considering it as a career.',
    ],
    courses: [
      {
        title: 'AWS Academy Machine Learning Foundations',
        role: 'Lead tutor, all sessions',
        meta: '8 modules · about 23 hours · SageMaker labs',
        summary:
          'Took students from core ML terminology to labeling, training, tuning, and deploying their own models on AWS, then into managed AI services and generative AI.',
        topics: [
          'What machine learning is, the business problems it solves, and the ML process',
          'End-to-end ML pipeline in Amazon SageMaker: collecting and securing data, evaluation, and visualization',
          'Feature engineering and encoding categorical variables',
          'Training with XGBoost, evaluating accuracy, and hyperparameter tuning',
          'Hosting and consuming a model on AWS, plus a class project to select and train a model',
          'Forecasting with Amazon Forecast',
          'Computer vision: image labeling and facial recognition',
          'Natural language processing: building an appointment-scheduling bot',
          'Introduction to generative AI and the AWS services behind it',
        ],
      },
      {
        title: 'AWS Academy Cloud Foundations',
        role: 'Tutor',
        meta: '10 modules · about 20 hours · hands-on labs',
        summary: 'Tutored the cloud foundations track: cloud concepts, core AWS services, security, architecture, pricing, and support.',
        topics: [
          'Cloud concepts, advantages of the cloud, and moving to AWS',
          'Cloud economics and billing: pricing, TCO, AWS Organizations, and support plans',
          'AWS global infrastructure: Regions, Availability Zones, and edge locations',
          'Cloud security: the shared responsibility model and IAM',
          'Networking and content delivery with Amazon VPC',
          'Compute: when to use EC2, Lambda, and Elastic Beanstalk',
          'Storage: S3, EBS, EFS, and S3 Glacier',
          'Databases: RDS, DynamoDB, Redshift, and Aurora',
          'Cloud architecture principles',
          'Elastic Load Balancing, CloudWatch, and EC2 Auto Scaling',
        ],
      },
    ],
    media: [
      { src: awsWorkshopOne, label: 'Guiding students through a hands-on AWS lab' },
      { src: awsWorkshopTwo, label: 'Students applying cloud concepts in the workshop' },
      { src: awsFeedback, label: 'Participant feedback after the workshop series', fit: 'contain' },
    ],
  },
  {
    organization: 'Competitive Programming Club, AASTMT',
    role: 'Competitive Programming Coach',
    period: 'Sep 2025 – present',
    logo: cpcLogo,
    logoOnDark: true,
    summary:
      'Competitive programming taught me patience, precision, and how much faster people grow when hard problems are discussed openly. I try to make every session challenging and supportive.',
    points: [
      'Lead recurring topic sessions on algorithms and structured problem solving, plus tutoring and recorded upsolving sessions.',
      'Completed more than 16 coaching sessions with students at different levels.',
      'Help organize timed hackathons in collaboration with HackerRank.',
      'Turn contest solutions into reusable lessons, so members improve their reasoning as well as their rankings.',
    ],
    courses: [
      {
        title: 'Level 0: Newcomer',
        role: 'Topic sessions and upsolving · Season 1',
        meta: '8 topics',
        summary: 'Explained Level 0 topics to newcomers and ran upsolving sessions that walked through contest problems afterwards.',
        topics: ['I/O and data types', 'Conditions and operators', 'Loops', 'Arrays', 'Functions', 'STL, part 1', 'STL, part 2', 'Time and space complexity'],
      },
      {
        title: 'Level 1: Intermediate',
        role: 'Lead tutor · Season 2',
        meta: '8 topics',
        summary: 'Led the Level 1 sessions, moving students from language basics to core algorithmic techniques.',
        topics: ['Recursion', 'Complete search', 'Sorting and searching', 'Prefix sums and frequency arrays', 'Greedy algorithms', 'Amortized analysis', 'Bit operations', 'Basic number theory'],
      },
    ],
    media: [
      { src: cpcHackathonOne, label: 'Students competing at an organized hackathon' },
      { src: cpcHackathonTwo, label: 'A HackerRank competition session' },
      { src: cpcTasks, label: 'Completed coaching tasks in the club workspace', fit: 'contain' },
    ],
  },
]

export const leadership: Experience[] = [
  {
    organization: 'M2C: Mathematics & Mechanics Club, Gharbiya STEM High School',
    role: 'Founder and Leader',
    period: '2019 – 2022',
    logo: gharbiyaLogo,
    summary:
      'I was drawn to mathematics and mechanics well beyond the syllabus, so I proposed a club to a teacher for students who shared that interest and wanted to use it to help others.',
    points: [
      'Brought together curious students and ran tutoring sessions for classmates struggling with difficult topics.',
      'Prepared explanation resources and solved test banks from international competitions and examinations; younger students kept using them after we graduated.',
      'Kept the club running online through the COVID-19 closures.',
    ],
  },
]

// ─── Honors & certificates ───────────────────────────────────────────────────

export type HonorCategory = 'cp' | 'ai' | 'science' | 'cert'

export const honorCategories: { id: HonorCategory; title: string; description: string }[] = [
  { id: 'cp', title: 'Competitive programming', description: 'Algorithmic contests, individual and team.' },
  { id: 'ai', title: 'AI & data science', description: 'Machine-learning competitions and hackathons.' },
  { id: 'science', title: 'Mathematics & science', description: 'International competitions from high school.' },
  { id: 'cert', title: 'Professional certificates', description: 'Structured programs in AI and software engineering.' },
]

export type Honor = {
  category: HonorCategory
  date: string
  result: string
  title: string
  detail: string
  files: FileLink[]
}


export const honors: Honor[] = [
  {
    category: 'cp',
    date: 'Aug 2026',
    result: 'National finalist',
    title: 'ECPC 2026, Egyptian Collegiate Programming Contest',
    detail: 'Placed 22nd in the qualifiers, up from 37th in 2025, and competed in the national finals (166th).',
    files: [
      { label: 'Qualification 2026', href: new URL('../media/certificates/2027-ECPC Q 1-Zain Tamer-PLACE.pdf', import.meta.url).href },
      { label: 'Finals 2026', href: new URL('../media/certificates/2027-ICPC Egyptian CPC-Zain Tamer-PLACE.pdf', import.meta.url).href },
      { label: 'Team photo', href: new URL('../media/certificates/team-image-2027.jpeg', import.meta.url).href },
      { label: 'Qualification 2025', href: new URL('../media/certificates/2026-ECPC Q 1-PLACE.pdf', import.meta.url).href },
    ],
  },
  {
    category: 'cp',
    date: 'Apr 2026',
    result: '2nd place',
    title: 'HackerRank × CPClub AAST Contest',
    detail: 'Second place in a timed algorithmic problem-solving contest.',
    files: [{ label: 'Certificate', href: new URL('../media/certificates/Zain Tamer_certificate.pdf', import.meta.url).href }],
  },
  {
    category: 'cp',
    date: 'Nov 2025',
    result: 'Specialist · 1448',
    title: 'Codeforces',
    detail: 'Reached Specialist rank after solving hundreds of problems in graphs, dynamic programming, greedy algorithms, and binary search.',
    files: [
      { label: 'Rating', href: new URL('../media/certificates/cf.png', import.meta.url).href },
      { label: 'Profile', href: 'https://codeforces.com/profile/Zain3627' },
    ],
  },
  {
    category: 'cp',
    date: 'Oct 2024',
    result: 'Top 2% in Egypt',
    title: 'IEEEXtreme 18.0',
    detail: 'Top 20% worldwide among more than 8,000 teams in a 24-hour contest. Competed again in IEEEXtreme 19.0 (2025).',
    files: [
      { label: 'IEEEXtreme 18.0', href: new URL('../media/certificates/jJd70oofeOlhQ7.pdf', import.meta.url).href },
      { label: 'IEEEXtreme 19.0', href: new URL('../media/certificates/lbKJygkFAGjHjz.pdf', import.meta.url).href },
    ],
  },
  {
    category: 'ai',
    date: 'Nov 2026',
    result: 'Participant',
    title: 'Hackathon @ Al-Khawarizmi Tour 2026',
    detail: 'A hackathon on high-performance computing and artificial intelligence.',
    files: [{ label: 'Certificate', href: new URL('../media/HaT AKT26 Certificate - Zain Awad - 1044.pdf', import.meta.url).href }],
  },
  {
    category: 'ai',
    date: 'Jun 2025',
    result: '15th of 2,000+',
    title: 'Zindi Financial Inclusion in Africa',
    detail: 'Predicted bank-account ownership from demographic data with an end-to-end tabular ML pipeline.',
    files: [{ label: 'Leaderboard', href: new URL('../media/certificates/zindi.jpg', import.meta.url).href }],
  },
  {
    category: 'science',
    date: 'Dec 2020',
    result: 'Bronze Honour',
    title: 'International Youth Math Challenge',
    detail: 'Reached the final round and placed in the top 15% of participants.',
    files: [{ label: 'Certificate', href: new URL('../media/certificates/Certificate-F-2020-E9281FABE74-04e8637ddd62ea4bafa37dc2d14a9980.pdf', import.meta.url).href }],
  },
  {
    category: 'science',
    date: 'Jun 2020',
    result: 'Proposal submitted',
    title: 'CERN Beamline for Schools',
    detail: 'Member of Gharbiya STEM’s Stemadrons team, which submitted an experimental proposal to the seventh edition.',
    files: [{ label: 'Certificate', href: new URL('../media/certificates/Beam line certificate.pdf', import.meta.url).href }],
  },
  {
    category: 'science',
    date: 'Oct 2020',
    result: 'Recognized contribution',
    title: 'NASA Space Apps Cairo',
    detail: 'Recognized by IEEE Young Professionals Egypt and the organizing committee of the sixth edition.',
    files: [{ label: 'Certificate', href: new URL('../media/certificates/nasa_2020.pdf', import.meta.url).href }],
  },
  {
    category: 'science',
    date: 'May 2020',
    result: 'Recognized contribution',
    title: 'NASA Space Apps COVID-19 Challenge',
    detail: 'Recognized for exceptional contribution to the virtual hackathon.',
    files: [{ label: 'Certificate', href: new URL('../media/certificates/nasa_covid_2019.pdf', import.meta.url).href }],
  },
  {
    category: 'science',
    date: '2020',
    result: 'Preliminary round',
    title: 'Octans Math Tournament',
    detail: 'Took part in the preliminary round of the international tournament.',
    files: [{ label: 'Certificate', href: new URL('../media/certificates/Octans.jpeg', import.meta.url).href }],
  },
  {
    category: 'cert',
    date: 'Dec 2026',
    result: 'Overall 7.5 · CEFR C1',
    title: 'IELTS Academic',
    detail: 'Listening 9.0, Reading 8.0, Writing 6.5, Speaking 6.5. Verifiable at ielts.org/verify (TRF no. 26EG501448AWAZ002A).',
    files: [{ label: 'Test Report Form', href: new URL('../media/certificates/IELTS_Academic_TRF.pdf', import.meta.url).href }],
  },
  {
    category: 'cert',
    date: 'Dec 2026',
    result: 'AWS Academy',
    title: 'AWS Academy Graduate: Cloud Foundations',
    detail: '20-hour course: cloud concepts and economics, AWS global infrastructure, IAM and security, core compute, storage, networking, and database services, and cloud architecture.',
    files: [{ label: 'Certificate', href: new URL('../media/certificates/aws-academy-cloud-foundations.pdf', import.meta.url).href }],
  },
  {
    category: 'cert',
    date: 'Oct 2025',
    result: 'MBRF × UNDP · Coursera',
    title: 'Artificial Intelligence Engineer I',
    detail: 'Machine learning, neural networks, and natural language processing.',
    files: [{ label: 'Badge', href: new URL('../media/certificates/ai-engineer-1-badge.png', import.meta.url).href }],
  },
  {
    category: 'cert',
    date: 'Oct 2025',
    result: 'Sprints × Microsoft',
    title: 'AI and Machine Learning Summer Camp',
    detail: 'Preprocessing, feature engineering, validation, and model evaluation in hands-on projects.',
    files: [{ label: 'Certificate', href: new URL('../media/certificates/sprintsXmicrosoft.pdf', import.meta.url).href }],
  },
  {
    category: 'cert',
    date: 'Oct 2024',
    result: 'IBM · Coursera',
    title: 'Software Engineering: Software Developer L1',
    detail: 'OOP, Git, debugging, testing, clean code, and the software development lifecycle.',
    files: [{ label: 'Badge', href: new URL('../media/certificates/SOFTWAREENGINEERINGSOFTWAREDEVELOPERL1_Badge.pdf', import.meta.url).href }],
  },
]

export const honorHighlights = [
  { value: 'Finalist', label: 'ECPC 2026, 22nd in the qualifiers' },
  { value: 'Top 2%', label: 'in Egypt at IEEEXtreme 18.0' },
  { value: '15th', label: 'of 2,000+ in the Zindi challenge' },
  { value: 'Bronze', label: 'International Youth Math Challenge' },
]
