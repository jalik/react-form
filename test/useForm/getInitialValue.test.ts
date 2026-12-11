/*
 * This file is licensed under the MIT License (MIT)
 * Copyright (c) 2026 Karl STEIN
 */

import { renderHook } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { FormMode } from '../../src'
import useForm from '../../src/useForm'

function tests(mode: FormMode) {
  it('should return initial value if set', () => {
    const hook = renderHook(() =>
      useForm({
        mode,
        initialValues: {
          a: 1,
          b: null,
        },
      }),
    )
    expect(hook.result.current.getInitialValue('a')).toBe(1)
    expect(hook.result.current.getInitialValue('b')).toBe(null)
  })

  it('should return undefined if not set', () => {
    const hook = renderHook(() =>
      useForm({
        mode,
        initialValues: {
          a: 1,
          b: null,
        },
      }),
    )
    expect(hook.result.current.getInitialValue('c')).toBe(undefined)
  })

  it('should return default value if set and initial value is missing', () => {
    const hook = renderHook(() =>
      useForm({
        mode,
        initialValues: {
          a: 1,
          b: null,
        },
      }),
    )
    expect(hook.result.current.getInitialValue('c', 2)).toBe(2)
  })
}

describe('useForm({ mode: "controlled" }).getInitialValue()', () => {
  tests('controlled')
})

describe('useForm({ mode: "uncontrolled" }).getInitialValue()', () => {
  tests('uncontrolled')
})
