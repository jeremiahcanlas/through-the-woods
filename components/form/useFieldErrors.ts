import { useRef, useState, type FocusEvent, type FormEvent } from "react";

import type { FieldErrors } from "@/lib/fieldErrors";
import { isOneOf } from "@/lib/guards";

type UseFieldErrorsOptions<Name extends string> = {
  fieldNames: readonly Name[];
  /** Checks the whole form and returns every current problem. */
  validate: (formData: FormData) => FieldErrors<Name>;
};

const withMessage = <Name extends string>(
  errors: FieldErrors<Name>,
  name: Name,
  message: string | undefined
): FieldErrors<Name> => {
  const next = { ...errors };

  if (message) {
    next[name] = message;
  } else {
    delete next[name];
  }

  return next;
};

const pickErrors = <Name extends string>(
  errors: FieldErrors<Name>,
  names: Name[]
): FieldErrors<Name> =>
  names.reduce<FieldErrors<Name>>(
    (picked, name) => withMessage(picked, name, errors[name]),
    {}
  );

/**
 * When to show a form's validation errors, for forms whose inputs keep their
 * own values (uncontrolled) and are read with FormData.
 *
 * - A field's problem shows once the visitor leaves it after typing in it,
 *   not while they're still typing, and not when they only tab through.
 * - Once shown, the field is rechecked on every edit, so the message goes
 *   away the moment it's fixed.
 * - Submitting shows every problem and moves focus to the first one.
 *
 * The handlers go on the <form>: focus and change events bubble up from
 * every input, so no field needs wiring of its own.
 */
export const useFieldErrors = <Name extends string>({
  fieldNames,
  validate,
}: UseFieldErrorsOptions<Name>) => {
  const [errors, setErrors] = useState<FieldErrors<Name>>({});
  // Refs, not state: they decide what to show but never show anything.
  const editedNamesRef = useRef(new Set<Name>());
  const hasSubmittedRef = useRef(false);

  const toFieldName = (target: EventTarget): Name | undefined => {
    const isNamedControl =
      target instanceof HTMLInputElement ||
      target instanceof HTMLTextAreaElement;

    return isNamedControl && isOneOf(fieldNames, target.name)
      ? target.name
      : undefined;
  };

  const handleBlur = (event: FocusEvent<HTMLFormElement>) => {
    const name = toFieldName(event.target);

    if (!name) {
      return;
    }

    if (!hasSubmittedRef.current && !editedNamesRef.current.has(name)) {
      return;
    }

    const allErrors = validate(new FormData(event.currentTarget));
    setErrors((current) => withMessage(current, name, allErrors[name]));
  };

  const handleChange = (event: FormEvent<HTMLFormElement>) => {
    const name = toFieldName(event.target);

    if (name) {
      editedNamesRef.current.add(name);
    }

    const shownNames = fieldNames.filter((fieldName) => errors[fieldName]);

    if (shownNames.length === 0) {
      return;
    }

    setErrors(pickErrors(validate(new FormData(event.currentTarget)), shownNames));
  };

  /** Shows the given problems and focuses the first one in the form. */
  const reportErrors = (form: HTMLFormElement, nextErrors: FieldErrors<Name>) => {
    hasSubmittedRef.current = true;
    setErrors(nextErrors);

    // form.elements is in document order, so this is the topmost problem.
    const firstInvalid = Array.from(form.elements).find((element) => {
      const name = toFieldName(element);

      return name !== undefined && Boolean(nextErrors[name]);
    });

    if (firstInvalid instanceof HTMLElement) {
      // Centered rather than at the top edge, where the sticky header would
      // cover it.
      firstInvalid.focus({ preventScroll: true });
      firstInvalid.scrollIntoView({ block: "center" });
    }
  };

  const clearErrors = () => {
    hasSubmittedRef.current = false;
    editedNamesRef.current.clear();
    setErrors({});
  };

  return { errors, handleBlur, handleChange, reportErrors, clearErrors };
};
