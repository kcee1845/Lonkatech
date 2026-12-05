import { useEffect, useRef, useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  Briefcase,
  Check,
  Copy,
  ExternalLink,
  Handshake,
  Headphones,
  Mail,
  MapPin,
  Phone,
  ReceiptText,
} from 'lucide-react';
import {
  ALLOWLISTED_DEPARTMENTS,
  ALLOWLISTED_PACKAGES,
  ALLOWLISTED_SERVICES,
  DEPARTMENT_OPTIONS,
  SERVICE_INTEREST_OPTIONS,
  SITE_CONFIG,
  type DepartmentId,
} from '../config/site';
import { CONTACT_CONTENT } from '../data/content';
import { SeoHead } from '../components/SeoHead';
import { PageHero } from '../components/PageHero';

const DEPARTMENT_ICONS = {
  sales: Briefcase,
  support: Headphones,
  accounts: ReceiptText,
  partners: Handshake,
};

const MAX_MESSAGE_LENGTH = 1500;

interface FormValues {
  fullName: string;
  companyName: string;
  email: string;
  phone: string;
  department: DepartmentId;
  serviceInterest: string;
  message: string;
  consent: boolean;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  department?: string;
  message?: string;
  consent?: string;
}

interface PreparedEmailState {
  recipientEmail: string;
  departmentLabel: string;
  subject: string;
  body: string;
  mailtoHref: string;
}

function getValidatedDepartment(rawDept: string | null): DepartmentId {
  if (rawDept && ALLOWLISTED_DEPARTMENTS.has(rawDept)) {
    return rawDept as DepartmentId;
  }
  return 'general';
}

function getValidatedServiceInterest(
  rawService: string | null,
  rawPackage: string | null
): string {
  if (rawPackage && ALLOWLISTED_PACKAGES.has(rawPackage)) {
    return `package:${rawPackage}`;
  }
  if (rawService && ALLOWLISTED_SERVICES.has(rawService)) {
    return rawService;
  }
  return '';
}

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const enquirySectionRef = useRef<HTMLElement>(null);
  const fullNameInputRef = useRef<HTMLInputElement>(null);

  const initialDepartment = getValidatedDepartment(searchParams.get('department'));
  const initialService = getValidatedServiceInterest(
    searchParams.get('service'),
    searchParams.get('package')
  );

  const [values, setValues] = useState<FormValues>({
    fullName: '',
    companyName: '',
    email: '',
    phone: '',
    department: initialDepartment,
    serviceInterest: initialService,
    message: '',
    consent: false,
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [preparedEmail, setPreparedEmail] = useState<PreparedEmailState | null>(null);
  const [copiedFallback, setCopiedFallback] = useState(false);

  // Sync allowlisted URL query parameters when navigating to /contact with new params
  useEffect(() => {
    const deptParam = searchParams.get('department');
    const serviceParam = searchParams.get('service');
    const packageParam = searchParams.get('package');

    setValues((prev) => ({
      ...prev,
      department: deptParam ? getValidatedDepartment(deptParam) : prev.department,
      serviceInterest:
        serviceParam || packageParam
          ? getValidatedServiceInterest(serviceParam, packageParam)
          : prev.serviceInterest,
    }));
  }, [searchParams]);

  const selectedDepartmentMeta =
    DEPARTMENT_OPTIONS.find((item) => item.id === values.department) ?? DEPARTMENT_OPTIONS[0];

  const handleSelectDepartmentCard = (deptId: DepartmentId) => {
    setValues((prev) => ({ ...prev, department: deptId }));
    setErrors((prev) => ({ ...prev, department: undefined }));
    setPreparedEmail(null);
    enquirySectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.setTimeout(() => {
      fullNameInputRef.current?.focus({ preventScroll: true });
    }, 350);
  };

  const validate = (form: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!form.fullName.trim()) {
      nextErrors.fullName = 'Please enter your full name.';
    }

    const trimmedEmail = form.email.trim();
    if (!trimmedEmail) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      nextErrors.email = 'Please enter a valid email address (for example, name@company.co.za).';
    }

    if (form.phone.trim() && !/^[+\d\s().-]{7,24}$/.test(form.phone.trim())) {
      nextErrors.phone = 'Please enter a valid telephone number, or leave this field blank.';
    }

    if (!ALLOWLISTED_DEPARTMENTS.has(form.department)) {
      nextErrors.department = 'Please choose a department.';
    }

    if (!form.message.trim()) {
      nextErrors.message = 'Please tell us how we can help.';
    } else if (form.message.length > MAX_MESSAGE_LENGTH) {
      nextErrors.message = `Please keep your message within ${MAX_MESSAGE_LENGTH} characters.`;
    }

    if (!form.consent) {
      nextErrors.consent = 'Please confirm that you agree to be contacted about this enquiry.';
    }

    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setCopiedFallback(false);

    const validationErrors = validate(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setPreparedEmail(null);
      return;
    }

    const dept =
      DEPARTMENT_OPTIONS.find((item) => item.id === values.department) ?? DEPARTMENT_OPTIONS[0];
    const interestLabel =
      SERVICE_INTEREST_OPTIONS.find((opt) => opt.value === values.serviceInterest)?.label ?? '';

    const subjectParts = ['Lonkatech Website Enquiry', dept.label];
    if (values.serviceInterest && interestLabel) {
      subjectParts.push(interestLabel);
    }
    const subject = subjectParts.join(' — ');

    const bodyLines = [
      `Department: ${dept.label}`,
      `Full name: ${values.fullName.trim()}`,
      `Company name: ${values.companyName.trim() || 'Not provided'}`,
      `Email address: ${values.email.trim()}`,
      `Phone number: ${values.phone.trim() || 'Not provided'}`,
      `Service/package of interest: ${
        values.serviceInterest && interestLabel ? interestLabel : 'Not specified'
      }`,
      '',
      'Enquiry details:',
      values.message.trim(),
      '',
      'Consent: Agreed to be contacted about this enquiry.',
    ];

    const body = bodyLines.join('\n');
    const mailtoHref = `mailto:${dept.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    setPreparedEmail({
      recipientEmail: dept.email,
      departmentLabel: dept.label,
      subject,
      body,
      mailtoHref,
    });

    const link = document.createElement('a');
    link.href = mailtoHref;
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleCopyEmailText = async () => {
    if (!preparedEmail) return;
    const text = `To: ${preparedEmail.recipientEmail}\nSubject: ${preparedEmail.subject}\n\n${preparedEmail.body}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedFallback(true);
    } catch {
      setCopiedFallback(false);
    }
  };

  return (
    <>
      <SeoHead route="/contact" />

      <PageHero
        eyebrow="Contact Lonkatech"
        heading={CONTACT_CONTENT.hero.heading}
        subheading={CONTACT_CONTENT.hero.subheading}
        primaryCta={{ label: 'Send an enquiry', to: '#enquiry' }}
        secondaryCta={{ label: 'Visit our office', to: '#visit-lonkatech' }}
      />

      {/* Section 2 — Department cards with centered circular icon badges */}
      <section className="py-14 sm:py-20" aria-label="Department contacts">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CONTACT_CONTENT.departments.map((dept) => {
              const Icon = DEPARTMENT_ICONS[dept.id as keyof typeof DEPARTMENT_ICONS];
              const isSelected = values.department === dept.id;

              return (
                <div
                  key={dept.id}
                  className={`flex flex-col justify-between rounded-[16px] border p-6 text-center transition-all duration-150 ${
                    isSelected
                      ? 'border-[#08747D] bg-[#F3F5F8] shadow-[0_10px_28px_rgba(8,116,125,0.08)]'
                      : 'border-[#E0E5EC] bg-white hover:border-[#159EA8]'
                  }`}
                >
                  <div className="flex flex-col items-center">
                    <div className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#08747D] text-white shadow-[0_8px_20px_rgba(8,116,125,0.2)]">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <h2 className="mt-5 text-xl font-bold text-[#1D1935]">{dept.title}</h2>
                    <p className="mt-2 text-[15px] text-[#526071]">{dept.description}</p>
                  </div>

                  <div className="mt-5 space-y-3 pt-4 border-t border-[#E0E5EC]">
                    <a
                      href={`mailto:${dept.email}`}
                      className="inline-flex items-center justify-center gap-2 text-sm font-medium text-[#08747D] hover:underline break-all"
                    >
                      <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{dept.email}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => handleSelectDepartmentCard(dept.id)}
                      className="inline-flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded-full border border-[#1D1935] px-4 py-2 text-sm font-semibold text-[#1D1935] transition-colors hover:bg-[#1D1935] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#159EA8]"
                    >
                      <span>{isSelected ? 'Selected for enquiry' : `Select ${dept.title}`}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 3 — Other ways to contact us */}
      <section className="py-10 sm:py-14" aria-labelledby="other-ways-heading">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
          <h2
            id="other-ways-heading"
            className="text-[26px] sm:text-[34px] font-bold text-[#1D1935] text-center"
          >
            {CONTACT_CONTENT.otherWays.heading}
          </h2>

          <div className="mt-8 sm:mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {CONTACT_CONTENT.otherWays.cards.map((card) => (
              <div
                key={card.title}
                className="flex flex-col justify-between rounded-[16px] border border-[#E0E5EC] bg-[#F3F5F8] p-7"
              >
                <div>
                  <h3 className="text-xl font-bold text-[#1D1935]">{card.title}</h3>
                  <p className="mt-2.5 text-[15px] text-[#526071] leading-relaxed">
                    {card.description}
                  </p>
                </div>
                <div className="mt-5 pt-4 border-t border-[#E0E5EC]">
                  <a
                    href={`mailto:${card.email}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#08747D] hover:underline break-all"
                  >
                    <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{card.email}</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4 — Enquiry form (#enquiry) */}
      <section
        id="enquiry"
        ref={enquirySectionRef}
        className="py-12 sm:py-16 lg:py-20"
        aria-labelledby="enquiry-form-heading"
      >
        <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl rounded-[20px] border border-[#E0E5EC] bg-white p-6 sm:p-10 shadow-[0_12px_36px_rgba(29,25,53,0.05)]">
            <h2
              id="enquiry-form-heading"
              className="text-[26px] sm:text-[34px] font-bold text-[#1D1935]"
            >
              Send us an enquiry
            </h2>
            <p className="mt-2.5 text-[15px] text-[#526071]">
              Complete the details below to prepare an email enquiry addressed to{' '}
              <a
                href={`mailto:${selectedDepartmentMeta.email}`}
                className="font-semibold text-[#08747D] hover:underline"
              >
                {selectedDepartmentMeta.email}
              </a>
              .
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-6">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="enquiry-full-name"
                    className="block text-sm font-semibold text-[#1D1935]"
                  >
                    Full name <span className="text-[#08747D]">*</span>
                  </label>
                  <input
                    ref={fullNameInputRef}
                    id="enquiry-full-name"
                    name="fullName"
                    type="text"
                    required
                    autoComplete="name"
                    value={values.fullName}
                    onChange={(e) => {
                      setValues((prev) => ({ ...prev, fullName: e.target.value }));
                      if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                    }}
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={errors.fullName ? 'error-full-name' : undefined}
                    className={`mt-2 block w-full rounded-xl border px-4 py-3 text-base text-[#202532] bg-white focus:outline-2 focus:outline-offset-0 focus:outline-[#159EA8] ${
                      errors.fullName ? 'border-[#B91C1C]' : 'border-[#E0E5EC]'
                    }`}
                  />
                  {errors.fullName && (
                    <p
                      id="error-full-name"
                      className="mt-1.5 flex items-center gap-1.5 text-sm text-[#B91C1C]"
                    >
                      <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{errors.fullName}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="enquiry-company"
                    className="block text-sm font-semibold text-[#1D1935]"
                  >
                    Company name
                  </label>
                  <input
                    id="enquiry-company"
                    name="companyName"
                    type="text"
                    autoComplete="organization"
                    value={values.companyName}
                    onChange={(e) =>
                      setValues((prev) => ({ ...prev, companyName: e.target.value }))
                    }
                    className="mt-2 block w-full rounded-xl border border-[#E0E5EC] px-4 py-3 text-base text-[#202532] bg-white focus:outline-2 focus:outline-offset-0 focus:outline-[#159EA8]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="enquiry-email"
                    className="block text-sm font-semibold text-[#1D1935]"
                  >
                    Email address <span className="text-[#08747D]">*</span>
                  </label>
                  <input
                    id="enquiry-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    value={values.email}
                    onChange={(e) => {
                      setValues((prev) => ({ ...prev, email: e.target.value }));
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'error-email' : undefined}
                    className={`mt-2 block w-full rounded-xl border px-4 py-3 text-base text-[#202532] bg-white focus:outline-2 focus:outline-offset-0 focus:outline-[#159EA8] ${
                      errors.email ? 'border-[#B91C1C]' : 'border-[#E0E5EC]'
                    }`}
                  />
                  {errors.email && (
                    <p
                      id="error-email"
                      className="mt-1.5 flex items-center gap-1.5 text-sm text-[#B91C1C]"
                    >
                      <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="enquiry-phone"
                    className="block text-sm font-semibold text-[#1D1935]"
                  >
                    Phone number
                  </label>
                  <input
                    id="enquiry-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder="+27 ..."
                    value={values.phone}
                    onChange={(e) => {
                      setValues((prev) => ({ ...prev, phone: e.target.value }));
                      if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                    }}
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? 'error-phone' : undefined}
                    className={`mt-2 block w-full rounded-xl border px-4 py-3 text-base text-[#202532] bg-white focus:outline-2 focus:outline-offset-0 focus:outline-[#159EA8] ${
                      errors.phone ? 'border-[#B91C1C]' : 'border-[#E0E5EC]'
                    }`}
                  />
                  {errors.phone && (
                    <p
                      id="error-phone"
                      className="mt-1.5 flex items-center gap-1.5 text-sm text-[#B91C1C]"
                    >
                      <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{errors.phone}</span>
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="enquiry-department"
                    className="block text-sm font-semibold text-[#1D1935]"
                  >
                    Department <span className="text-[#08747D]">*</span>
                  </label>
                  <select
                    id="enquiry-department"
                    name="department"
                    required
                    value={values.department}
                    onChange={(e) => {
                      const next = getValidatedDepartment(e.target.value);
                      setValues((prev) => ({ ...prev, department: next }));
                      setPreparedEmail(null);
                      if (errors.department) {
                        setErrors((prev) => ({ ...prev, department: undefined }));
                      }
                    }}
                    aria-invalid={Boolean(errors.department)}
                    aria-describedby={errors.department ? 'error-department' : undefined}
                    className={`mt-2 block w-full rounded-xl border px-4 py-3 text-base text-[#202532] bg-white focus:outline-2 focus:outline-offset-0 focus:outline-[#159EA8] ${
                      errors.department ? 'border-[#B91C1C]' : 'border-[#E0E5EC]'
                    }`}
                  >
                    {DEPARTMENT_OPTIONS.map((dept) => (
                      <option key={dept.id} value={dept.id}>
                        {dept.label} ({dept.email})
                      </option>
                    ))}
                  </select>
                  {errors.department && (
                    <p
                      id="error-department"
                      className="mt-1.5 flex items-center gap-1.5 text-sm text-[#B91C1C]"
                    >
                      <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{errors.department}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="enquiry-service"
                    className="block text-sm font-semibold text-[#1D1935]"
                  >
                    Service or package of interest
                  </label>
                  <select
                    id="enquiry-service"
                    name="serviceInterest"
                    value={values.serviceInterest}
                    onChange={(e) =>
                      setValues((prev) => ({ ...prev, serviceInterest: e.target.value }))
                    }
                    className="mt-2 block w-full rounded-xl border border-[#E0E5EC] px-4 py-3 text-base text-[#202532] bg-white focus:outline-2 focus:outline-offset-0 focus:outline-[#159EA8]"
                  >
                    {SERVICE_INTEREST_OPTIONS.map((option) => (
                      <option key={option.value || 'none'} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="enquiry-message"
                    className="block text-sm font-semibold text-[#1D1935]"
                  >
                    How can we help? <span className="text-[#08747D]">*</span>
                  </label>
                  <span className="text-xs text-[#526071] tabular-nums">
                    {values.message.length} / {MAX_MESSAGE_LENGTH}
                  </span>
                </div>
                <textarea
                  id="enquiry-message"
                  name="message"
                  rows={5}
                  maxLength={MAX_MESSAGE_LENGTH}
                  required
                  value={values.message}
                  onChange={(e) => {
                    setValues((prev) => ({ ...prev, message: e.target.value }));
                    if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                  }}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'error-message' : undefined}
                  className={`mt-2 block w-full rounded-xl border px-4 py-3 text-base text-[#202532] bg-white focus:outline-2 focus:outline-offset-0 focus:outline-[#159EA8] ${
                    errors.message ? 'border-[#B91C1C]' : 'border-[#E0E5EC]'
                  }`}
                />
                {errors.message && (
                  <p
                    id="error-message"
                    className="mt-1.5 flex items-center gap-1.5 text-sm text-[#B91C1C]"
                  >
                    <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{errors.message}</span>
                  </p>
                )}
              </div>

              <div>
                <div className="flex items-start gap-3">
                  <input
                    id="enquiry-consent"
                    name="consent"
                    type="checkbox"
                    checked={values.consent}
                    onChange={(e) => {
                      setValues((prev) => ({ ...prev, consent: e.target.checked }));
                      if (errors.consent) setErrors((prev) => ({ ...prev, consent: undefined }));
                    }}
                    aria-invalid={Boolean(errors.consent)}
                    aria-describedby={errors.consent ? 'error-consent' : undefined}
                    className="mt-1 h-5 w-5 shrink-0 rounded border-[#E0E5EC] text-[#08747D] focus:ring-[#159EA8]"
                  />
                  <label htmlFor="enquiry-consent" className="text-sm text-[#202532] leading-relaxed">
                    I agree to be contacted about this enquiry. <span className="text-[#08747D]">*</span>
                  </label>
                </div>
                {errors.consent && (
                  <p
                    id="error-consent"
                    className="mt-1.5 flex items-center gap-1.5 text-sm text-[#B91C1C]"
                  >
                    <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{errors.consent}</span>
                  </p>
                )}
              </div>

              <div className="rounded-xl border border-[#E0E5EC] bg-[#F3F5F8] p-4 text-sm text-[#526071] leading-relaxed">
                Selecting <strong className="font-semibold text-[#1D1935]">Prepare email</strong>{' '}
                opens an email draft in your email application addressed to{' '}
                <strong className="font-semibold text-[#1D1935]">
                  {selectedDepartmentMeta.email}
                </strong>
                . You must send the message from your email application to complete your enquiry.
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <button
                  type="submit"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#08747D] px-8 py-3 text-base font-semibold text-white transition-colors hover:bg-[#065C63] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#159EA8] whitespace-nowrap"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Prepare email</span>
                </button>
                <span className="text-sm text-[#526071]">
                  Direct email:{' '}
                  <a
                    href={`mailto:${selectedDepartmentMeta.email}`}
                    className="font-semibold text-[#08747D] hover:underline"
                  >
                    {selectedDepartmentMeta.email}
                  </a>
                  {' · '}
                  Tel:{' '}
                  <a
                    href={SITE_CONFIG.telephoneHref}
                    className="font-semibold text-[#08747D] hover:underline"
                  >
                    {SITE_CONFIG.telephone}
                  </a>
                </span>
              </div>

              {preparedEmail && (
                <div
                  role="status"
                  aria-live="polite"
                  className="rounded-2xl border border-[#159EA8] bg-[#F3F5F8] p-5 sm:p-6 space-y-4"
                >
                  <div>
                    <h3 className="text-lg font-bold text-[#1D1935]">
                      Email draft prepared for {preparedEmail.departmentLabel}
                    </h3>
                    <p className="mt-1 text-sm text-[#526071] leading-relaxed">
                      Your message has not been sent automatically. Send the draft in your email
                      application, or copy the details below and email{' '}
                      <a
                        href={`mailto:${preparedEmail.recipientEmail}`}
                        className="font-semibold text-[#08747D] hover:underline"
                      >
                        {preparedEmail.recipientEmail}
                      </a>{' '}
                      directly.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={preparedEmail.mailtoHref}
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#1D1935] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#292440]"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>Open in email app</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmailText}
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[#E0E5EC] bg-white px-5 py-2 text-sm font-semibold text-[#1D1935] transition-colors hover:bg-[#F3F5F8]"
                    >
                      {copiedFallback ? (
                        <>
                          <Check className="h-4 w-4 text-[#08747D]" aria-hidden="true" />
                          <span>Enquiry text copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" aria-hidden="true" />
                          <span>Copy enquiry text</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </section>

      {/* Section 5 — Office */}
      <section id="visit-lonkatech" className="py-10 sm:py-14" aria-labelledby="visit-lonkatech-heading">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
          <div className="rounded-[22px] border border-[#E0E5EC] bg-[#F3F5F8] p-7 sm:p-10 lg:p-12">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <h2
                  id="visit-lonkatech-heading"
                  className="text-[26px] sm:text-[34px] font-bold text-[#1D1935]"
                >
                  {CONTACT_CONTENT.office.heading}
                </h2>
                <div className="mt-4 flex items-start gap-3 text-base sm:text-lg text-[#202532]">
                  <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#08747D]" aria-hidden="true" />
                  <p>{CONTACT_CONTENT.office.address}</p>
                </div>
                <p className="mt-3 text-sm sm:text-base text-[#526071]">
                  {CONTACT_CONTENT.office.note}
                </p>
              </div>

              <div className="shrink-0">
                <a
                  href={SITE_CONFIG.officeMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#1D1935] px-7 py-3 text-base font-semibold text-white transition-colors hover:bg-[#292440] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#159EA8] whitespace-nowrap"
                >
                  <span>{CONTACT_CONTENT.office.ctaLabel}</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-3.5 md:grid-cols-3 text-sm">
              <div className="rounded-xl border border-[#E0E5EC] bg-white px-5 py-3.5">
                <span className="block text-xs font-medium text-[#526071]">Telephone</span>
                <a
                  href={SITE_CONFIG.telephoneHref}
                  className="mt-1 inline-flex items-center gap-1.5 font-semibold text-[#08747D] hover:underline whitespace-nowrap"
                >
                  <Phone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{SITE_CONFIG.telephone}</span>
                </a>
              </div>
              <div className="rounded-xl border border-[#E0E5EC] bg-white px-5 py-3.5">
                <span className="block text-xs font-medium text-[#526071]">General email</span>
                <a
                  href={`mailto:${SITE_CONFIG.emails.general}`}
                  className="mt-1 inline-block font-semibold text-[#08747D] hover:underline whitespace-nowrap"
                >
                  {SITE_CONFIG.emails.general}
                </a>
              </div>
              <div className="rounded-xl border border-[#E0E5EC] bg-white px-5 py-3.5">
                <span className="block text-xs font-medium text-[#526071]">Partnerships</span>
                <a
                  href={`mailto:${SITE_CONFIG.emails.partners}`}
                  className="mt-1 inline-block font-semibold text-[#08747D] hover:underline whitespace-nowrap"
                >
                  {SITE_CONFIG.emails.partners}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
