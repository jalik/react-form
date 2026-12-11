/*
 * This file is licensed under the MIT License (MIT)
 * Copyright (c) 2026 Karl STEIN
 */

import { Dispatch, RefObject, SetStateAction, useEffect, useMemo, useRef, useState } from 'react'

import { filterErrors } from './useFormErrors'
import { hasDefinedValues, hasTrueValues } from './utils'

/**
 * Tells how the form should read and write values.
 */
export type FormMode = 'controlled' | 'uncontrolled'
/**
 * Contains the form values.
 */
export type Values = Record<string, any>
/**
 * Allows any string while preserving autocomplete for known keys.
 */
export type LooseString<T extends string> = T | (string & {})
/**
 * Represents a primitive value.
 */
export type Primitive =
  | string
  | number
  | boolean
  | bigint
  | symbol
  | null
  | undefined
  | Date
  | File
  | Blob
/**
 * Tells if a type is any.
 */
export type IsAny<T> = 0 extends 1 & T ? true : false
/**
 * Represents all known nested paths of an array.
 */
export type KnownArrayPath<T> = T extends Primitive
  ? `${number}`
  : `${number}` | `${number}.${KnownFieldPath<T>}`
/**
 * Represents all known nested paths of an object.
 */
export type KnownObjectPath<T> = {
  [K in keyof T & string]: T[K] extends Primitive
    ? K
    : T[K] extends readonly (infer I)[]
      ? K | `${K}.${KnownArrayPath<I>}`
      : T[K] extends object
        ? K | `${K}.${KnownFieldPath<T[K]>}`
        : K
}[keyof T & string]
/**
 * Represents all known nested paths of a value.
 */
export type KnownFieldPath<T> =
  IsAny<T> extends true
    ? string
    : T extends Primitive
      ? never
      : T extends readonly (infer I)[]
        ? KnownArrayPath<I>
        : T extends object
          ? KnownObjectPath<T>
          : never
/**
 * Represents a field path.
 */
export type FieldPath<V extends Values> = LooseString<KnownFieldPath<V>>
/**
 * Contains field paths and values.
 */
export type PathsAndValues<V extends Values> = Partial<V> &
  Partial<Record<FieldPath<V>, unknown | null | undefined>>
/**
 * Contains form values as object or a flat object with paths and values.
 */
export type PathsOrValues<V extends Values> = PathsAndValues<V> | Partial<V>
/**
 * Contains the form errors.
 */
export type Errors<E = Error> = Record<string, E | undefined | null>
/**
 * Contains info about modified fields.
 */
export type ModifiedState = Record<string, boolean>
/**
 * Contains info about touched fields.
 */
export type TouchedState = Record<string, boolean>

export type FormState<V extends Values = Values, E = Error, R = unknown> = {
  /**
   * Disables all fields and buttons.
   */
  disabled: boolean
  /**
   * The fields errors.
   */
  errors: Errors<E>
  /**
   * Tells if there are any error.
   */
  hasError: boolean
  /**
   * Tells if the form was initialized.
   */
  initialized: boolean
  /**
   * Sets initial errors.
   */
  initialErrors: Errors<E>
  /**
   * Sets initial modified fields.
   */
  initialModified: ModifiedState
  /**
   * Sets initial touched fields.
   */
  initialTouched: TouchedState
  /**
   * Contains initial form values.
   */
  initialValues: V | undefined
  /**
   * The loading error.
   */
  loadError: Error | undefined
  /**
   * Tells if the form is loading.
   */
  loading: boolean
  /**
   * Tells if the form was modified.
   */
  modified: boolean
  /**
   Contains modified fields state (controlled mode).
   */
  modifiedFields: ModifiedState
  /**
   * Tells if the form will trigger a validation or if it will validate some fields.
   */
  needValidation: boolean | FieldPath<V>[]
  /**
   * The number of times the form was submitted (count is reset on success).
   */
  submitCount: number
  /**
   * The submit error.
   */
  submitError: Error | undefined
  /**
   * The submit result returned by onSubmit promise.
   */
  submitResult: R | undefined
  /**
   * Tells if the form was submitted successfully.
   */
  submitted: boolean
  /**
   * Tells if the form is submitting.
   */
  submitting: boolean
  /**
   * Tells if the form was touched.
   */
  touched: boolean
  /**
   * Contains the touched fields state (controlled mode).
   */
  touchedFields: TouchedState
  /**
   * The validation error.
   */
  validateError: Error | undefined
  /**
   * Tells if the form was validated.
   */
  validated: boolean
  /**
   * Tells if the form is validating.
   */
  validating: boolean
  /**
   * The form values.
   */
  values: V
}

export type UseFormStateOptions<V extends Values, E, R> = {
  debug?: boolean
  /**
   * Sets the initial state of the form.
   */
  initialState: Partial<FormState<V, E, R>>
}

export type UseFormStateHook<V extends Values, E, R> = {
  /**
   * Enable debug logging.
   */
  debug?: boolean
  /**
   * The errors ref (uncontrolled mode).
   */
  errorsRef: RefObject<Errors<E>>
  /**
   * Tells if the form was initialized (uncontrolled mode).
   */
  initializedRef: RefObject<boolean>
  /**
   * The initial values ref (uncontrolled mode).
   */
  initialValuesRef: RefObject<V | undefined>
  /**
   * The modified fields ref (uncontrolled mode).
   */
  modifiedRef: RefObject<ModifiedState>
  /**
   * The current state of the form.
   */
  state: FormState<V, E, R>
  /**
   * Sets the new state of the form.
   */
  setState: Dispatch<SetStateAction<FormState<V, E, R>>>
  /**
   * The touched fields ref (uncontrolled mode).
   */
  touchedRef: RefObject<TouchedState>
  /**
   * The values ref (uncontrolled mode).
   */
  valuesRef: RefObject<V>
}

function useFormState<V extends Values, E, R>(
  options: UseFormStateOptions<V, E, R>,
): UseFormStateHook<V, E, R> {
  const { debug = false, initialState } = options

  const [state, setState] = useState<FormState<V, E, R>>(() => ({
    disabled: initialState.disabled ?? false,
    errors: filterErrors(initialState?.errors),
    hasError: initialState.hasError ?? false,
    initialized: initialState?.initialValues != null,
    initialErrors: filterErrors(initialState?.initialErrors),
    initialModified: initialState.initialModified ?? {},
    initialTouched: initialState.initialTouched ?? {},
    initialValues: initialState.initialValues,
    loadError: initialState.loadError,
    loading: initialState.loading ?? false,
    modified: initialState.modified ?? false,
    modifiedFields: initialState?.initialModified ?? {},
    needValidation: initialState.needValidation ?? false,
    submitCount: initialState.submitCount ?? 0,
    submitError: initialState.submitError,
    submitResult: initialState.submitResult,
    submitted: initialState.submitted ?? false,
    submitting: initialState.submitting ?? false,
    touched: initialState.touched ?? false,
    touchedFields: initialState?.initialTouched ?? {},
    validateError: initialState.validateError,
    validated: initialState.validated ?? false,
    validating: initialState.validating ?? false,
    values: initialState?.initialValues ?? ({} as V),
  }))

  const errorsRef = useRef<Errors<E>>(state.errors)
  const initialValuesRef = useRef<V | undefined>(state.initialValues)
  const initializedRef = useRef<boolean>(state.initialized)
  const modifiedRef = useRef<ModifiedState>(state.initialModified ?? {})
  const touchedRef = useRef<TouchedState>(state.initialTouched ?? {})
  const valuesRef = useRef<V>(state.values ?? {})

  // Computed values.
  const computedState = useMemo(
    () => ({
      ...state,
      hasError: hasDefinedValues(state.errors),
      initialized: state.initialValues != null,
      modified: hasTrueValues(modifiedRef.current),
      touched: hasTrueValues(touchedRef.current),
      // Make sure form is never marked as validated when it has errors.
      validated: state.validated && !hasDefinedValues(state.errors),
    }),
    [state],
  )

  useEffect(() => {
    if (debug) {
      // oxlint-disable-next-line no-console
      console.debug('FORM STATE', computedState)
    }
  }, [computedState, debug])

  return {
    debug,
    errorsRef,
    initializedRef,
    initialValuesRef,
    modifiedRef,
    setState,
    state: computedState,
    touchedRef,
    valuesRef,
  }
}

export default useFormState
