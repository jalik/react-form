/*
 * This file is licensed under the MIT License (MIT)
 * Copyright (c) 2026 Karl STEIN
 */

import { renderHook } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { FormMode } from '../../src'
import useForm from '../../src/useForm'

function tests(mode: FormMode) {
  const initialErrors = {
    a: 'invalid',
    b: 'required',
  }

  it('should return all errors', () => {
    const hook = renderHook(() =>
      useForm({
        mode,
        initialErrors,
      }),
    )
    expect(hook.result.current.getErrors()).toStrictEqual(initialErrors)
  })
}

describe('useForm({ mode: "controlled" }).getErrors()', () => {
  tests('controlled')
})

describe('useForm({ mode: "uncontrolled" }).getErrors()', () => {
  tests('uncontrolled')
})
