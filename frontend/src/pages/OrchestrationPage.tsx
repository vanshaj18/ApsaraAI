import React, { useEffect, useState } from "react";
import { Bot, Database, Pause, Play, RotateCcw, Sparkles, UserRound } from "lucide-react";

const agentTasks = [
  { title: "Research agent", detail: "Gathering market and account signals" },
  { title: "Analysis agent", detail: "Evaluating opportunities and patterns" },
  { title: "Execution agent", detail: "Preparing actions across connected tools" },
];

const OrchestrationPage: React.FC = () => {
  const [approved, setApproved] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!approved) return;
    const timer = window.setTimeout(() => setCompleted(true), 2400);
    return () => window.clearTimeout(timer);
  }, [approved]);

  const approve = () => {
    if (approved) return;
    setApproved(true);
  };

  const reset = () => {
    setApproved(false);
    setCompleted(false);
  };

  const executionStatus = completed ? "Completed" : approved ? "Executing" : "Awaiting approval";
  const executionText = completed
    ? "Execution confirmed. Results returned to shared business context."
    : approved
      ? "Approved action is being passed to connected systems."
      : "Approved actions return to connected systems and workflows.";

  return (
    <main className="orc-page">
      <section className="lp-shell orc-intro">
        <div>
          <p className="orc-eyebrow">AI + Human Orchestration</p>
          <h1>Work moves. Intelligence connects.</h1>
          <p className="orc-subtitle">
            Agents execute in parallel. People guide decisions. Every action stays connected to business context.
          </p>
        </div>
        <p className="orc-live">
          <span aria-hidden="true" />
          Workflow active
        </p>
      </section>

      <section className={`lp-shell orc-flow${paused ? " is-paused" : ""}`} aria-label="Human and agent workflow">
        <div className="orc-node orc-source">
          <div className="orc-source-label">
            <span className="orc-icon" aria-hidden="true">
              <Database size={18} />
            </span>
            <div>
              <p className="orc-node-title">Connected business data</p>
              <p className="orc-node-desc">CRM · Marketing · Finance · Customer · Documents</p>
            </div>
          </div>
          <span className="orc-tag">Live signals</span>
        </div>

        <div className="orc-connector" aria-hidden="true">
          <span className="orc-packet" />
          <span className="orc-packet" />
          <span className="orc-packet" />
        </div>

        <div className="orc-engine">
          <span className="orc-engine-icon" aria-hidden="true">
            <Sparkles size={18} />
          </span>
          <p className="orc-engine-title">Orchestration engine</p>
          <p className="orc-engine-sub">Shared context · Rules · Routing · Permissions</p>
          <div className="orc-tags">
            <span className="orc-tag">Understand</span>
            <span className="orc-tag">Coordinate</span>
            <span className="orc-tag">Assign</span>
            <span className="orc-tag">Monitor</span>
          </div>
        </div>

        <div className="orc-branch" aria-hidden="true">
          <svg viewBox="0 0 750 53" preserveAspectRatio="none">
            <path d="M375 0 V17 H185 V53 M375 17 H565 V53" />
            <circle cx="375" cy="17" r="3" />
            <circle cx="185" cy="53" r="3" />
            <circle cx="565" cy="53" r="3" />
          </svg>
        </div>
        <div className="orc-connector orc-connector-stack" aria-hidden="true">
          <span className="orc-packet" />
        </div>

        <div className="orc-workstreams">
          <article className="orc-card">
            <header className="orc-card-head">
              <span className="orc-card-icon" aria-hidden="true">
                <Bot size={16} />
              </span>
              <div>
                <h2>AI agent network</h2>
                <p>Parallel autonomous execution</p>
              </div>
              <p className="orc-status">
                <span aria-hidden="true" />
                Active
              </p>
            </header>
            {agentTasks.map((task) => (
              <div className="orc-task" key={task.title}>
                <p className="orc-task-title">{task.title}</p>
                <p className="orc-task-desc">{task.detail}</p>
                <div className="orc-progress" aria-hidden="true">
                  <span />
                </div>
              </div>
            ))}
          </article>

          <article className="orc-card orc-approval">
            <header className="orc-card-head">
              <span className="orc-card-icon" aria-hidden="true">
                <UserRound size={16} />
              </span>
              <div>
                <h2>Human team</h2>
                <p>Review and decision-making</p>
              </div>
              <p className="orc-status">
                <span aria-hidden="true" />
                {approved ? "Approved" : "In progress"}
              </p>
            </header>
            <div className="orc-task">
              <p className="orc-task-title">Team member · Marketing</p>
              <p className="orc-task-desc">Reviewing campaign performance and agent findings</p>
            </div>
            <div className="orc-task">
              <div className="orc-request">
                <div>
                  <p className="orc-request-label">{approved ? "Approval granted" : "Approval request"}</p>
                  <p className="orc-task-title">{approved ? "Campaign launch authorised" : "Approve campaign launch"}</p>
                  <p className="orc-task-desc">
                    {approved
                      ? "Human approval recorded · Agent execution released"
                      : "Agent recommendation · Budget review"}
                  </p>
                </div>
                <button type="button" className="orc-approve" onClick={approve} disabled={approved}>
                  {approved ? "Approved" : "Approve"}
                </button>
              </div>
            </div>
          </article>
        </div>

        <div className="orc-execution">
          <div>
            <p className="orc-execution-title">Coordinated execution</p>
            <p className="orc-execution-sub">{executionText}</p>
          </div>
          <p className="orc-execution-status">{executionStatus}</p>
        </div>

        <div className="orc-flow-foot">
          <p>One coordinated workflow. People and agents working together.</p>
          <div className="orc-controls">
            <button type="button" onClick={() => setPaused((value) => !value)}>
              {paused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
              {paused ? "Resume animation" : "Pause animation"}
            </button>
            <button type="button" onClick={reset}>
              <RotateCcw size={14} aria-hidden="true" />
              Reset
            </button>
          </div>
        </div>
      </section>
    </main>
  );
};

export default OrchestrationPage;
