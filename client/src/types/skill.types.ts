export interface Skill {
  id: string;
  name: string;
  category: string;
}

export interface UserSkill {
  skillId: string;
  level: number;
  verified: boolean;
}
