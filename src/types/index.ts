import type { UserRole } from "./database";

export type { UserRole, CrewPosition } from "./database";

export interface NavLink {
  label: string;
  href: string;
}

export interface HowItWorksStep {
  step: number;
  title: string;
  description: string;
}

export interface RoleGuide {
  role: UserRole;
  title: string;
  subtitle: string;
  steps: HowItWorksStep[];
}

export interface AuthFormState {
  error?: string;
  success?: string;
}
