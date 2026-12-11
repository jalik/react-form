/*
 * This file is licensed under the MIT License (MIT)
 * Copyright (c) 2026 Karl STEIN
 */

import { act, renderHook } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { Errors, FormMode } from '../../src'
import useForm from '../../src/useForm'

async function validate(): Promise<Errors> {
  throw new Error('Unknown error')
}

function tests(mode: FormMode) {
  const initialValues = {
    a: 1,
    b: 2,
  }
  it('should contain the error thrown during validation', async () => {
    const hook = renderHook(() =>
      useForm({
        mode,
        initialValues,
        validate,
      }),
    )
    expect(hook.result.current.validateError).toBeUndefined()
    await act(() => hook.result.current.validate())
    expect(hook.result.current.validateError).toBeDefined()
  })
}

describe('useForm({ mode: "controlled" }).validateError', () => {
  tests('controlled')
})

describe('useForm({ mode: "uncontrolled" }).validateError', () => {
  tests('uncontrolled')
})
