import { z } from 'zod';

export const contactSchema = z.object({
  name: z
    .string()
    .min(2, 'Le nom doit contenir au moins 2 caractères')
    .max(100, 'Le nom est trop long'),
  organization: z
    .string()
    .min(2, "Le nom de l'organisation doit contenir au moins 2 caractères")
    .max(200, "Le nom de l'organisation est trop long"),
  institutionType: z.enum(['banque', 'imf', 'mobile_money', 'regulateur', 'integrateur', 'autre'], {
    message: "Veuillez sélectionner un type d'institution",
  }),
  email: z
    .string()
    .email('Adresse email invalide')
    .max(200, 'Email trop long'),
  message: z
    .string()
    .min(20, 'Le message doit contenir au moins 20 caractères')
    .max(2000, 'Le message est trop long'),
});

export type ContactSchema = z.infer<typeof contactSchema>;

export const institutionTypeLabels: Record<ContactSchema['institutionType'], string> = {
  banque: 'Banque commerciale',
  imf: 'Institution de microfinance (IMF)',
  mobile_money: 'Opérateur Mobile Money',
  regulateur: 'Régulateur / Institution publique',
  integrateur: 'Intégrateur technique / ESN',
  autre: 'Autre',
};
