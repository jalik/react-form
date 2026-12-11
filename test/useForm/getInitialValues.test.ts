/*
 * This file is licensed under the MIT License (MIT)
 * Copyright (c) 2026 Karl STEIN
 */

import { renderHook } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { FormMode } from '../../src'
import useForm from '../../src/useForm'

function tests(mode: FormMode) {
  it('should return initial values if set', () => {
    const initialValues = {
      a: 1,
      b: null,
    }
    const hook = renderHook(() =>
      useForm({
        mode,
        initialValues,
      }),
    )
    expect(hook.result.current.getInitialValues()).toStrictEqual(initialValues)
  })

  it('should return undefined if not set', () => {
    const hook = renderHook(() =>
      useForm({
        mode,
      }),
    )
    expect(hook.result.current.getInitialValues()).toBe(undefined)
  })
}

describe('useForm({ mode: "controlled" }).getInitialValues()', () => {
  tests('controlled')
})

describe('useForm({ mode: "uncontrolled" }).getInitialValues()', () => {
  tests('uncontrolled')
})
