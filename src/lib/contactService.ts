import { profile } from '../data/portfolio';

export interface ContactPayload {
  name: string;
  email: string;
  topic: string;
  message: string;
  honeypot?: string;
}

export interface ContactResult {
  ok: boolean;
  needsActivation?: boolean;
  error?: string;
}

/**
 * Sends a portfolio inquiry directly from the browser without opening a mail client.
 *
 * Priority:
 * 1. Web3Forms (`VITE_WEB3FORMS_ACCESS_KEY`) — if configured in `.env` / Vercel.
 * 2. FormSubmit AJAX (zero-config default) — sends straight to `VITE_FORMSUBMIT_ID`
 *    (recommended hashed token after first activation) or `profile.email`.
 */
export async function sendContactMessage(
  payload: ContactPayload
): Promise<ContactResult> {
  // Honeypot spam trap: silently succeed for bots without hitting any external endpoint
  if (payload.honeypot && payload.honeypot.trim().length > 0) {
    return { ok: true };
  }

  const name = payload.name.trim();
  const email = payload.email.trim();
  const topic = payload.topic.trim();
  const message = payload.message.trim();
  const subject = `[Portfolio] ${topic} — ${name}`;

  const web3FormsKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY?.trim();

  if (web3FormsKey) {
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: web3FormsKey,
          subject,
          from_name: name,
          replyto: email,
          name,
          email,
          topic,
          message,
        }),
      });

      const data = (await response.json().catch(() => null)) as
        | { success?: boolean; message?: string }
        | null;

      if (response.ok && data?.success) {
        return { ok: true };
      }

      return {
        ok: false,
        error:
          data?.message ||
          'Could not deliver your message right now. Please try again.',
      };
    } catch {
      return {
        ok: false,
        error:
          'Network error while sending your message. Please check your connection and try again.',
      };
    }
  }

  // Zero-config FormSubmit AJAX endpoint
  const formSubmitTarget =
    import.meta.env.VITE_FORMSUBMIT_ID?.trim() || profile.email;
  const endpoint = `https://formsubmit.co/ajax/${encodeURIComponent(formSubmitTarget)}`;

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        name,
        email,
        topic,
        message,
        _subject: subject,
        _replyto: email,
        _template: 'table',
        _captcha: 'false',
        _honey: '',
        _url: `${profile.websiteUrl}/#contact`,
      }),
    });

    const data = (await response.json().catch(() => null)) as
      | { success?: boolean | string; message?: string }
      | null;

    const succeeded = data?.success === true || data?.success === 'true';
    const responseMessage = typeof data?.message === 'string' ? data.message : '';

    if (response.ok && succeeded) {
      return { ok: true };
    }

    if (/activat/i.test(responseMessage)) {
      return {
        ok: false,
        needsActivation: true,
        error:
          'This inbox is awaiting one-time activation. Please try again shortly or reach out directly via email.',
      };
    }

    return {
      ok: false,
      error:
        responseMessage ||
        'The message service could not complete your request right now. Please try again.',
    };
  } catch {
    return {
      ok: false,
      error:
        'Network error while sending your message. Please check your connection and try again.',
    };
  }
}
