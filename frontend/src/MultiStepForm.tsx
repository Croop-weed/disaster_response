// src/MultiStepForm.tsx
import React, { useState } from 'react';
import { formSteps } from './minimalFormConfig';
import type { FormDataState } from './type';

export type PredictionResponse = {
  prediction: number;
  stored_row?: Record<string, unknown> | null;
};

interface MultiStepFormProps {
  onSuccess?: (response: PredictionResponse) => void;
}

export default function MultiStepForm({ onSuccess }: MultiStepFormProps) {
  const [currentStepIdx, setCurrentStepIdx] = useState<number>(0);
  const [formData, setFormData] = useState<FormDataState>({});
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submissionError, setSubmissionError] = useState<string>('');
  const [submissionResponse, setSubmissionResponse] = useState<PredictionResponse | null>(null);

  const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:8000/api/predict';

  const currentStep = formSteps[currentStepIdx];
  const totalSteps = formSteps.length;

  const handleChange = (fieldId: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [fieldId]: value,
    }));
  };

  const handleNext = async (e: React.FormEvent) => {
    e.preventDefault();

    if (currentStepIdx < totalSteps - 1) {
      setCurrentStepIdx((prev) => prev + 1);
      return;
    }

    setIsSubmitting(true);
    setSubmissionError('');

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.detail || 'Unable to submit assessment');
      }

      const payload: PredictionResponse = {
        prediction: Number(result.prediction),
        stored_row: result.stored_row ?? null,
      };

      setSubmissionResponse(payload);
      onSuccess?.(payload);
      setIsSubmitted(true);
    } catch (error: unknown) {
      setSubmissionError(error instanceof Error ? error.message : 'Submission failed');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleBack = () => {
    if (currentStepIdx > 0) {
      setCurrentStepIdx((prev) => prev - 1);
    }
  };

  const handleReset = () => {
    setCurrentStepIdx(0);
    setFormData({});
    setSubmissionResponse(null);
    setSubmissionError('');
    setIsSubmitted(false);
  };

  const isStepInvalid = (): boolean => {
    return currentStep.fields.some(field => field.required && !formData[field.id]);
  };

  if (isSubmitted && submissionResponse) {
    return (
      <div className="space-y-6">
        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-8 shadow-xl">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-2xl font-bold text-white">Submission complete</h2>
              <p className="mt-2 text-sm text-slate-400">Prediction received from backend and shared with the dashboard.</p>
            </div>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center justify-center rounded-3xl bg-amber-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-amber-400"
            >
              New prediction
            </button>
          </div>

          <div className="mt-6 rounded-3xl bg-slate-950 p-6 text-sm text-slate-200">
            <pre className="overflow-x-auto text-left text-sm leading-relaxed">{JSON.stringify(submissionResponse, null, 2)}</pre>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-slate-800 bg-slate-900 p-8 shadow-xl">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-amber-400">Disaster response input</p>
            <h2 className="mt-3 text-3xl font-bold text-white">Fill event details</h2>
            <p className="mt-2 text-sm text-slate-400">Submit this form to generate a backend prediction.</p>
          </div>
          <div className="rounded-3xl bg-slate-950 px-4 py-3 text-sm text-slate-300">Step {currentStepIdx + 1} / {totalSteps}</div>
        </div>

        <form onSubmit={handleNext} className="space-y-6">
          {currentStep.fields.map((field) => (
            <div key={field.id} className="flex flex-col gap-3">
              <label className="text-sm font-semibold text-slate-100">
                {field.label} {field.required && <span className="text-amber-400">*</span>}
              </label>

              {field.type === 'option' && field.options && (
                <div className="grid gap-2 sm:grid-cols-2">
                  {field.options.map((option) => {
                    const isSelected = formData[field.id] === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        onClick={() => handleChange(field.id, option)}
                        className={`rounded-3xl border px-4 py-3 text-left text-sm transition ${
                          isSelected
                            ? 'border-amber-400 bg-amber-500/10 text-amber-200'
                            : 'border-slate-700 bg-slate-950 text-slate-300 hover:border-slate-500'
                        }`}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
              )}

              {field.type === 'text' && (
                <input
                  type="text"
                  placeholder={field.placeholder}
                  value={formData[field.id] || ''}
                  onChange={(e) => handleChange(field.id, e.target.value)}
                  className="w-full rounded-3xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-amber-400 focus:ring-2 focus:ring-amber-500/20"
                />
              )}

              {field.type === 'textarea' && (
                <textarea
                  placeholder={field.placeholder}
                  rows={4}
                  value={formData[field.id] || ''}
                  onChange={(e) => handleChange(field.id, e.target.value)}
                  className="w-full rounded-3xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-amber-400 focus:ring-2 focus:ring-amber-500/20 resize-none"
                />
              )}
            </div>
          ))}

          <div className="flex flex-col gap-3 pt-4 border-t border-slate-800 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="button"
              onClick={handleBack}
              disabled={currentStepIdx === 0 || isSubmitting}
              className={`rounded-3xl px-5 py-3 text-sm font-semibold transition ${
                currentStepIdx === 0 || isSubmitting
                  ? 'border border-slate-700 text-slate-500'
                  : 'border border-slate-700 text-slate-100 hover:border-amber-400 hover:text-amber-300'
              }`}
            >
              Back
            </button>

            <button
              type="submit"
              disabled={isStepInvalid() || isSubmitting}
              className={`rounded-3xl px-6 py-3 text-sm font-semibold transition ${
                isStepInvalid() || isSubmitting
                  ? 'bg-slate-700 text-slate-500 cursor-not-allowed'
                  : 'bg-amber-500 text-slate-950 hover:bg-amber-400'
              }`}
            >
              {isSubmitting ? 'Submitting...' : currentStepIdx === totalSteps - 1 ? 'Submit' : 'Continue'}
            </button>
          </div>

          {submissionError && <p className="text-sm text-rose-400">{submissionError}</p>}
        </form>
      </div>
    </div>
  );
}
