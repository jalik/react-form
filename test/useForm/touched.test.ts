/*
 * This file is licensed under the MIT License (MIT)
 * Copyright (c) 2026 Karl STEIN
 */

import { renderHook } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { FormMode } from '../../src'
import useForm from '../../src/useForm'

function test(mode: FormMode) {
  it('should return true if the form was touched', () => {
    const hook = renderHook(() =>
      useForm({
        mode,
        initialTouched: { a: true },
      }),
    )
    expect(hook.result.current.touched).toBe(true)
  })

  it('should return false if the form was not touched', () => {
    const hook = renderHook(() =>
      useForm({
        mode,
        initialTouched: { a: false },
      }),
    )
    expect(hook.result.current.touched).toBe(false)
  })
}

describe('useForm({ mode : "controlled" }).touched', () => {
  test('controlled')
})

describe('useForm({ mode: "uncontrolled" }).touched', () => {
  test('uncontrolled')
})
