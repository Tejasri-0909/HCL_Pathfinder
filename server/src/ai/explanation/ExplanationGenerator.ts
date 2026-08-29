import { EXPLANATION_TEMPLATES } from './templates';

export class ExplanationGenerator {
  generateExplanation(
    recommendation: any,
    userProfile: any,
    goal: any,
    progress: any
  ): string {
    const factors = recommendation.factors || [];
    if (factors.length === 0) {
      return 'Recommended based on your current profile and goals.';
    }

    // A simple heuristic-based explanation builder
    let explanation = `Recommended because you want to become a ${goal?.targetRole || 'professional'} `;
    
    // Find skill gap factor
    const skillGapFactor = factors.find((f: any) => f.factor === 'Skill Gap Addressed');
    if (skillGapFactor) {
      explanation += `but currently lack certain skills. ${skillGapFactor.detail} `;
    }

    // Find career alignment
    const careerFactor = factors.find((f: any) => f.factor === 'Career Path Match' || f.factor === 'Role Alignment');
    if (careerFactor) {
      explanation += `It directly aligns with your career path. `;
    }

    return explanation.trim();
  }
  
  formatTemplate(templateName: keyof typeof EXPLANATION_TEMPLATES, params: Record<string, string | number>): string {
    let template = EXPLANATION_TEMPLATES[templateName];
    for (const [key, value] of Object.entries(params)) {
      template = template.replace(`{${key}}`, String(value));
    }
    return template;
  }
}
