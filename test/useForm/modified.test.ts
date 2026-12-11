/*
 * This file is licensed under the MIT License (MIT)
 * Copyright (c) 2026 Karl STEIN
 */

import { renderHook } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { FormMode } from '../../src'
import useForm from '../../src/useForm'

function test(mode: FormMode) {
  it('should return true if the form was modified', () => {
    const hook = renderHook(() =>
      useForm({
        mode,
        initialModified: { a: true },
      }),
    )
    expect(hook.result.current.modified).toBe(true)
  })

  it('should return false if the form was not modified', () => {
    const hook = renderHook(() =>
      useForm({
        mode,
        initialModified: { a: false },
      }),
    )
    expect(hook.result.current.modified).toBe(false)
  })
}

describe('useForm({ mode : "controlled" }).modified', () => {
  test('controlled')
})

describe('useForm({ mode: "uncontrolled" }).modified', () => {
  test('uncontrolled')
})
