'use server';

import { contactSchema } from '@/models/schemas/contact-schema';
import type { ActionResult } from '@/models/types';

export async function submitContactForm(formData: FormData): Promise<ActionResult> {
  const raw = {
    name: formData.get('name'),
    organization: formData.get('organization'),
    institutionType: formData.get('institutionType'),
    email: formData.get('email'),
    message: formData.get('message'),
  };

  const result = contactSchema.safeParse(raw);

  if (!result.success) {
    const fieldErrors = result.error.flatten().fieldErrors as Partial<Record<string, string[]>>;
    return {
      success: false,
      error: 'Veuillez corriger les erreurs dans le formulaire.',
      fieldErrors,
    };
  }

  const { name, organization, institutionType, email, message } = result.data;

  // TODO: Remplacer par l'envoi d'email réel (ex: Resend, Nodemailer, ou webhook CRM)
  // Exemple: await sendEmail({ to: 'contact@antoka.mg', subject: `Demande de démo — ${name}`, ... })
  console.log('[Antoka Verify] Nouvelle demande de démo:', {
    name,
    organization,
    institutionType,
    email,
    message,
    receivedAt: new Date().toISOString(),
  });

  // Simulate a short processing delay
  await new Promise((resolve) => setTimeout(resolve, 300));

  return { success: true };
}
