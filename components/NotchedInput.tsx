"use client";

import { useEffect, useRef, useState } from "react";
import type { InputHTMLAttributes } from "react";

interface NotchedInputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "id"> {
  id: string;
  label: string;
  isPassword?: boolean;
  customError?: string;
  defaultErrorText?: string;
}

export function NotchedInput({
  id,
  label,
  isPassword = false,
  customError = "",
  defaultErrorText = "Mohon isi kolom ini dengan benar.",
  type = "text",
  className = "",
  onBlur,
  onInput,
  onInvalid,
  ...rest
}: NotchedInputProps) {
  const [visible, setVisible] = useState(false);
  const [interacted, setInteracted] = useState(false);
  const [invalidMessage, setInvalidMessage] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const errorId = `${id}-error`;

  useEffect(() => {
    const el = inputRef.current;
    if (!el) return;
    el.setCustomValidity(customError);
    if (interacted) {
      const isValid = el.validity.valid;
      setInvalidMessage(
        isValid ? "" : customError || el.validationMessage || defaultErrorText
      );
    }
  }, [customError, defaultErrorText, interacted]);

  const syncValidity = (el: HTMLInputElement, markInteracted: boolean) => {
    if (markInteracted && !interacted) {
      setInteracted(true);
    }
    const active = markInteracted || interacted;
    if (!active) return;

    if (!el.validity.valid) {
      setInvalidMessage(
        customError || el.validationMessage || defaultErrorText
      );
    } else {
      setInvalidMessage("");
    }
  };

  const isInvalid = interacted && invalidMessage.length > 0;
  const resolvedType = isPassword ? (visible ? "text" : "password") : type;

  return (
    <div className={`sakoe-field ${className}`.trim()}>
      <div className="sakoe-field-box relative flex h-[50px] items-center rounded-full border-2 border-[#0B43E6] bg-white px-5 transition-colors focus-within:ring-2 focus-within:ring-[#0B43E6]/20">
        <label
          htmlFor={id}
          className="sakoe-field-label absolute -top-2.5 left-5 bg-white px-2 text-[13px] font-bold leading-none text-[#0B43E6]"
        >
          {label}
        </label>
        <input
          ref={inputRef}
          id={id}
          type={resolvedType}
          aria-invalid={isInvalid ? "true" : "false"}
          aria-describedby={isInvalid ? errorId : undefined}
          className={`w-full bg-transparent text-[14px] font-medium text-[#0B2265] placeholder:text-[#94A3B8] focus:outline-none ${
            isInvalid ? "is-user-invalid" : ""
          }`.trim()}
          onBlur={(e) => {
            syncValidity(e.currentTarget, true);
            onBlur?.(e);
          }}
          onInput={(e) => {
            if (interacted) {
              syncValidity(e.currentTarget, false);
            }
            onInput?.(e);
          }}
          onInvalid={(e) => {
            syncValidity(e.currentTarget, true);
            onInvalid?.(e);
          }}
          {...rest}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setVisible((prev) => !prev)}
            aria-label={visible ? "Sembunyikan password" : "Tampilkan password"}
            aria-pressed={visible}
            className="ml-2 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[#0B43E6] transition hover:bg-[#EEF3FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B43E6] cursor-pointer"
          >
            {visible ? (
              <svg
                viewBox="0 0 24 24"
                className="h-[19px] w-[19px]"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M17.94 17.94A10.94 10.94 0 0 1 12 20c-6 0-10-8-10-8a18.4 18.4 0 0 1 5.06-5.94" />
                <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c6 0 10 8 10 8a18.5 18.5 0 0 1-2.16 3.19" />
                <path d="M14.12 14.12a3 3 0 1 1-4.24-4.24" />
                <line x1="2" y1="2" x2="22" y2="22" />
              </svg>
            ) : (
              <svg
                viewBox="0 0 24 24"
                className="h-[19px] w-[19px]"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7Z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
            )}
          </button>
        )}
      </div>
      <p
        id={errorId}
        className="sakoe-field-error mt-1.5 px-4 text-[12px] font-medium text-[#DC2626]"
      >
        {isInvalid ? `Error: ${invalidMessage}` : ""}
      </p>
    </div>
  );
}
