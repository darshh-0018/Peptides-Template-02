import { useEffect, useState, type FormEvent } from 'react';
import { BRAND_CONFIG } from '../data/brand';
import { Button } from './Button';

export interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const SUPPORT_TOPICS = [
  'Order & Dispatch Support',
  'COA & Lot Verification',
  'Shipping & Tracking',
  'General Contact',
] as const;

type SupportTopic = (typeof SUPPORT_TOPICS)[number];

interface SubmittedTicket {
  ticketId: string;
  name: string;
  email: string;
  topic: SupportTopic;
  reference: string;
}

export function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState<SupportTopic>(SUPPORT_TOPICS[0]);
  const [reference, setReference] = useState('');
  const [message, setMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submittedTicket, setSubmittedTicket] = useState<SubmittedTicket | null>(
    null,
  );

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedReference = reference.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      setErrorMessage('Please enter your full name.');
      return;
    }

    if (!EMAIL_REGEX.test(trimmedEmail)) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }

    if (trimmedMessage.length < 10) {
      setErrorMessage(
        'Please enter a brief message (at least 10 characters) describing how we can help.',
      );
      return;
    }

    const ticketNumber = 1000 + ((trimmedName.length * 137 + trimmedMessage.length * 43) % 8999);
    setErrorMessage(null);
    setSubmittedTicket({
      ticketId: `SUP-${ticketNumber}`,
      name: trimmedName,
      email: trimmedEmail,
      topic,
      reference: trimmedReference,
    });
  };

  const handleReset = () => {
    setSubmittedTicket(null);
    setName('');
    setEmail('');
    setTopic(SUPPORT_TOPICS[0]);
    setReference('');
    setMessage('');
    setErrorMessage(null);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#061a3f]/45 backdrop-blur-[2px] flex items-center justify-center p-4"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`${BRAND_CONFIG.brandName} Support & Contact`}
        className="w-full max-w-[540px] max-h-[90vh] overflow-y-auto rounded-[20px] bg-white border border-[#ece0fa] flex flex-col"
        style={{ boxShadow: 'var(--shadow-coa)' }}
      >
        <div className="px-6 py-5 border-b border-[#ece0fa] bg-[#fbfaff] flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-[10px] bg-white border border-[#ece0fa] flex items-center justify-center shrink-0">
              <img
                src="/assets/icons/mail-footer.svg"
                alt=""
                aria-hidden="true"
                className="w-5 h-5"
              />
            </div>
            <div>
              <h2 className="text-[18px] font-extrabold leading-[1.2] text-[#061a3f]">
                Support &amp; Contact
              </h2>
              <p className="text-[12px] text-[#51607a]">
                Direct desk · {BRAND_CONFIG.supportEmail}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close support and contact modal"
            className="w-9 h-9 rounded-[10px] border border-[#ece0fa] bg-white text-[#0b1b3a] hover:border-[#c293fc] hover:text-[#5c0ac0] flex items-center justify-center text-[18px] font-bold leading-none shrink-0 cursor-pointer transition-colors"
          >
            ×
          </button>
        </div>

        <div className="p-6 flex flex-col gap-5">
          {submittedTicket ? (
            <div className="rounded-[16px] border border-[#12b76a]/40 bg-[#e7f8ef]/60 p-5 flex flex-col gap-3">
              <div className="flex items-center gap-2.5">
                <img
                  src="/assets/icons/check-coa.svg"
                  alt=""
                  aria-hidden="true"
                  className="w-5 h-5 shrink-0"
                />
                <div>
                  <p className="text-[15px] font-extrabold text-[#061a3f]">
                    Support request received · {submittedTicket.ticketId}
                  </p>
                  <p className="text-[12px] text-[#51607a]">
                    Topic: {submittedTicket.topic}
                    {submittedTicket.reference
                      ? ` · Ref: ${submittedTicket.reference}`
                      : ''}
                  </p>
                </div>
              </div>

              <p className="text-[14px] leading-[1.6] text-[#0b1b3a]">
                Thank you, <span className="font-semibold">{submittedTicket.name}</span>. Our
                laboratory support team at{' '}
                <span className="font-semibold text-[#5c0ac0]">
                  {BRAND_CONFIG.supportEmail}
                </span>{' '}
                will reply to{' '}
                <span className="font-semibold">{submittedTicket.email}</span> within 1
                business day.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-2.5">
                <Button variant="dark" shape="pill" onClick={onClose}>
                  Back to storefront
                </Button>
                <Button variant="outline-lilac" shape="pill" onClick={handleReset}>
                  Send another message
                </Button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="flex flex-col gap-4"
            >
              <p className="text-[14px] leading-[1.6] text-[#51607a]">
                Questions about an existing order, batch COA verification, or compound
                availability? Send a message below and our team will respond promptly.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="flex flex-col gap-1">
                  <span className="text-[12px] font-semibold text-[#0b1b3a]">
                    Full Name
                  </span>
                  <input
                    type="text"
                    value={name}
                    onChange={(event) => {
                      setName(event.target.value);
                      if (errorMessage) setErrorMessage(null);
                    }}
                    placeholder="Dr. Alex Morgan"
                    className="h-[42px] px-3 rounded-[10px] border border-[#d6e4f5] focus:border-[#5c0ac0] bg-[#fbfaff] text-[14px] text-[#0b1b3a] outline-none"
                  />
                </label>

                <label className="flex flex-col gap-1">
                  <span className="text-[12px] font-semibold text-[#0b1b3a]">
                    Email Address
                  </span>
                  <input
                    type="email"
                    value={email}
                    onChange={(event) => {
                      setEmail(event.target.value);
                      if (errorMessage) setErrorMessage(null);
                    }}
                    placeholder="researcher@institution.ca"
                    className="h-[42px] px-3 rounded-[10px] border border-[#d6e4f5] focus:border-[#5c0ac0] bg-[#fbfaff] text-[14px] text-[#0b1b3a] outline-none"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="flex flex-col gap-1">
                  <span className="text-[12px] font-semibold text-[#0b1b3a]">
                    Support Topic
                  </span>
                  <select
                    value={topic}
                    onChange={(event) =>
                      setTopic(event.target.value as SupportTopic)
                    }
                    className="h-[42px] px-3 rounded-[10px] border border-[#d6e4f5] focus:border-[#5c0ac0] bg-[#fbfaff] text-[14px] text-[#0b1b3a] outline-none"
                  >
                    {SUPPORT_TOPICS.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="flex flex-col gap-1">
                  <span className="text-[12px] font-semibold text-[#0b1b3a]">
                    Order or Lot ID (optional)
                  </span>
                  <input
                    type="text"
                    value={reference}
                    onChange={(event) => setReference(event.target.value)}
                    placeholder={`e.g. ${BRAND_CONFIG.lotPrefix}-1042`}
                    className="h-[42px] px-3 rounded-[10px] border border-[#d6e4f5] focus:border-[#5c0ac0] bg-[#fbfaff] text-[14px] text-[#0b1b3a] outline-none"
                  />
                </label>
              </div>

              <label className="flex flex-col gap-1">
                <span className="text-[12px] font-semibold text-[#0b1b3a]">
                  Message
                </span>
                <textarea
                  rows={4}
                  value={message}
                  onChange={(event) => {
                    setMessage(event.target.value);
                    if (errorMessage) setErrorMessage(null);
                  }}
                  placeholder="Share your order number, compound inquiry, or lot question..."
                  className="p-3 rounded-[10px] border border-[#d6e4f5] focus:border-[#5c0ac0] bg-[#fbfaff] text-[14px] text-[#0b1b3a] outline-none resize-y min-h-[104px]"
                />
              </label>

              {errorMessage && (
                <p role="alert" className="text-[13px] font-semibold text-[#b42318]">
                  {errorMessage}
                </p>
              )}

              <Button type="submit" variant="dark" shape="pill" fullWidth>
                Send support request
              </Button>
            </form>
          )}

          <div className="pt-3 border-t border-[#ece0fa] flex flex-wrap items-center justify-between gap-2 text-[12px] text-[#51607a]">
            <span>
              Email:{' '}
              <a
                href={`mailto:${BRAND_CONFIG.supportEmail}`}
                className="font-semibold text-[#5c0ac0] hover:underline"
              >
                {BRAND_CONFIG.supportEmail}
              </a>
            </span>
            <span>Same-day dispatch cut-off: 2 PM EST</span>
          </div>
        </div>
      </div>
    </div>
  );
}
