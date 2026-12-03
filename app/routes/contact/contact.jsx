import { Button } from '~/components/button';
import { DecoderText } from '~/components/decoder-text';
import { Divider } from '~/components/divider';
import { Footer } from '~/components/footer';
import { Heading } from '~/components/heading';
import { Icon } from '~/components/icon';
import { Input } from '~/components/input';
import { Section } from '~/components/section';
import { Text } from '~/components/text';
import { tokens } from '~/components/theme-provider/theme';
import { Transition } from '~/components/transition';
import { useFormInput } from '~/hooks';
import { useRef, useState } from 'react';
import { cssProps, msToNum, numToMs } from '~/utils/style';
import { baseMeta } from '~/utils/meta';
import { Form, useActionData, useLoaderData, useNavigation } from '@remix-run/react';
import { json } from '@remix-run/cloudflare';
import config from '~/config.json';
import styles from './contact.module.css';

export const meta = () => {
  return baseMeta({
    title: 'Contact',
    description:
      'Send me a message if you are interested in discussing a project or want to connect about full stack development opportunities',
  });
};

const MAX_EMAIL_LENGTH = 512;
const MAX_MESSAGE_LENGTH = 4096;
const EMAIL_PATTERN = /(.+)@(.+){2,}\.(.+){2,}/;
const REQUEST_TIMEOUT_MS = 8000;
const DEFAULT_WEB3FORMS_ACCESS_KEY = 'f2ca3c45-41df-49a5-b7fd-9b0cf6da7a2d';

function hasConfiguredServerMailer(env) {
  return Boolean(
    env.RESEND_API_KEY ||
      (env.AWS_ACCESS_KEY_ID && env.AWS_SECRET_ACCESS_KEY && env.FROM_EMAIL)
  );
}

function validateContactInput(email, message) {
  const errors = {};

  if (!email || !EMAIL_PATTERN.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!message) {
    errors.message = 'Please enter a message.';
  }

  if (email.length > MAX_EMAIL_LENGTH) {
    errors.email = `Email address must be shorter than ${MAX_EMAIL_LENGTH} characters.`;
  }

  if (message.length > MAX_MESSAGE_LENGTH) {
    errors.message = `Message must be shorter than ${MAX_MESSAGE_LENGTH} characters.`;
  }

  return errors;
}

async function fetchWithTimeout(url, options) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

export function loader({ context }) {
  const env = context?.cloudflare?.env ?? {};
  return json({
    hasServerMailer: hasConfiguredServerMailer(env),
    web3formsAccessKey: env.WEB3FORMS_ACCESS_KEY || DEFAULT_WEB3FORMS_ACCESS_KEY,
    recipientEmail: env.EMAIL || config.email,
  });
}

export const shouldRevalidate = () => false;

export async function action({ context, request }) {
  const env = context?.cloudflare?.env ?? {};
  const recipientEmail = env.EMAIL || config.email;
  const formData = await request.formData();
  const isBot = String(formData.get('name') || '');
  const email = String(formData.get('email') || '').trim();
  const message = String(formData.get('message') || '').trim();

  // Return without sending if a bot trips the honeypot
  if (isBot) return json({ success: true });

  const errors = validateContactInput(email, message);

  if (Object.keys(errors).length > 0) {
    return json({ errors });
  }

  try {
    if (env.RESEND_API_KEY) {
      const res = await fetchWithTimeout('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${env.RESEND_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: env.FROM_EMAIL || 'Portfolio <onboarding@resend.dev>',
          to: [recipientEmail],
          reply_to: email,
          subject: `Portfolio message from ${email}`,
          text: `From: ${email}\n\n${message}`,
        }),
      });

      if (!res.ok) {
        return json({
          errors: {
            submit: `Failed to send message. Please email ${recipientEmail} directly.`,
          },
        });
      }

      return json({ success: true });
    }

    if (env.WEB3FORMS_ACCESS_KEY) {
      const res = await fetchWithTimeout('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: env.WEB3FORMS_ACCESS_KEY,
          email,
          replyto: email,
          subject: `Portfolio message from ${email}`,
          message,
          from_name: `${config.name} Portfolio`,
        }),
      });

      const data = await res.json().catch(() => null);

      if (!res.ok || !data?.success) {
        return json({
          errors: {
            submit:
              data?.message ||
              `Failed to send message. Please email ${recipientEmail} directly.`,
          },
        });
      }

      return json({ success: true });
    }

    if (env.AWS_ACCESS_KEY_ID && env.AWS_SECRET_ACCESS_KEY && env.FROM_EMAIL) {
      const { SESClient, SendEmailCommand } = await import('@aws-sdk/client-ses');
      const ses = new SESClient({
        region: env.AWS_REGION || 'us-east-1',
        credentials: {
          accessKeyId: env.AWS_ACCESS_KEY_ID,
          secretAccessKey: env.AWS_SECRET_ACCESS_KEY,
        },
      });

      await ses.send(
        new SendEmailCommand({
          Destination: {
            ToAddresses: [recipientEmail],
          },
          Message: {
            Body: {
              Text: {
                Data: `From: ${email}\n\n${message}`,
              },
            },
            Subject: {
              Data: `Portfolio message from ${email}`,
            },
          },
          Source: `Portfolio <${env.FROM_EMAIL}>`,
          ReplyToAddresses: [email],
        })
      );

      return json({ success: true });
    }

    return json({
      errors: {
        submit: `No server email key configured. Please email ${recipientEmail} directly.`,
      },
    });
  } catch (error) {
    const timedOut = error?.name === 'AbortError';
    return json({
      errors: {
        submit: timedOut
          ? `Email service timed out. Please email ${recipientEmail} directly.`
          : `Failed to send message. Please email ${recipientEmail} directly.`,
      },
    });
  }
}

export const Contact = () => {
  const errorRef = useRef();
  const email = useFormInput('');
  const message = useFormInput('');
  const initDelay = tokens.base.durationS;
  const {
    hasServerMailer = false,
    web3formsAccessKey = DEFAULT_WEB3FORMS_ACCESS_KEY,
    recipientEmail = config.email,
  } = useLoaderData() ?? {};
  const actionData = useActionData();
  const { state } = useNavigation();
  const [clientSending, setClientSending] = useState(false);
  const [clientSuccess, setClientSuccess] = useState(false);
  const [clientErrors, setClientErrors] = useState(null);

  const handleClientSubmit = async event => {
    if (hasServerMailer) return;

    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const isBot = String(formData.get('name') || '');
    const emailValue = String(formData.get('email') || '').trim();
    const messageValue = String(formData.get('message') || '').trim();

    if (isBot) {
      setClientSuccess(true);
      return;
    }

    const validationErrors = validateContactInput(emailValue, messageValue);

    if (Object.keys(validationErrors).length > 0) {
      setClientErrors(validationErrors);
      return;
    }

    setClientSending(true);
    setClientErrors(null);

    try {
      const payload = new FormData();
      payload.append('access_key', web3formsAccessKey);
      payload.append('email', emailValue);
      payload.append('replyto', emailValue);
      payload.append('subject', `Portfolio message from ${emailValue}`);
      payload.append('from_name', `${config.name} Portfolio`);
      payload.append('message', messageValue);

      const res = await fetchWithTimeout('https://api.web3forms.com/submit', {
        method: 'POST',
        body: payload,
      });

      const data = await res.json().catch(() => null);

      if (!res.ok || !data?.success) {
        setClientErrors({
          submit:
            data?.message ||
            `Could not deliver email automatically. Please email ${recipientEmail} directly.`,
        });
        return;
      }

      setClientSuccess(true);
    } catch (error) {
      const timedOut = error?.name === 'AbortError';
      setClientErrors({
        submit: timedOut
          ? `Request timed out after ${REQUEST_TIMEOUT_MS / 1000}s. Please try again or email ${recipientEmail} directly.`
          : `Network error while sending. Please email ${recipientEmail} directly.`,
      });
    } finally {
      setClientSending(false);
    }
  };

  const sending = state === 'submitting' || clientSending;
  const isSuccess = Boolean(actionData?.success || clientSuccess);
  const activeErrors = clientErrors || actionData?.errors;

  return (
    <Section className={styles.contact}>
      <Transition unmount in={!isSuccess} timeout={msToNum(tokens.base.durationM)}>
        {({ status, nodeRef }) => (
          <Form
            unstable_viewTransition
            className={styles.form}
            method="post"
            onSubmit={handleClientSubmit}
            ref={nodeRef}
          >
            <Heading
              className={styles.title}
              data-status={status}
              level={3}
              as="h1"
              style={getDelay(tokens.base.durationXS, initDelay, 0.3)}
            >
              <DecoderText text="Say hello" start={status !== 'exited'} delay={300} />
            </Heading>
            <Divider
              className={styles.divider}
              data-status={status}
              style={getDelay(tokens.base.durationXS, initDelay, 0.4)}
            />
            {/* Hidden honeypot field to identify bots */}
            <Input
              className={styles.botkiller}
              label="Name"
              name="name"
              maxLength={MAX_EMAIL_LENGTH}
            />
            <Input
              required
              className={styles.input}
              data-status={status}
              style={getDelay(tokens.base.durationXS, initDelay)}
              autoComplete="email"
              label="Your email"
              type="email"
              name="email"
              maxLength={MAX_EMAIL_LENGTH}
              {...email}
            />
            <Input
              required
              multiline
              className={styles.input}
              data-status={status}
              style={getDelay(tokens.base.durationS, initDelay)}
              autoComplete="off"
              label="Message"
              name="message"
              maxLength={MAX_MESSAGE_LENGTH}
              {...message}
            />
            <Transition
              unmount
              in={!sending && activeErrors}
              timeout={msToNum(tokens.base.durationM)}
            >
              {({ status: errorStatus, nodeRef }) => (
                <div
                  className={styles.formError}
                  ref={nodeRef}
                  data-status={errorStatus}
                  style={cssProps({
                    height: errorStatus ? errorRef.current?.offsetHeight : 0,
                  })}
                >
                  <div className={styles.formErrorContent} ref={errorRef}>
                    <div className={styles.formErrorMessage}>
                      <Icon className={styles.formErrorIcon} icon="error" />
                      {[
                        activeErrors?.email,
                        activeErrors?.message,
                        activeErrors?.submit,
                      ]
                        .filter(Boolean)
                        .join(' ')}
                    </div>
                  </div>
                </div>
              )}
            </Transition>
            <Button
              className={styles.button}
              data-status={status}
              data-sending={sending}
              style={getDelay(tokens.base.durationM, initDelay)}
              disabled={sending}
              loading={sending}
              loadingText="Sending..."
              icon="send"
              type="submit"
            >
              Send message
            </Button>
          </Form>
        )}
      </Transition>
      <Transition unmount in={isSuccess}>
        {({ status, nodeRef }) => (
          <div className={styles.complete} aria-live="polite" ref={nodeRef}>
            <Heading
              level={3}
              as="h3"
              className={styles.completeTitle}
              data-status={status}
            >
              Message Sent
            </Heading>
            <Text
              size="l"
              as="p"
              className={styles.completeText}
              data-status={status}
              style={getDelay(tokens.base.durationXS)}
            >
              I’ll get back to you within a couple days, sit tight
            </Text>
            <Button
              secondary
              iconHoverShift
              className={styles.completeButton}
              data-status={status}
              style={getDelay(tokens.base.durationXS)}
              href="/"
              icon="chevron-right"
            >
              Back to homepage
            </Button>
          </div>
        )}
      </Transition>
      <Footer className={styles.footer} />
    </Section>
  );
};

function getDelay(delayMs, offset = numToMs(0), multiplier = 1) {
  const numDelay = msToNum(delayMs) * multiplier;
  return cssProps({ delay: numToMs((msToNum(offset) + numDelay).toFixed(0)) });
}
