<a id="readme-top"></a>

<div align="center">
  <h3 align="center">Raycast</h3>
  <p align="center">
    AI-powered marketing platform with a React frontend and a multi-agent Python backend.
    <br />
    <a href="https://github.com/vanshaj18/Raycast"><strong>Repository »</strong></a>
  </p>
</div>

<details>
  <summary>Table of Contents</summary>
  <ol>
    <li>
      <a href="#about-the-project">About The Project</a>
      <ul>
        <li><a href="#built-with">Built With</a></li>
        <li><a href="#project-structure">Project Structure</a></li>
      </ul>
    </li>
    <li>
      <a href="#getting-started">Getting Started</a>
      <ul>
        <li><a href="#prerequisites">Prerequisites</a></li>
        <li><a href="#installation">Installation</a></li>
        <li><a href="#environment-variables">Environment Variables</a></li>
      </ul>
    </li>
    <li><a href="#usage">Usage</a></li>
    <li><a href="#roadmap">Roadmap</a></li>
    <li><a href="#contributing">Contributing</a></li>
    <li><a href="#license">License</a></li>
    <li><a href="#contact">Contact</a></li>
  </ol>
</details>

## About The Project

Raycast combines:

- A **frontend marketing website** (`frontend/`) built with React, Vite, TypeScript, and Tailwind CSS.
- A **backend agent system** (`backend/`) built in Python using `agno` + OpenAI-based agents for:
  - content generation (blog/social/banner/notification),
  - content policy review,
  - creative generation,
  - competitor analysis.

The frontend is currently a branded landing page (`MarketingPro` theme), while the backend contains the core agent orchestration modules and a simple runnable test entrypoint in `backend/tests.py`.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

### Built With

- React 18
- TypeScript
- Vite
- Tailwind CSS
- Python 3
- Agno
- OpenAI SDK
- Pydantic

<p align="right">(<a href="#readme-top">back to top</a>)</p>

### Project Structure

```text
Raycast/
├── frontend/                 # React + Vite marketing UI
│   ├── src/components/       # UI sections (Hero, Features, Services, etc.)
│   ├── src/styles/           # Global Tailwind-based styling
│   └── package.json
├── backend/                  # Python agent system
│   ├── agents/
│   │   ├── content_agents/
│   │   ├── policies_agent/
│   │   ├── reporter_agent/
│   │   ├── scheduler_agent/
│   │   └── ...
│   ├── error_handling/
│   ├── tests.py              # Current runnable entrypoint
│   ├── requirements.txt
│   └── .env
└── REAME_TEMPLATE.md
```

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## Getting Started

### Prerequisites

- Node.js 18+
- npm 9+
- Python 3.10+
- pip

### Installation

1. Clone the repository
   ```sh
   git clone git@github-personal:vanshaj18/Raycast.git
   cd Raycast
   ```
2. Install frontend dependencies
   ```sh
   cd frontend
   npm install
   cd ..
   ```
3. Install backend dependencies
   ```sh
   cd backend
   python3 -m venv env
   source env/bin/activate
   pip install -r requirements.txt
   cd ..
   ```

### Environment Variables

Create or update `backend/.env`:

```env
OPENAI_API_KEY=
PERPLEXITY_API_KEY=
GOOGLE_API_KEY=
OPEN_AI_KEY=
```

Notes:
- `backend/agents/content_agents/creative_agent.py` currently reads `OPEN_AI_KEY`.
- `backend/agents/compeitior_analyzer_agents/competitor_analyzer_agent.py` reads `OPENAI_API_KEY`.
- Keep both keys set until variable naming is unified in code.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## Usage

Run frontend:

```sh
cd frontend
npm run dev
```

Frontend dev server starts on `http://localhost:3000` (configured in `frontend/vite.config.ts`).

Run backend test flow:

```sh
cd backend
source env/bin/activate
python tests.py
```

You will be prompted for `content prompt:` and the script will run the content agent flow using model `gpt-4o`.

Current backend status:
- `backend/main.py` is empty.
- Some orchestration files are placeholders (`manager-block.py`, `initiator-stage.py`, `posting_agent.py`).
- `backend/tests.py` is the practical entrypoint at this time.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## Roadmap

- [ ] Add a production backend entrypoint/API (`backend/main.py`)
- [ ] Unify environment variable names (`OPENAI_API_KEY` vs `OPEN_AI_KEY`)
- [ ] Add automated tests for each agent module
- [ ] Connect frontend UI actions to backend agent workflows
- [ ] Add deployment configuration for frontend and backend

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## Contributing

1. Fork the repository
2. Create a branch (`git checkout -b feature/your-change`)
3. Commit your changes (`git commit -m "Add your change"`)
4. Push your branch (`git push origin feature/your-change`)
5. Open a Pull Request

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## License

No root license file is currently present. Add a `LICENSE` file to define project usage terms.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## Contact

Project link: `git@github-personal:vanshaj18/Raycast.git`

Repository: https://github.com/vanshaj18/Raycast

<p align="right">(<a href="#readme-top">back to top</a>)</p>
