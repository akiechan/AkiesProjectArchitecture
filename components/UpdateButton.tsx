'use client';

import { useState } from 'react';

const commands: Record<string, string> = {
  all: 'claude "Analyze all projects in ~/claude-playground/ and update the architecture site at ~/claude-playground/my-project-architecture/"',
  kanjikids: 'claude "Analyze ~/claude-playground/kanjikids/ and update ~/claude-playground/my-project-architecture/ with current architecture"',
  pillio: 'claude "Analyze ~/claude-playground/pillio/ and update ~/claude-playground/my-project-architecture/ with current architecture"',
  planmykids: 'claude "Analyze ~/claude-playground/planmykids/ and update ~/claude-playground/my-project-architecture/ with current architecture"',
};

export default function UpdateButton({ project, label }: { project: string; label?: string }) {
  const [copied, setCopied] = useState(false);

  const handleClick = () => {
    navigator.clipboard.writeText(commands[project] || commands.all).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <button
      className={`update-btn${copied ? ' copied' : ''}`}
      onClick={handleClick}
    >
      {copied ? 'Copied!' : (label || 'Update Architecture')}
    </button>
  );
}
