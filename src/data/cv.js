export const profile = {
  name: 'Ganesh K',
  role: 'Junior Data Scientist & Generative AI Engineer',
  location: 'Chennai, India',
  email: 'ganeshkrishnadoss@gmail.com',
  linkedin: 'https://www.linkedin.com/in/ganeshkrishnadoss',
  github: 'https://github.com/GaneshK',
  resume: '/Ganesh_K_Resume.pdf',
}

export const facts = [
  { k: 'Now', v: 'Junior Data Scientist, Indium Software' },
  { k: 'Focus', v: 'RAG, multi-agent systems, document extraction' },
  { k: 'Certified', v: 'Claude Certified Architect · Databricks GenAI Engineer' },
  { k: 'Published', v: '2 IEEE conference papers' },
]

export const experience = [
  {
    company: 'Indium Software',
    role: 'Junior Data Scientist',
    when: 'Aug 2025 – now',
    year: '2025',
    place: 'Chennai',
    lead: 'Building an enterprise AI Investment Analyst that reads SEC filings, talks to live market data and writes scored equity reports.',
    points: [
      'Built document agents with multi-stage RAG that pull financial indicators and sentiment out of dense 10-Ks, 10-Qs and Form 4s, backed by Qdrant.',
      'Designed the quantitative research layer as a multi-agent system, writing custom MCP servers that stream Yahoo Finance data and render interactive charts.',
      'Prototyped GraphRAG: knowledge-graph ontologies plus dense retrieval for multi-hop questions across messy corporate corpora.',
      'Built automated equity-research reports that score a company across several dimensions, fact-check each section against its sources, and flag missing evidence instead of guessing.',
      'Shipped reusable GenAI accelerators now used across engineering teams to standardise agentic workflows.',
      'Walked US enterprise clients through architecture and live demos, turning business asks into production designs.',
      'Wrote async FastAPI microservices with their frontends and ran containerised CI/CD on AWS.',
      'Built PySpark pipelines on Azure Databricks that land raw market data in Bronze, Silver and Gold Delta tables.',
      'Set up Databricks Vector Search for hybrid retrieval, Unity Catalog for governance and lineage, and MLflow for prompt experiments and evals.',
    ],
    stack: ['LangGraph', 'MCP', 'Qdrant', 'GraphRAG', 'FastAPI', 'Redis', 'Databricks', 'MLflow', 'AWS'],
  },
  {
    company: 'Pi One Technologies',
    role: 'Software Engineer Intern',
    when: 'Jun – Aug 2025',
    year: '2025',
    place: 'Chennai',
    lead: 'Worked on a real-time Catastrophic Alert Tool used in disaster and incident response.',
    points: [
      'Built state-managed Angular interfaces for live alerting workflows.',
      'Wrote Flask REST APIs wired to SSML text-to-speech engines for real-time emergency audio broadcasts.',
      'Modelled incident thresholds, notification rules and high-frequency dispatch audit logs in PostgreSQL.',
    ],
    stack: ['Angular', 'Flask', 'SSML / TTS', 'PostgreSQL'],
  },
  {
    company: 'Zoho Corporation',
    role: 'AI Engineer Intern, Zoho CRM',
    when: 'Feb – Apr 2025',
    year: '2025',
    place: 'Chennai',
    lead: 'Built a resume extraction and summarisation engine for Zoho CRM.',
    points: [
      'Used LangChain with Groq-hosted open-weights LLMs to cut resume parsing turnaround.',
      'Built the OCR layer with OpenCV binarisation and PyTesseract for multi-column, low-resolution resumes.',
      'Added Qwen and DeepL translation so international resumes keep their structure across scripts.',
    ],
    stack: ['LangChain', 'Groq', 'OpenCV', 'PyTesseract', 'DeepL'],
  },
  {
    company: 'Zoho Corporation',
    role: 'Web Developer Intern, Zoho Projects',
    when: 'May – Jun 2023',
    year: '2023',
    place: 'Chennai',
    lead: 'Front-end work on Zoho Projects dashboards.',
    points: [
      'Built and improved UI components and responsive dashboards in React and Tailwind CSS.',
      'Fixed UI regressions, reviewed code and shipped production front-end code in agile sprints.',
    ],
    stack: ['React', 'Tailwind CSS'],
  },
]

export const projects = [
  {
    id: 'analyst',
    title: 'AI Investment Analyst',
    context: 'Indium Software, enterprise platform',
    summary:
      'A research workspace for investment teams. Ask about a company and a LangGraph RAG pipeline answers from its 10-Ks, 10-Qs, 8-Ks and Form 4s, checks every figure against the filing, and links each citation to the exact page. Market questions go to a supervisor agent that hands them to nine specialists, and the platform can turn all of it into a scored, source-checked research report.',
    proof: [
      { n: '9', label: 'specialist agents behind one LangGraph supervisor, fed by 5 MCP servers' },
      { n: '594', label: 'backend tests across about 53k lines of Python, run in CI on every push' },
      { n: '~50', label: 'active users on one 8 vCPU server, with long runs on Redis job queues' },
    ],
    details: [
      'Investment Analyst retrieval is filing-type aware and fiscal-calendar aware: a latest-quarter question searches 10-Qs, an annual-report question searches 10-K and 20-F together. It uses hybrid dense and BM25 search in Qdrant with re-ranking, and warns when a comparison spans mismatched fiscal calendars.',
      'Investment Analyst produces structured equity-research reports: each section is scored, fact-checked against its sources and revised when a figure is unsupported, and anything that cannot be confirmed is reported as missing rather than guessed. Scenario (bull, base, bear), macroeconomic and insider-trading analyses run on the same retrieval pipeline.',
      'The quant layer is a LangGraph supervisor routing to agents for tickers, stock data, technical analysis (SMA, RSI, MACD, Bollinger bands), research and analyst ratings, deterministic options analytics (put/call ratio, IV skew, unusual volume), read-only Postgres queries, market-data APIs and user-connected MCP servers, with write tools blocked unless allowed. Five MCP servers built with FastMCP serve Yahoo Finance, technical, research, options and Postgres tools.',
      'Uploaded documents (PDFs, scans, photos, Excel, Word, PowerPoint) are read with local OCR first, checked with finance arithmetic, and held for a person to approve before they are indexed. Connectors import from SharePoint, Google Drive, OneDrive, S3, Azure Blob, SFTP and Confluence, and typed or handwritten analyst notes are searchable beside the filings.',
      'The Investment Analyst platform runs FastAPI with Redis and Arq workers, PostgreSQL with 34 Alembic migrations, and a React 19 and TypeScript UI. It supports OpenAI, Anthropic, Gemini, Ollama and OpenAI-compatible models with per-user encrypted keys, tracks token spend per run and portfolio, re-runs analyses on a schedule or when a new filing lands, and ships with Docker Compose and GitHub Actions CI.',
    ],
    stack: ['LangGraph', 'FastMCP', 'Qdrant', 'PostgreSQL', 'Redis + Arq', 'FastAPI', 'React 19', 'Docker'],
    schematic: {
      nodes: [
        { id: 'sec', x: 100, y: 50, label: 'SEC EDGAR · uploads', kind: 'doc' },
        { id: 'qd', x: 100, y: 150, label: 'Qdrant hybrid', kind: 'store' },
        { id: 'mcp', x: 100, y: 250, label: '5 MCP servers' },
        { id: 'rag', x: 285, y: 100, label: 'RAG graph', kind: 'hub' },
        { id: 'sup', x: 285, y: 215, label: 'Quant supervisor', kind: 'hub' },
        { id: 'chk', x: 455, y: 100, label: 'Figure check' },
        { id: 'out', x: 490, y: 215, label: 'Cited answer + report', kind: 'out' },
      ],
      edges: [['sec', 'qd'], ['qd', 'rag'], ['rag', 'chk'], ['chk', 'out'], ['mcp', 'sup'], ['sup', 'out'], ['rag', 'sup']],
    },
  },
  {
    id: 'pagewise',
    title: 'Pagewise',
    context: 'Newest: document extraction platform, 2026',
    summary:
      'Drop in any PDF, digital or scanned, typed or handwritten, and get every field, table and checkbox back as JSON, each value pinned to the spot on the page it came from. Code reads digital pages for free. Scans go to a local OCR engine first, and only the doubtful lines are sent to two vision models that have to agree. Whatever they disagree on lands in a keyboard-driven review queue instead of slipping through.',
    proof: [
      { n: '2,200', label: 'table cells read from a 68-page 10-Q with zero model calls' },
      { n: '98%', label: 'exact on a 50-value prior-authorisation form, with 0 silent errors' },
      { n: '348', label: 'offline tests behind about 12k lines of Python' },
    ],
    details: [
      'Pagewise routes every page to the cheapest reader that can prove it read it: embedded text read by code, a local OCR engine (Tesseract, RapidOCR, PaddleOCR or docTR), or two vision models compared line by line. Economy, Balanced and Accuracy strategies plus a token cap per document control what a file costs.',
      'Pagewise proves digital tables are complete: every number printed in a table region must appear in the extracted cells, otherwise the table is retried with another finder or flagged for review. Bordered tables, merged cells and two-level headers are rebuilt from the ruling lines.',
      'For scans and handwriting, Pagewise straightens tilted pages, finds printed table rules with OpenCV, reads checkboxes from the pixels rather than trusting a model, and settles disputed values with one focused third look. NPI check digits, ICD-10 and CPT formats and date-of-birth rules catch healthcare errors.',
      'Pagewise supports OpenAI, Anthropic, Gemini, Ollama and any OpenAI-compatible server, has a local-only mode where nothing leaves the machine, stores provider keys encrypted with Fernet, and ships with Docker Compose. Templates are optional: fields are discovered automatically, and a reviewed document can be saved as a reusable document type.',
      'The Pagewise review screen shows the source PDF beside the extracted values, highlights where each value was found, and steps through flagged values with j, k and Enter. Accuracy is measured with an eval harness that scores silent errors on clean, noisy and fax-quality copies of real documents.',
    ],
    stack: ['FastAPI', 'PyMuPDF', 'OpenCV', 'Tesseract · PaddleOCR · docTR', 'Vision LLMs', 'React', 'Docker'],
    schematic: {
      nodes: [
        { id: 'pdf', x: 70, y: 150, label: 'Any PDF', kind: 'doc' },
        { id: 'rt', x: 195, y: 150, label: 'Page router', kind: 'hub' },
        { id: 'code', x: 335, y: 50, label: 'Code (digital)' },
        { id: 'ocr', x: 335, y: 150, label: 'Local OCR' },
        { id: 'vlm', x: 335, y: 250, label: '2 vision models' },
        { id: 'chk', x: 490, y: 150, label: 'Cross-check' },
        { id: 'out', x: 490, y: 255, label: 'Review queue', kind: 'out' },
        { id: 'json', x: 490, y: 50, label: 'fields.json', kind: 'out' },
      ],
      edges: [['pdf', 'rt'], ['rt', 'code'], ['rt', 'ocr'], ['rt', 'vlm'], ['ocr', 'vlm'], ['code', 'chk'], ['ocr', 'chk'], ['vlm', 'chk'], ['chk', 'json'], ['chk', 'out']],
    },
  },
  {
    id: 'contractiq',
    title: 'ContractIQ',
    context: 'Contract intelligence platform',
    summary:
      'Upload a contract and watch the analysis stream in over SSE. Every clause lands in a knowledge graph with its lineage, so you can ask questions in plain English and see where the answer came from. A Synthetic Data Studio generates and versions test contracts straight into the graph.',
    stack: ['SSE', 'Knowledge graphs', 'LLM Q&A', 'Synthetic data'],
    schematic: {
      nodes: [
        { id: 'c', x: 60, y: 90, label: 'Contract PDF', kind: 'doc' },
        { id: 'sse', x: 210, y: 90, label: 'SSE analysis' },
        { id: 'kg', x: 380, y: 150, label: 'Knowledge graph', kind: 'hub' },
        { id: 'qa', x: 525, y: 90, label: 'Ask in English', kind: 'out' },
        { id: 'lin', x: 525, y: 210, label: 'Clause lineage', kind: 'out' },
        { id: 'syn', x: 210, y: 240, label: 'Synthetic Data Studio' },
      ],
      edges: [['c', 'sse'], ['sse', 'kg'], ['syn', 'kg'], ['kg', 'qa'], ['kg', 'lin']],
    },
  },
  {
    id: 'lakehouse',
    title: 'Lakehouse Financial Q&A',
    context: 'Azure Databricks, end to end',
    summary:
      'A governed RAG system that lives inside the Lakehouse. Filings move through Delta tables, Unity Catalog controls who sees what, Vector Search does hybrid retrieval, and MLflow tracks every prompt and eval run.',
    stack: ['Delta Lake', 'Unity Catalog', 'Vector Search', 'MLflow', 'PySpark'],
    schematic: {
      nodes: [
        { id: 'b', x: 60, y: 150, label: 'Bronze', kind: 'store' },
        { id: 's', x: 180, y: 150, label: 'Silver', kind: 'store' },
        { id: 'g', x: 300, y: 150, label: 'Gold', kind: 'store' },
        { id: 'vs', x: 430, y: 150, label: 'Vector Search', kind: 'hub' },
        { id: 'rag', x: 535, y: 150, label: 'RAG answers', kind: 'out' },
        { id: 'uc', x: 240, y: 50, label: 'Unity Catalog governance', kind: 'band' },
        { id: 'ml', x: 490, y: 250, label: 'MLflow evals' },
      ],
      edges: [['b', 's'], ['s', 'g'], ['g', 'vs'], ['vs', 'rag'], ['rag', 'ml']],
    },
  },
  {
    id: 'tender',
    title: 'Tender Automation for MSMEs',
    context: 'Multi-agent backend',
    summary:
      'Small manufacturers lose bids to paperwork. These agents scrape government portals, read the tender PDFs, and draft the compliance checklist and proposal for them.',
    stack: ['LangGraph', 'GPT-4o', 'FastAPI', 'pgvector'],
    schematic: {
      nodes: [
        { id: 'p', x: 60, y: 80, label: 'Gov. portals', kind: 'doc' },
        { id: 'sc', x: 200, y: 80, label: 'Scraper agent' },
        { id: 'pa', x: 340, y: 80, label: 'Parser agent' },
        { id: 'pg', x: 340, y: 210, label: 'pgvector', kind: 'store' },
        { id: 'ck', x: 505, y: 60, label: 'Compliance checklist', kind: 'out' },
        { id: 'pr', x: 505, y: 170, label: 'Proposal draft', kind: 'out' },
      ],
      edges: [['p', 'sc'], ['sc', 'pa'], ['pa', 'pg'], ['pa', 'ck'], ['pg', 'pr'], ['pa', 'pr']],
    },
  },
]

export const papers = [
  {
    title: 'Deep Learning Based Detection and Classification of Gastrointestinal Diseases',
    venue: 'IEEE ICECIE, Pattaya, Thailand',
    when: 'Oct 2024',
    note: 'Transfer learning and CNNs on endoscopic images for early-stage GI abnormalities.',
  },
  {
    title: 'Distributed Machine Learning Based Intrusion Detection in IoT',
    venue: 'IEEE ICPECTS, Chennai',
    when: 'Nov 2024',
    note: 'A distributed detector for abnormal packet telemetry across edge IoT devices.',
  },
]

export const certs = [
  { title: 'Claude Certified Architect', note: 'Agentic orchestration, tool design, MCP servers, production LLM reliability.' },
  { title: 'Databricks Certified Generative AI Engineer Associate', note: 'Lakehouse AI, Vector Search, Mosaic AI Agent Framework, MLflow evaluation.' },
  { title: 'Deep Learning Specialization, Coursera', note: 'Neural networks, tuning, CNNs, sequence models.' },
]

export const honors = [
  { title: '4th place, global finals', note: 'SEATECH International Hackathon, Universiti Teknologi PETRONAS, Malaysia, 2023.' },
  { title: 'Chairman, IEEE ITS Society student chapter', note: '2024–25. Ran national symposiums, LLM workshops and hackathons for 500+ participants.' },
  { title: 'Vice Chairman, IEEE Student Branch', note: 'Mentored juniors in ML, research writing and competitive programming.' },
]

export const education = [
  { school: 'Sri Sairam Engineering College', what: 'B.E. Computer Science and Engineering', score: 'CGPA 8.59 / 10', when: '2021 – 2025' },
  { school: 'Chinmaya Vidyalaya', what: 'Higher Secondary Certificate', score: '97.6%', when: '2021' },
]

export const skills = [
  ['Lakehouse', 'Azure Databricks, Delta Lake, Unity Catalog, PySpark, Medallion architecture'],
  ['GenAI & MLOps', 'LangGraph, LangChain, multi-agent systems, MCP, RAG, GraphRAG, Vector Search, MLflow, Mosaic AI'],
  ['ML & vision', 'PyTorch, TensorFlow, scikit-learn, Transformers, OpenCV, YOLO'],
  ['Document AI', 'OCR with Tesseract, PaddleOCR, docTR and RapidOCR, PyMuPDF, table and checkbox extraction, vision-language models (GPT-4.1, Claude, Gemini, Qwen2.5-VL on Ollama)'],
  ['Backend', 'Python, SQL, C++, Java, JavaScript, FastAPI, Flask, REST, Server-Sent Events'],
  ['Data & cloud', 'PostgreSQL, Qdrant, MySQL, MongoDB, AWS (EC2, ECS, ECR, IAM), Azure OpenAI, Docker, CI/CD'],
]

/* The corpus for "Ask my résumé": passages lifted from the CV, each with its source. */
export const corpus = [
  { src: 'Summary', text: 'Generative AI and data science engineer who designs and deploys enterprise multi-agent architectures, advanced RAG systems and Lakehouse-native data pipelines. Published IEEE researcher working in Python, PyTorch, LangGraph and custom Model Context Protocol (MCP) integrations, with containerised deployment on AWS and Azure. Builds document extraction systems that read digital and scanned PDFs, tables, checkboxes and handwriting.' },
  ...experience.flatMap((e) =>
    e.points.map((p) => ({ src: `${e.company} · ${e.role}`, text: p })),
  ),
  ...projects.map((p) => ({ src: `Project · ${p.title}`, text: p.summary + ' Stack: ' + p.stack.join(', ') + '.' })),
  ...projects.flatMap((p) => (p.details || []).map((d) => ({ src: `Project · ${p.title}, in depth`, text: d }))),
  ...projects.flatMap((p) => (p.proof || []).map((m) => ({ src: `Project · ${p.title}, results`, text: `${p.title}: ${m.n} ${m.label}.` }))),
  ...papers.map((p) => ({ src: `Paper · ${p.venue}, ${p.when}`, text: `${p.title}. ${p.note}` })),
  ...certs.map((c) => ({ src: 'Certification', text: `${c.title}. ${c.note}` })),
  ...honors.map((h) => ({ src: 'Honors & leadership', text: `${h.title}. ${h.note}` })),
  ...education.map((e) => ({ src: 'Education', text: `${e.what} at ${e.school}, ${e.when}. ${e.score}.` })),
  ...skills.map(([k, v]) => ({ src: `Skills · ${k}`, text: v + '.' })),
  { src: 'Personal', text: 'Based in Chennai, Tamil Nadu, India. Speaks English (professional), Tamil (native) and Telugu (conversational). Plays tennis and badminton.' },
]

export const presetQuestions = [
  'Has he shipped RAG to production?',
  'Experience with Databricks?',
  'What does he know about MCP and agents?',
  'Has he built multi-agent systems?',
  'Can he read scanned or handwritten documents?',
  'Any published research?',
  'Where is he based and what languages?',
]
