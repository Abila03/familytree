export type Gender = 'male' | 'female';

export interface FamilyMember {
  id: string;
  name: string;
  relationTitle?: string; // misal: Kakek, Nenek, Ayah, Ibu, Anak
  gender: Gender;
  birthDate?: string;
  deathDate?: string;
  avatarUrl?: string;
  spouse?: FamilyMember; // Pasangan/Suami/Istri
  children?: FamilyMember[]; // Anak-anak
  bio?: string;
}
