import { useCallback, useMemo, useRef, useState } from 'react';
import { z, type ZodSafeParseResult } from 'zod';

import type { AppTextFieldProps, AppTextFieldStatus } from './AppTextField.types';

type Errors<T> = Partial<Record<keyof T, string>>;
type Touched<T> = Partial<Record<keyof T, boolean>>;

function zodErrorsToMap<T extends Record<string, unknown>>(result: ZodSafeParseResult<T>): Errors<T> {
  if (result.success) return {};
  const out: Errors<T> = {};
  for (const issue of result.error.issues) {
    const key = issue.path[0];
    if (typeof key === 'string') {
      (out as any)[key] = issue.message;
    }
  }
  return out;
}

export function useZodTextFieldForm<TValues extends Record<string, string>>(args: {
  initialValues: TValues;
  schema: z.ZodType<TValues>;
  /**
   * Когда показывать ошибку пользователю.
   * - onBlur: после выхода из поля
   * - onSubmit: только после submit попытки (но можно валидировать на blur вручную через validateField)
   */
  errorMode?: 'onBlur' | 'onSubmit';
}) {
  const { initialValues, schema, errorMode = 'onBlur' } = args;

  const initialRef = useRef(initialValues);
  const [values, setValues] = useState<TValues>(() => initialRef.current);
  const [touched, setTouched] = useState<Touched<TValues>>({});
  const [submitCount, setSubmitCount] = useState(0);

  const validateAll = useCallback((): Errors<TValues> => {
    const result = schema.safeParse(values);
    return zodErrorsToMap(result);
  }, [schema, values]);

  const validateField = useCallback(
    (key: keyof TValues): string | undefined => {
      const result = schema.safeParse(values);
      if (result.success) return undefined;
      const issue = result.error.issues.find((i) => i.path[0] === key);
      return issue?.message;
    },
    [schema, values],
  );

  const setValue = useCallback((key: keyof TValues, text: string) => {
    setValues((prev) => ({ ...prev, [key]: text }));
  }, []);

  const markTouched = useCallback((key: keyof TValues) => {
    setTouched((prev) => ({ ...prev, [key]: true }));
  }, []);

  const submit = useCallback(() => {
    setSubmitCount((c) => c + 1);
    const errors = validateAll();
    const ok = Object.keys(errors).length === 0;
    return { ok, errors };
  }, [validateAll]);

  const getFieldStatus = useCallback(
    (key: keyof TValues, errors: Errors<TValues>): AppTextFieldStatus => {
      const hasError = Boolean(errors[key]);
      if (hasError) return 'error';
      const val = values[key];
      if (typeof val === 'string' && val.trim().length > 0) return 'success';
      return 'default';
    },
    [values],
  );

  const derivedErrors = useMemo(() => {
    const errors = validateAll();

    const shouldShow = (key: keyof TValues) => {
      if (errorMode === 'onBlur') return Boolean(touched[key]);
      return submitCount > 0;
    };

    const shown: Errors<TValues> = {};
    for (const k of Object.keys(errors) as Array<keyof TValues>) {
      if (shouldShow(k)) {
        shown[k] = errors[k];
      }
    }
    return { all: errors, shown };
  }, [errorMode, submitCount, touched, validateAll]);

  const getTextFieldProps = useCallback(
    (key: keyof TValues, base: { label: string; placeholder?: string; testID?: string }) => {
      const errorText = derivedErrors.shown[key];
      const status = getFieldStatus(key, derivedErrors.shown);

      const props: AppTextFieldProps = {
        label: base.label,
        value: values[key] ?? '',
        placeholder: base.placeholder,
        onChangeText: (t) => setValue(key, t),
        status,
        errorText,
        testID: base.testID,
        onBlur: () => {
          markTouched(key);
        },
      };

      return props;
    },
    [derivedErrors.shown, getFieldStatus, markTouched, setValue, values],
  );

  return useMemo(
    () => ({
      values,
      setValue,
      touched,
      markTouched,
      validateAll,
      validateField,
      errors: derivedErrors,
      submit,
      getTextFieldProps,
    }),
    [derivedErrors, markTouched, setValue, submit, touched, validateAll, validateField, values, getTextFieldProps],
  );
}

