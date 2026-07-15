"use client";

import { useState } from "react";

interface SkillsInputProps {
  maxSkills?: number;
  initialSkills?: string[];
  name?: string;
}

export function SkillsInput({
  maxSkills = 5,
  initialSkills = [],
  name = "skills",
}: SkillsInputProps) {
  const [skills, setSkills] = useState<string[]>(initialSkills);
  const [input, setInput] = useState("");

  function addSkill() {
    const value = input.trim();
    if (!value || skills.includes(value) || skills.length >= maxSkills) return;
    setSkills((prev) => [...prev, value]);
    setInput("");
  }

  function removeSkill(skill: string) {
    setSkills((prev) => prev.filter((item) => item !== skill));
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Enter") {
      event.preventDefault();
      addSkill();
    }
  }

  return (
    <div className="space-y-2">
      <label htmlFor="skills-input" className="block text-sm font-medium text-navy-900">
        Skills
      </label>
      <div className="flex gap-2">
        <input
          id="skills-input"
          type="text"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="e.g. Silver service"
          disabled={skills.length >= maxSkills}
          className="flex-1 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-navy-900 placeholder:text-slate-400 transition focus:border-navy-600 focus:ring-2 focus:ring-navy-600/20 focus:outline-none disabled:opacity-50"
        />
        <button
          type="button"
          onClick={addSkill}
          disabled={!input.trim() || skills.length >= maxSkills}
          className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-navy-900 transition hover:border-navy-600/30 disabled:opacity-50"
        >
          Add
        </button>
      </div>
      <p className="text-xs text-slate-400">
        Add up to {maxSkills} skills. Press Enter or click Add.
      </p>

      {skills.length > 0 && (
        <div className="flex flex-wrap gap-2 pt-1">
          {skills.map((skill) => (
            <span
              key={skill}
              className="inline-flex items-center gap-1.5 rounded-full bg-navy-900/5 px-3 py-1.5 text-xs font-medium text-navy-900"
            >
              {skill}
              <button
                type="button"
                onClick={() => removeSkill(skill)}
                className="text-slate-400 transition hover:text-navy-900"
                aria-label={`Remove ${skill}`}
              >
                ×
              </button>
            </span>
          ))}
        </div>
      )}

      <input type="hidden" name={name} value={JSON.stringify(skills)} />
    </div>
  );
}
