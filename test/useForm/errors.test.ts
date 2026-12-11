/*
 * This file is licensed under the MIT License (MIT)
 * Copyright (c) 2026 Karl STEIN
 */

import { renderHook } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { FormMode } from '../../src'
import useForm from '../../src/useForm'

function test(mode: FormMode) {
  it('should return all errors', () => {
    const initialErrors = {
      a: 'invalid',
      b: 'required',
    }
    const hook = renderHook(() =>
      useForm({
        mode,
        initialErrors,
      }),
    )
    expect(hook.result.current.errors).toStrictEqual(initialErrors)
  })
}

describe('useForm({ mode : "controlled" }).errors', () => {
  test('controlled')
})

describe('useForm({ mode: "uncontrolled" }).errors', () => {
  test('uncontrolled')
})
