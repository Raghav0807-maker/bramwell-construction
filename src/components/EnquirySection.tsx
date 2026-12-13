import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AlertCircle, CheckCircle2, RotateCcw } from 'lucide-react';
import {
  BUDGET_RANGES,
  ESTIMATE_MULTIPLIERS,
  FIRM_INFO,
  ProjectTypeOption,
  START_QUARTERS,
} from '../data/constructionData';

interface EnquirySectionProps {
  selectedProjectType: ProjectTypeOption;
  onProjectTypeChange: (type: ProjectTypeOption) => void;
}

interface FormValues {
  fullName: string;
  email: string;
  phone: string;
  projectType: ProjectTypeOption;
  areaSqFt: string;
  budgetRange: string;
  startQuarter: string;
  siteLocation: string;
  scopeDetails: string;
  prototypeConsent: boolean;
}

type FieldName = keyof FormValues;
type FormErrors = Partial<Record<FieldName, string>>;

interface SubmittedSummary {
  referenceId: string;
  submittedAt: string;
  values: FormValues;
  estimatedRangeText: string;
}

const INITIAL_VALUES = (projectType: ProjectTypeOption): FormValues => ({
  fullName: '',
  email: '',
  phone: '',
  projectType,
  areaSqFt: '3500',
  budgetRange: '',
  startQuarter: '',
  siteLocation: '',
  scopeDetails: '',
  prototypeConsent: false,
});

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

function validateAllFields(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  const trimmedName = values.fullName.trim();
  if (!trimmedName) {
    errors.fullName = 'Please enter your full name or primary contact name.';
  } else if (trimmedName.length < 2 || !/[a-zA-Z]/.test(trimmedName)) {
    errors.fullName = 'Full name must contain at least 2 alphabetic characters.';
  }

  const trimmedEmail = values.email.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!trimmedEmail) {
    errors.email = 'Please provide an email address for your estimate packet.';
  } else if (!emailRegex.test(trimmedEmail)) {
    errors.email = 'Enter a valid email address (for example, name@company.example).';
  }

  const trimmedPhone = values.phone.trim();
  const digitsOnly = trimmedPhone.replace(/\D/g, '');
  if (!trimmedPhone) {
    errors.phone = 'Please enter a contact telephone number.';
  } else if (!/^[\d\s()+-]+$/.test(trimmedPhone) || digitsOnly.length < 10 || digitsOnly.length > 15) {
    errors.phone = 'Enter a valid 10 to 15 digit phone number (for example, 503-555-0194).';
  }

  if (!values.projectType) {
    errors.projectType = 'Select the primary construction discipline.';
  }

  const areaNum = Number(values.areaSqFt);
  if (!values.areaSqFt.trim()) {
    errors.areaSqFt = 'Enter the approximate gross square footage.';
  } else if (Number.isNaN(areaNum) || !Number.isFinite(areaNum) || areaNum < 200 || areaNum > 500000) {
    errors.areaSqFt = 'Area must be between 200 and 500,000 sq ft.';
  }

  if (!values.budgetRange) {
    errors.budgetRange = 'Select a target construction budget range.';
  }

  if (!values.startQuarter) {
    errors.startQuarter = 'Select your preferred target start quarter.';
  }

  const trimmedLocation = values.siteLocation.trim();
  if (!trimmedLocation) {
    errors.siteLocation = 'Enter the project city or site address.';
  } else if (trimmedLocation.length < 3) {
    errors.siteLocation = 'Site location must be at least 3 characters.';
  }

  const trimmedScope = values.scopeDetails.trim();
  if (!trimmedScope) {
    errors.scopeDetails = 'Provide a brief description of your scope or structural requirements.';
  } else if (trimmedScope.length < 20) {
    errors.scopeDetails = `Please add at least ${20 - trimmedScope.length} more characters describing your project scope.`;
  }

  if (!values.prototypeConsent) {
    errors.prototypeConsent = 'Confirm the demonstration notice before generating your enquiry summary.';
  }

  return errors;
}

export function EnquirySection({
  selectedProjectType,
  onProjectTypeChange,
}: EnquirySectionProps) {
  const [values, setValues] = useState<FormValues>(() => INITIAL_VALUES(selectedProjectType));
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({});
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [submittedSummary, setSubmittedSummary] = useState<SubmittedSummary | null>(null);

  const formRef = useRef<HTMLFormElement>(null);

  // Sync external service card pre-selection into the enquiry form
  useEffect(() => {
    setValues((prev) => ({ ...prev, projectType: selectedProjectType }));
    if (submittedSummary) {
      setSubmittedSummary(null);
    }
  }, [selectedProjectType]);

  const errors = useMemo(() => validateAllFields(values), [values]);
  const errorCount = Object.keys(errors).length;

  const showError = (field: FieldName) =>
    Boolean((touched[field] || submitAttempted) && errors[field]);

  const liveEstimate = useMemo(() => {
    const profile = ESTIMATE_MULTIPLIERS[values.projectType];
    const sqFt = Number(values.areaSqFt);
    const validSqFt = !Number.isNaN(sqFt) && sqFt >= 200 && sqFt <= 500000;
    if (!profile || !validSqFt) {
      return null;
    }
    const low = Math.round((sqFt * profile.minPerSqFt) / 1000) * 1000;
    const high = Math.round((sqFt * profile.maxPerSqFt) / 1000) * 1000;
    return {
      low,
      high,
      rangeText: `${formatCurrency(low)} – ${formatCurrency(high)}`,
      leadTime: profile.leadTime,
      scopeNote: profile.scopeNote,
    };
  }, [values.projectType, values.areaSqFt]);

  const handleFieldChange = <K extends FieldName>(field: K, value: FormValues[K]) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (field === 'projectType') {
      onProjectTypeChange(value as ProjectTypeOption);
    }
  };

  const handleBlur = (field: FieldName) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitAttempted(true);

    const validationErrors = validateAllFields(values);
    const errorKeys = Object.keys(validationErrors) as FieldName[];

    if (errorKeys.length > 0) {
      // Focus the first invalid field for keyboard & screen-reader accessibility
      const firstErrorField = errorKeys[0];
      const targetEl = formRef.current?.querySelector<HTMLElement>(
        `[name="${firstErrorField}"]`
      );
      targetEl?.focus();
      return;
    }

    // Client-side prototype submission ONLY — zero external network transmission
    const refNumber = String(1000 + (values.fullName.trim().length * 137 + Number(values.areaSqFt)) % 8999);
    const summary: SubmittedSummary = {
      referenceId: `EST-2027-${refNumber}`,
      submittedAt: new Date().toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
      }),
      values: { ...values },
      estimatedRangeText: liveEstimate ? liveEstimate.rangeText : 'Custom Scope Review',
    };

    setSubmittedSummary(summary);
  };

  const handleReset = () => {
    setValues(INITIAL_VALUES(selectedProjectType));
    setTouched({});
    setSubmitAttempted(false);
    setSubmittedSummary(null);
  };

  const inputBaseClass = (field: FieldName) =>
    `mt-1.5 block w-full min-h-[44px] rounded-lg border px-3.5 py-2.5 text-sm text-slate-900 bg-white transition-colors duration-150 ${
      showError(field)
        ? 'border-red-600 focus:border-red-700'
        : 'border-slate-300 hover:border-slate-400 focus:border-sky-700'
    }`;

  return (
    <section
      id="enquiry"
      aria-labelledby="enquiry-heading"
      className="bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Direct Estimating Desk & Live Preliminary Scope Calculator */}
          <div className="lg:col-span-5">
            <h2
              id="enquiry-heading"
              className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-4xl text-balance"
            >
              Project Estimate Enquiry
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Submit your project parameters for a line-item preliminary budget and schedule review
              from our pre-construction engineering team.
            </p>

            {/* Live Preliminary Estimate Box (updates dynamically as inputs change) */}
            <div className="mt-8 rounded-xl border border-slate-200 bg-slate-50 p-6">
              <p className="text-xs font-semibold text-slate-500">
                Preliminary Benchmark · {values.projectType}
              </p>
              <p className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 tabular-nums sm:text-3xl">
                {liveEstimate ? liveEstimate.rangeText : 'Enter valid area (200+ sq ft)'}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                {liveEstimate
                  ? liveEstimate.scopeNote
                  : 'Provide an estimated gross floor area between 200 and 500,000 sq ft to view historical cost benchmarks.'}
              </p>
              {liveEstimate && (
                <p className="mt-3 border-t border-slate-200 pt-3 font-mono text-xs text-slate-700">
                  Typical schedule: {liveEstimate.leadTime}
                </p>
              )}
            </div>

            {/* Fictional Office & Direct Contact Information */}
            <dl className="mt-8 space-y-4 border-t border-slate-200 pt-6 text-sm">
              <div>
                <dt className="font-semibold text-slate-900">Estimating Office</dt>
                <dd className="mt-0.5 text-slate-600">{FIRM_INFO.address}</dd>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <dt className="font-semibold text-slate-900">Direct Telephone</dt>
                  <dd className="mt-0.5 font-mono text-slate-600">{FIRM_INFO.phone}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-slate-900">Estimating Desk</dt>
                  <dd className="mt-0.5 font-mono text-slate-600 break-all">{FIRM_INFO.email}</dd>
                </div>
              </div>
              <div>
                <dt className="font-semibold text-slate-900">Operating Hours</dt>
                <dd className="mt-0.5 text-slate-600">{FIRM_INFO.hours}</dd>
              </div>
            </dl>
          </div>

          {/* Right Column: Validated Project Estimate Form or Client Confirmation Summary */}
          <div className="lg:col-span-7">
            {submittedSummary ? (
              <div
                role="status"
                aria-live="polite"
                className="rounded-xl border border-slate-200 bg-slate-50 p-6 sm:p-8"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-6 w-6 shrink-0 text-emerald-700"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-semibold text-emerald-800">
                      Validation Complete · Demonstration Prototype
                    </p>
                    <h3 className="mt-1 font-display text-2xl font-bold text-slate-900">
                      Estimate Enquiry Prepared
                    </h3>
                    <p className="mt-1 text-sm text-slate-600">
                      Reference{' '}
                      <span className="font-mono font-semibold text-slate-900">
                        {submittedSummary.referenceId}
                      </span>{' '}
                      validated locally at {submittedSummary.submittedAt}. No data was transmitted to
                      an external server.
                    </p>
                  </div>
                </div>

                <dl className="mt-6 grid grid-cols-1 gap-4 border-y border-slate-200 py-5 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="text-xs text-slate-500">Contact</dt>
                    <dd className="mt-0.5 font-semibold text-slate-900">
                      {submittedSummary.values.fullName}
                    </dd>
                    <dd className="text-xs text-slate-600">
                      {submittedSummary.values.email} · {submittedSummary.values.phone}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">Project Discipline &amp; Site</dt>
                    <dd className="mt-0.5 font-semibold text-slate-900">
                      {submittedSummary.values.projectType}
                    </dd>
                    <dd className="text-xs text-slate-600">
                      {submittedSummary.values.siteLocation}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">Area &amp; Target Start</dt>
                    <dd className="mt-0.5 font-mono font-semibold text-slate-900 tabular-nums">
                      {Number(submittedSummary.values.areaSqFt).toLocaleString('en-US')} sq ft
                    </dd>
                    <dd className="text-xs text-slate-600">
                      {submittedSummary.values.startQuarter}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">Budget &amp; Benchmark Range</dt>
                    <dd className="mt-0.5 font-semibold text-slate-900">
                      {submittedSummary.values.budgetRange}
                    </dd>
                    <dd className="font-mono text-xs text-sky-800 tabular-nums">
                      Benchmark: {submittedSummary.estimatedRangeText}
                    </dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="text-xs text-slate-500">Scope Summary</dt>
                    <dd className="mt-1 text-sm leading-relaxed text-slate-700">
                      {submittedSummary.values.scopeDetails}
                    </dd>
                  </div>
                </dl>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setSubmittedSummary(null)}
                    className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 cursor-pointer"
                  >
                    Edit Enquiry Details
                  </button>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
                  >
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                    <span>Start New Enquiry</span>
                  </button>
                </div>
              </div>
            ) : (
              <form
                ref={formRef}
                onSubmit={handleSubmit}
                noValidate
                aria-label="Project estimate enquiry form"
                className="rounded-xl border border-slate-200 bg-slate-50 p-6 sm:p-8"
              >
                {submitAttempted && errorCount > 0 && (
                  <div
                    role="alert"
                    className="mb-6 flex items-start gap-3 rounded-lg border border-red-300 bg-red-50 p-4 text-sm text-red-900"
                  >
                    <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-700" aria-hidden="true" />
                    <div>
                      <p className="font-semibold">
                        Please review {errorCount} {errorCount === 1 ? 'field' : 'fields'} below
                        before submitting.
                      </p>
                      <p className="mt-0.5 text-xs text-red-800">
                        Required fields are highlighted with corrective guidance.
                      </p>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {/* Full Name */}
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="enquiry-full-name"
                      className="block text-sm font-semibold text-slate-800"
                    >
                      Full Name <span className="text-red-700" aria-hidden="true">*</span>
                    </label>
                    <input
                      id="enquiry-full-name"
                      name="fullName"
                      type="text"
                      autoComplete="name"
                      required
                      value={values.fullName}
                      onChange={(e) => handleFieldChange('fullName', e.target.value)}
                      onBlur={() => handleBlur('fullName')}
                      aria-invalid={showError('fullName')}
                      aria-describedby={showError('fullName') ? 'error-fullName' : undefined}
                      placeholder="Jordan Mercer"
                      className={inputBaseClass('fullName')}
                    />
                    {showError('fullName') && (
                      <p id="error-fullName" role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.fullName}</span>
                      </p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label
                      htmlFor="enquiry-email"
                      className="block text-sm font-semibold text-slate-800"
                    >
                      Email Address <span className="text-red-700" aria-hidden="true">*</span>
                    </label>
                    <input
                      id="enquiry-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      value={values.email}
                      onChange={(e) => handleFieldChange('email', e.target.value)}
                      onBlur={() => handleBlur('email')}
                      aria-invalid={showError('email')}
                      aria-describedby={showError('email') ? 'error-email' : undefined}
                      placeholder="j.mercer@pacificcorp.example"
                      className={inputBaseClass('email')}
                    />
                    {showError('email') && (
                      <p id="error-email" role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>

                  {/* Phone */}
                  <div>
                    <label
                      htmlFor="enquiry-phone"
                      className="block text-sm font-semibold text-slate-800"
                    >
                      Phone Number <span className="text-red-700" aria-hidden="true">*</span>
                    </label>
                    <input
                      id="enquiry-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      required
                      value={values.phone}
                      onChange={(e) => handleFieldChange('phone', e.target.value)}
                      onBlur={() => handleBlur('phone')}
                      aria-invalid={showError('phone')}
                      aria-describedby={showError('phone') ? 'error-phone' : undefined}
                      placeholder="(503) 555-0148"
                      className={inputBaseClass('phone')}
                    />
                    {showError('phone') && (
                      <p id="error-phone" role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>

                  {/* Project Type */}
                  <div>
                    <label
                      htmlFor="enquiry-project-type"
                      className="block text-sm font-semibold text-slate-800"
                    >
                      Project Type <span className="text-red-700" aria-hidden="true">*</span>
                    </label>
                    <select
                      id="enquiry-project-type"
                      name="projectType"
                      required
                      value={values.projectType}
                      onChange={(e) =>
                        handleFieldChange('projectType', e.target.value as ProjectTypeOption)
                      }
                      onBlur={() => handleBlur('projectType')}
                      aria-invalid={showError('projectType')}
                      aria-describedby={showError('projectType') ? 'error-projectType' : undefined}
                      className={inputBaseClass('projectType')}
                    >
                      {(Object.keys(ESTIMATE_MULTIPLIERS) as ProjectTypeOption[]).map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                    {showError('projectType') && (
                      <p id="error-projectType" role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.projectType}</span>
                      </p>
                    )}
                  </div>

                  {/* Estimated Area */}
                  <div>
                    <label
                      htmlFor="enquiry-area"
                      className="block text-sm font-semibold text-slate-800"
                    >
                      Estimated Area (sq ft) <span className="text-red-700" aria-hidden="true">*</span>
                    </label>
                    <input
                      id="enquiry-area"
                      name="areaSqFt"
                      type="number"
                      min={200}
                      max={500000}
                      step={50}
                      required
                      value={values.areaSqFt}
                      onChange={(e) => handleFieldChange('areaSqFt', e.target.value)}
                      onBlur={() => handleBlur('areaSqFt')}
                      aria-invalid={showError('areaSqFt')}
                      aria-describedby={showError('areaSqFt') ? 'error-areaSqFt' : undefined}
                      placeholder="3500"
                      className={`${inputBaseClass('areaSqFt')} font-mono tabular-nums`}
                    />
                    {showError('areaSqFt') && (
                      <p id="error-areaSqFt" role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.areaSqFt}</span>
                      </p>
                    )}
                  </div>

                  {/* Target Budget Range */}
                  <div>
                    <label
                      htmlFor="enquiry-budget"
                      className="block text-sm font-semibold text-slate-800"
                    >
                      Target Budget Range <span className="text-red-700" aria-hidden="true">*</span>
                    </label>
                    <select
                      id="enquiry-budget"
                      name="budgetRange"
                      required
                      value={values.budgetRange}
                      onChange={(e) => handleFieldChange('budgetRange', e.target.value)}
                      onBlur={() => handleBlur('budgetRange')}
                      aria-invalid={showError('budgetRange')}
                      aria-describedby={showError('budgetRange') ? 'error-budgetRange' : undefined}
                      className={inputBaseClass('budgetRange')}
                    >
                      <option value="">Select budget range</option>
                      {BUDGET_RANGES.map((range) => (
                        <option key={range} value={range}>
                          {range}
                        </option>
                      ))}
                    </select>
                    {showError('budgetRange') && (
                      <p id="error-budgetRange" role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.budgetRange}</span>
                      </p>
                    )}
                  </div>

                  {/* Target Start Quarter */}
                  <div>
                    <label
                      htmlFor="enquiry-quarter"
                      className="block text-sm font-semibold text-slate-800"
                    >
                      Target Start Quarter <span className="text-red-700" aria-hidden="true">*</span>
                    </label>
                    <select
                      id="enquiry-quarter"
                      name="startQuarter"
                      required
                      value={values.startQuarter}
                      onChange={(e) => handleFieldChange('startQuarter', e.target.value)}
                      onBlur={() => handleBlur('startQuarter')}
                      aria-invalid={showError('startQuarter')}
                      aria-describedby={showError('startQuarter') ? 'error-startQuarter' : undefined}
                      className={inputBaseClass('startQuarter')}
                    >
                      <option value="">Select target start</option>
                      {START_QUARTERS.map((quarter) => (
                        <option key={quarter} value={quarter}>
                          {quarter}
                        </option>
                      ))}
                    </select>
                    {showError('startQuarter') && (
                      <p id="error-startQuarter" role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.startQuarter}</span>
                      </p>
                    )}
                  </div>

                  {/* Site Location */}
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="enquiry-location"
                      className="block text-sm font-semibold text-slate-800"
                    >
                      Project Site City or Address <span className="text-red-700" aria-hidden="true">*</span>
                    </label>
                    <input
                      id="enquiry-location"
                      name="siteLocation"
                      type="text"
                      required
                      value={values.siteLocation}
                      onChange={(e) => handleFieldChange('siteLocation', e.target.value)}
                      onBlur={() => handleBlur('siteLocation')}
                      aria-invalid={showError('siteLocation')}
                      aria-describedby={showError('siteLocation') ? 'error-siteLocation' : undefined}
                      placeholder="Portland, OR — Pearl District Parcel"
                      className={inputBaseClass('siteLocation')}
                    />
                    {showError('siteLocation') && (
                      <p id="error-siteLocation" role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.siteLocation}</span>
                      </p>
                    )}
                  </div>

                  {/* Scope Summary */}
                  <div className="sm:col-span-2">
                    <div className="flex items-baseline justify-between gap-2">
                      <label
                        htmlFor="enquiry-scope"
                        className="block text-sm font-semibold text-slate-800"
                      >
                        Scope Summary &amp; Site Notes <span className="text-red-700" aria-hidden="true">*</span>
                      </label>
                      <span className="font-mono text-xs text-slate-500 tabular-nums">
                        {values.scopeDetails.trim().length} / 20 min chars
                      </span>
                    </div>
                    <textarea
                      id="enquiry-scope"
                      name="scopeDetails"
                      rows={4}
                      required
                      value={values.scopeDetails}
                      onChange={(e) => handleFieldChange('scopeDetails', e.target.value)}
                      onBlur={() => handleBlur('scopeDetails')}
                      aria-invalid={showError('scopeDetails')}
                      aria-describedby={showError('scopeDetails') ? 'error-scopeDetails' : undefined}
                      placeholder="Describe structural type, permitting status, or key architectural milestones..."
                      className={`mt-1.5 block w-full rounded-lg border px-3.5 py-2.5 text-sm text-slate-900 bg-white transition-colors duration-150 ${
                        showError('scopeDetails')
                          ? 'border-red-600 focus:border-red-700'
                          : 'border-slate-300 hover:border-slate-400 focus:border-sky-700'
                      }`}
                    />
                    {showError('scopeDetails') && (
                      <p id="error-scopeDetails" role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.scopeDetails}</span>
                      </p>
                    )}
                  </div>

                  {/* Prototype Consent Checkbox */}
                  <div className="sm:col-span-2">
                    <div className="flex items-start gap-3">
                      <input
                        id="enquiry-consent"
                        name="prototypeConsent"
                        type="checkbox"
                        checked={values.prototypeConsent}
                        onChange={(e) => handleFieldChange('prototypeConsent', e.target.checked)}
                        onBlur={() => handleBlur('prototypeConsent')}
                        aria-invalid={showError('prototypeConsent')}
                        aria-describedby={
                          showError('prototypeConsent') ? 'error-prototypeConsent' : undefined
                        }
                        className="mt-0.5 h-5 w-5 shrink-0 rounded border-slate-300 text-sky-700 focus:ring-sky-700 cursor-pointer"
                      />
                      <label
                        htmlFor="enquiry-consent"
                        className="text-xs leading-relaxed text-slate-600 cursor-pointer"
                      >
                        I understand this is a fictional construction firm demonstration site;
                        inputs are validated in the browser without sending real data externally.{' '}
                        <span className="text-red-700" aria-hidden="true">*</span>
                      </label>
                    </div>
                    {showError('prototypeConsent') && (
                      <p id="error-prototypeConsent" role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.prototypeConsent}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-5">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex min-h-[44px] items-center justify-center rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-200/60 hover:text-slate-900 cursor-pointer"
                  >
                    Clear Form
                  </button>

                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-sky-700 px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-sky-800 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Submit Estimate Enquiry
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
