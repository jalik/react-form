/*
 * This file is licensed under the MIT License (MIT)
 * Copyright (c) 2026 Karl STEIN
 */

import { RefObject, useCallback, useEffect, useRef } from 'react'

import { UseFormErrorsHook } from './useFormErrors'
import { UseFormStateHook, Values } from './useFormState'
import { UseFormStatusHook } from './useFormStatus'
import { UseFormValuesHook } from './useFormValues'
import { build, clone } from './utils'

export type AfterSubmitOption = 'clear' | 'initialize' | 'reset' | null

export type UseFormSubmissionOptions<V extends Values, E, R> = {
  /**
   * Tells what to do with form values after submit.
   */
  afterSubmit?: AfterSubmitOption
  /**
   * The form errors hook.
   */
  formErrors: UseFormErrorsHook<V, E>
  /**
   * The form state hook.
   */
  formState: UseFormStateHook<V, E, R>
  /**
   * The form status hook.
   */
  formStatus: UseFormStatusHook<V>
  /**
   * The form values hook.
   */
  formValues: UseFormValuesHook<V>
  /**
   * Replaces empty string by null on change and on submit.
   */
  nullify?: boolean
  /**
   * Called when form submission has failed.
   * @param error
   */
  onError?(error: Error): void
  /**
   * Called when form has been successfully submitted.
   * @param result
   * @param values
   */
  onSuccess?(result: R, values: V): void
  /**
   * Handle values to submit.
   * @param values
   */
  submit?(values: V): Promise<R>
  /**
   * Enables trimming on submit.
   */
  trimOnSubmit?: boolean
}

export type UseFormSubmissionHook<V extends Values, E, R> = {
  /**
   * Submits form values.
   */
  submit: () => Promise<R | undefined>
  /**
   * The ref of the submit function.
   */
  submitRef: RefObject<UseFormSubmissionOptions<V, E, R>['submit']>
}

function useFormSubmission<V extends Values, E, R>(
  options: UseFormSubmissionOptions<V, E, R>,
): UseFormSubmissionHook<V, E, R> {
  const {
    afterSubmit,
    formErrors,
    formState,
    formStatus,
    formValues,
    nullify,
    onError,
    onSuccess,
    submit: submitFunc,
    trimOnSubmit,
  } = options

  const { setState } = formState
  const { clearErrors } = formErrors

  const submitRef = useRef(submitFunc)

  const { clearModifiedFields, clearTouchedFields } = formStatus

  const { clearValues, getValues, resetValues, setInitialValues } = formValues

  const submit = useCallback<UseFormSubmissionHook<V, E, R>['submit']>(() => {
    if (submitRef.current == null) {
      return Promise.reject(new Error('No submit function provided'))
    }
    let values = clone(getValues())

    if (trimOnSubmit || nullify) {
      const paths = Object.keys(values)

      for (let i = 0; i < paths.length; i++) {
        const path = paths[i]
        const value: unknown = values[path]

        if (typeof value === 'string') {
          // Remove extra spaces.
          let nextValue: string | null = trimOnSubmit ? value.trim() : value

          // Remplace empty string by null.
          if (nextValue === '' && nullify) {
            nextValue = null
          }
          if (nextValue !== value) {
            values = build(path, nextValue, values)
          }
        }
      }
    }

    setState((s) => ({
      ...s,
      submitCount: s.submitCount + 1,
      submitError: undefined,
      submitResult: undefined,
      submitted: false,
      submitting: true,
    }))

    return Promise.resolve(submitRef.current(values))
      .then((result): R => {
        setState((s) => ({
          ...s,
          submitCount: 0,
          submitError: undefined,
          submitResult: result,
          submitted: true,
          submitting: false,
        }))

        clearErrors(undefined, { forceUpdate: false })
        clearModifiedFields(undefined, { forceUpdate: false })
        clearTouchedFields(undefined, { forceUpdate: false })

        if (afterSubmit === 'clear') {
          clearValues(undefined, { forceUpdate: true })
        } else if (afterSubmit === 'initialize') {
          setInitialValues(values)
        } else if (afterSubmit === 'reset') {
          resetValues(undefined, { forceUpdate: true })
        }

        if (onSuccess) {
          onSuccess(result, values)
        }
        return result
      })
      .catch((error) => {
        if (onError) {
          onError(error)
        }
        setState((s) => ({
          ...s,
          submitError: error,
          submitted: false,
          submitting: false,
        }))
        return undefined
      })
  }, [
    afterSubmit,
    clearErrors,
    clearModifiedFields,
    clearTouchedFields,
    clearValues,
    getValues,
    nullify,
    onError,
    onSuccess,
    resetValues,
    setInitialValues,
    setState,
    trimOnSubmit,
  ])

  useEffect(() => {
    submitRef.current = submitFunc
  }, [submitFunc])

  return {
    submit,
    submitRef,
  }
}

export default useFormSubmission
