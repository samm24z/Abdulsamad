export const EMAIL = 'abdulsmd313@gmail.com'
export const RESUME = '/Shaik_Abdul_Samad_Resume.pdf'
export const GMAIL = 'https://mail.google.com/mail/u/0/#inbox?compose=GFrJzlPqTsQhZFMWNbBcLbbKXJHklrNJDzJGbzJHqHpXWNMrgsqbmZvJDPfHqGzvnJnG'
export const GITHUB = 'https://github.com/samm24z'
export const LINKEDIN = 'https://www.linkedin.com/in/abdulsamad001/'
export const PHONE = '+91 7995808916'

export const CREDLY = 'https://www.credly.com/users/shaik-abdul-samad.d1f4f32e'

export const categories = ['All', 'Agentic AI', 'RAG & LLMs', 'Computer Vision', 'Gen AI'] as const

export type Project = {
  id: string; name: string; label: string; tags: string[]; blurb: string; description: string[]
  stack: string[]; highlights: string[]; metric: string; metricLabel: string; repo: string
}

export const projects: Project[] = [
  { id: 'archivision', name: 'Archivision-AI', label: 'Gen AI', tags: ['Gen AI'], repo: 'https://github.com/samm24z/ArchiVision-AI',
    blurb: 'An AI copilot for architecture, interior design and home planning.',
    description: ['An AI copilot for architecture, interior design, and home planning—Visualized Representation of Futuristic Architectural Designs built as a production-quality major project and startup foundation.', 'Integrated Generative AI to enable intelligent exploration of layouts, interior styles, materials, furniture, and spatial concepts.', 'Designed an interactive workflow for generating, refining, and visualizing design concepts, bridging the gap between AI-generated ideas and practical architectural planning.'],
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'shadcn/ui', 'FastAPI', 'Python', 'Supabase', 'SDXL', 'ControlNet', 'Qwen2.5', 'Qwen2-VL', 'ChromaDB', 'Vercel', 'Render'],
    highlights: ['Production-quality major project and startup foundation', 'Generate, refine and visualize design concepts', 'Layouts, styles, materials, furniture and spatial concepts'], metric: 'GenAI', metricLabel: 'design copilot' },
  { id: 'foodlens', name: 'FoodLens AI', label: 'Image Segmentation · Computer Vision & AI', tags: ['Computer Vision'], repo: 'https://github.com/samm24z/Foodlens',
    blurb: 'Image-based food recognition and nutrition tracking.',
    description: ['Developed an AI-powered nutrition tracking application that uses image-based food recognition and segmentation to analyze meals and provide nutritional insights with 92% accuracy including health Chatbot.', 'Implemented features for calorie tracking, meal recognition, hydration monitoring, and nutritional analysis through an intuitive web interface.', 'Built the application using React, TypeScript, Vite, and Tailwind CSS, integrating AI-driven image analysis into the user workflow.'],
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Python', 'FastAPI', 'TensorFlow', 'PyTorch', 'OpenCV', 'YOLO', 'CNNs', 'SQL'],
    highlights: ['92% accuracy', 'Calorie, meal and hydration tracking', 'Integrated health chatbot'], metric: '92%', metricLabel: 'accuracy' },
  { id: 'inboxops', name: 'InboxOps Agentic AI', label: 'Agentic AI', tags: ['Agentic AI'], repo: 'https://github.com/samm24z/Meta',
    blurb: 'RL environment for email triage agents with reward-based scoring.',
    description: ['A reinforcement learning environment for email triage agents that evaluates email classification, operational decisions, and response drafting through deterministic tasks and reward-based scoring.'],
    stack: ['FastAPI', 'Python', 'Pydantic', 'Docker', 'Hugging Face Spaces', 'OpenEnv'],
    highlights: ['Deterministic tasks', 'Reward-based scoring', 'Classification, decisions and response drafting'], metric: 'RL', metricLabel: 'environment' },
  { id: 'buywise', name: 'BuyWise Agentic AI', label: 'Agentic AI', tags: ['Agentic AI'], repo: 'https://github.com/samm24z/buywise-agentic-commerce',
    blurb: 'Purchase decision and payment backend governed by policy.',
    description: ['An AI-powered purchase decision and payment backend that evaluates recommendations against predefined spending, merchant trust, and category policies while ensuring secure Razorpay payment verification.'],
    stack: ['FastAPI', 'Python', 'Pydantic', 'React', 'TypeScript', 'Gemini API', 'Razorpay test mode', 'unittest'],
    highlights: ['Spending, merchant trust and category policies', 'Secure Razorpay payment verification', 'Unit-tested backend'], metric: 'Policy', metricLabel: 'driven decisions' },
  { id: 'fixmycampus', name: 'FixMyCampus AI', label: 'AI & Full-Stack', tags: ['RAG & LLMs'], repo: 'https://github.com/samm24z/FixMyCampus',
    blurb: 'Campus grievance platform with automated triage.',
    description: ['An AI-powered campus grievance platform that automates complaint classification, duplicate detection, priority assignment, and resolution tracking.'],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Python', 'FastAPI', 'PostgreSQL', 'Scikit-learn', 'Sentence Transformers', 'FAISS', 'REST APIs', 'Docker'],
    highlights: ['Automated classification', 'Duplicate detection with FAISS', 'Priority assignment and resolution tracking'], metric: 'FAISS', metricLabel: 'semantic dedupe' },
  { id: 'chatpdf', name: 'Chat with PDF', label: 'LLM, RAG & NLP', tags: ['RAG & LLMs'], repo: 'https://github.com/samm24z/PDF-chatbot',
    blurb: 'RAG pipeline for conversational PDF querying.',
    description: ['Engineered a Retrieval-Augmented Generation (RAG) pipeline for conversational PDF querying using document ingestion, text chunking, embedding generation, vector similarity search, and context-aware generation.', 'Integrated Large Language Models (LLMs) for semantic question answering with retrieved document context, minimizing hallucinations and improving response grounding.', 'Optimized LLM inference through prompt engineering, context-window optimization, retrieval tuning, and token-efficient prompting to improve answer relevance, latency, and computational efficiency—selected as a finalist (top 3 of 15+ teams) in College strategy showcase.'],
    stack: ['Python', 'Streamlit', 'LangChain', 'PyTorch', 'Hugging Face Transformers', 'Lamini', 'FAISS', 'Sentence Transformers'],
    highlights: ['Finalist: top 3 of 15+ teams', 'Grounded answers, fewer hallucinations', 'Token-efficient prompting'], metric: 'Top 3', metricLabel: 'of 15+ teams' },
]

export const experience = [
  { org: 'Eduskills, India', role: 'AICTE AI Intern', date: 'Remote · Apr – Jun 2026', text: 'Engineered Retrieval-Augmented Generation (RAG) applications using FAISS, Chroma, and Pinecone, and developed ReAct-based AI agents with tool calling, memory, and multi-step reasoning. Applied advanced prompt engineering and LLM evaluation using BLEU, ROUGE, and BERTScore, alongside techniques for hallucination mitigation, bias detection, responsible AI, multimodal GenAI, model serving, and deployment.' },
  { org: 'IBM, India', role: 'AICTE AI & Cloud Intern', date: 'Remote · Jul – Aug 2025', text: 'Developed a cloud-based AI capstone using IBM Watson Studio, implementing RAG and deep-agent architectures, achieving 90%+ response relevance across evaluated queries. Applied MLOps practices across model development, evaluation, serving, and deployment, while building predictive models with 85%+ prediction accuracy for data-driven decision support.' },
  { org: 'Google for Developers, India', role: 'AICTE AI/ML Intern', date: 'Remote · Apr – Jun 2025', text: 'Worked on computer vision and deep learning modules involving object detection, image classification, and TensorFlow-based model development. Applied foundational CNN-based image processing and model evaluation techniques to AI/ML tasks.' },
]
export const credentials: { label: string; href?: string }[] = [
  { label: 'PyTorch Bootcamp – OpenCV', href: 'https://courses.opencv.org/certificates/c1e108a819214a30bb5e2d1d12d32a90' },
  { label: 'Linux Essentials Certification', href: 'https://www.netacad.com/certificates/?issuanceId=29ad132b-145d-48a1-a3ab-431c02a7e02c' },
  { label: 'Vision Language Models (VLM) Bootcamp – OpenCV', href: 'https://courses.opencv.org/certificates/4dae49d669cd4e64a1ab6170cf606f32' },
  { label: 'TensorFlow Keras Bootcamp – OpenCV', href: 'https://courses.opencv.org/certificates/e780da2def15423196a6cfb2baa95f35' },
  { label: 'Deloitte Data Analytics', href: 'https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/9PBTqmSxAf6zZTseP/io9DzWKe3PTsiS6GG_9PBTqmSxAf6zZTseP_JsrBWLsvMpL9rXhym_1754074798162_completion_certificate.pdf' },
  { label: 'CS302: Software Engineering', href: 'https://learn.saylor.org/admin/tool/certificate/index.php?code=7700237341SA' },
  { label: 'CS401: Operating Systems', href: 'https://learn.saylor.org/admin/tool/certificate/index.php?code=9188581389SA' },
  { label: 'Anthropic – AI Fluency for Creative Work', href: 'https://verify.skilljar.com/c/gzdrr3yqwr5d' },
  { label: 'Anthropic – Claude 101', href: 'https://verify.skilljar.com/c/ircmysotsd7v' },
  { label: 'Credly Profile', href: CREDLY },
  { label: 'Oracle – Java Course Certificate' },
  { label: 'Oracle – SQL Course Certificate' },
]

export const education = [
  { school: 'MVSR Engineering College (Osmania University)', degree: 'B.E. Computer Engineering (AI & ML)', date: 'Bachelor\'s', courses: ['ML Algorithms', 'NLP', 'LLMs', 'AI Agents', 'Automata', 'Image Processing', 'Computer Vision'] },
  { school: 'TKR Engineering College', degree: 'Diploma in Computer Science', date: 'Diploma', courses: ['OS', 'RDBMS', 'DSA', 'C', 'Java', 'Python', 'Computer Architecture', 'OOP'] },
  { school: 'Delhi Public School, Hyderabad', degree: 'Secondary Education', date: 'Schooling', courses: [] },
]

export const roles = ['All Skills', 'AI & Agentic Systems', 'Computer Vision & ML', 'Backend & MLOps', 'Full-Stack & Product Design'] as const
export type Role = (typeof roles)[number]
const AI: Role = 'AI & Agentic Systems', CV: Role = 'Computer Vision & ML', BE: Role = 'Backend & MLOps', FS: Role = 'Full-Stack & Product Design'
type Skill = { name: string; roles: Role[] }
const sk = (names: string[], r: Role[]): Skill[] => names.map(name => ({ name, roles: r }))

export const toolkit: { title: string; items: Skill[] }[] = [
  { title: 'AI, LLMs & Agents', items: [
    ...sk(['RAG Pipelines', 'AI Agents', 'ReAct Workflows', 'Prompt Engineering', 'LLM Evaluation'], [AI]),
    { name: 'AI Integrations', roles: [AI, BE, FS] }, { name: 'Hugging Face', roles: [AI, CV] } ] },
  { title: 'ML & Computer Vision', items: [
    ...sk(['PyTorch', 'TensorFlow', 'Keras'], [CV, AI]),
    ...sk(['OpenCV', 'Scikit-learn', 'CNNs', 'Object Detection', 'Image Segmentation', 'Supervised & Unsupervised ML'], [CV]) ] },
  { title: 'Backend, Systems & Data', items: [
    { name: 'Python', roles: [BE, AI, CV] },
    ...sk(['Java', 'C', 'SQL', 'FastAPI', 'Flask', 'SpringBoot', 'REST APIs', 'SQLAlchemy', 'PostgreSQL', 'Linux Kernel', 'DSA'], [BE]),
    ...sk(['FAISS', 'Chroma', 'Pinecone'], [AI, BE]),
    { name: 'MLOps', roles: [BE, AI, CV] }, { name: 'ML Data Workflows', roles: [BE, CV] } ] },
  { title: 'Frontend & Product Design', items: [
    ...sk(['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'HTML', 'CSS', 'Figma', 'Framer', 'Maze', 'Notion', 'UX Research', 'Prototyping', 'Information Architecture', 'Data-Informed Design'], [FS]),
    ...sk(['AI Product Architecture', 'AI/ML Product Design'], [FS, AI]) ] },
  { title: 'DevOps, QA & Analytics', items: [
    ...sk(['Docker', 'Jenkins', 'Git', 'GitHub'], [BE, FS]),
    ...sk(['VS Code', 'Playwright', 'Alteryx', 'Power BI', 'Arduino IDE'], [BE]),
    { name: 'n8n', roles: [AI, BE] } ] },
]
