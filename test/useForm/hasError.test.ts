/*
 * This file is licensed under the MIT License (MIT)
 * Copyright (c) 2026 Karl STEIN
 */

import { renderHook } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { FormMode } from '../../src'
import useForm from '../../src/useForm'

function test(mode: FormMode) {
  it('should return true if there are errors', () => {
    const hook = renderHook(() =>
      useForm({
        mode,
        initialErrors: {
          a: 'invalid',
          b: 'invalid',
        },
      }),
    )
    expect(hook.result.current.hasError).toBe(true)
  })

  it('should return false if there are no errors', () => {
    const hook = renderHook(() =>
      useForm({
        mode,
        initialErrors: {
          a: null,
          b: undefined,
          c: false,
        },
      }),
    )
    expect(hook.result.current.hasError).toBe(false)
  })
}

describe('useForm({ mode : "controlled" }).hasError', () => {
  test('controlled')
})

describe('useForm({ mode: "uncontrolled" }).hasError', () => {
  test('uncontrolled')
})
