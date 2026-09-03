import type { Metadata } from "next";
import AutomationExperience from "./AutomationExperience";

export const metadata: Metadata = {
  title: "Mechanical & Automation Solutions",
  description: "Botbruz provides mechanical engineering, industrial automation, material handling, control systems and turnkey commissioning solutions for industrial operations.",
};

export default function AutomationSolutionsPage() {
  return <AutomationExperience />;
}
