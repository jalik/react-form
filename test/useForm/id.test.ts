/*
 * This file is licensed under the MIT License (MIT)
 * Copyright (c) 2026 Karl STEIN
 */

import { renderHook } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { FormMode } from '../../src'
import useForm from '../../src/useForm'

function test(mode: FormMode) {
  it('should return a generated ID', () => {
    const initialValues = { a: 1 }
    const hook = renderHook(() =>
      useForm({
        mode,
        initialValues,
      }),
    )
    expect(hook.result.current.id).toBeDefined()
  })
}

describe('useForm({ mode : "controlled" }).identifier', () => {
  test('controlled')
})

describe('useForm({ mode: "uncontrolled" }).identifier', () => {
  test('uncontrolled')
})
