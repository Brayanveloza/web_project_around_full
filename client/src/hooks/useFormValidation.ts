import { useCallback, useState } from "react";
import type { ChangeEvent } from "react";

type Values = Record<string, string>;
type Errors = Record<string, string>;

// Mensaje en español según la regla que falla
function getMessage(input: HTMLInputElement): string {
  const { validity } = input;

  if (validity.valid) return "";
  if (validity.valueMissing) return "Este campo es obligatorio.";

  if (validity.typeMismatch) {
    return input.type === "email"
      ? "Introduce una dirección de correo válida."
      : "Introduce una dirección web válida.";
  }

  if (validity.tooShort) {
    return `Debe tener al menos ${input.minLength} caracteres (ahora tiene ${input.value.length}).`;
  }

  if (validity.tooLong) {
    return `Debe tener como máximo ${input.maxLength} caracteres.`;
  }

  return input.validationMessage;
}

export function useFormValidation(
  initialValues: Values = {},
  initialValid = false,
) {
  const [values, setValues] = useState<Values>(initialValues);
  const [errors, setErrors] = useState<Errors>({});
  const [isValid, setIsValid] = useState<boolean>(initialValid);

  const handleChange = (event: ChangeEvent<HTMLInputElement>): void => {
    const input = event.target;

    setValues((prev) => ({ ...prev, [input.name]: input.value }));
    setErrors((prev) => ({ ...prev, [input.name]: getMessage(input) }));
    setIsValid(input.form?.checkValidity() ?? false);
  };

  const resetForm = useCallback(
    (newValues: Values = {}, valid = false): void => {
      setValues(newValues);
      setErrors({});
      setIsValid(valid);
    },
    [],
  );

  return { values, errors, isValid, handleChange, resetForm };
}