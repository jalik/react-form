/*
 * This file is licensed under the MIT License (MIT)
 * Copyright (c) 2026 Karl STEIN
 */

import { renderHook } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { FormMode } from '../../src'
import useForm from '../../src/useForm'

function test(mode: FormMode) {
  it('should return modified fields if the form was modified', () => {
    const initialModified = { a: true }
    const hook = renderHook(() =>
      useForm({
        mode,
        initialModified,
      }),
    )
    expect(hook.result.current.modifiedFields).toStrictEqual(initialModified)
  })

  it('should return empty object if the form was not modified', () => {
    const hook = renderHook(() =>
      useForm({
        mode,
      }),
    )
    expect(hook.result.current.modifiedFields).toStrictEqual({})
  })
}

describe('useForm({ mode : "controlled" }).modifiedFields', () => {
  test('controlled')
})

describe('useForm({ mode: "uncontrolled" }).modifiedFields', () => {
  test('uncontrolled')
})
