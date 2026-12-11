/*
 * This file is licensed under the MIT License (MIT)
 * Copyright (c) 2026 Karl STEIN
 */

import { renderHook } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import useForm from '../../../src/useForm'
import { FormMode } from '../../../src/useFormState'

function tests(mode: FormMode) {
  describe('with values', () => {
    const initialModified = {
      a: true,
      b: false,
    }

    it('should set initial modified fields', () => {
      const hook = renderHook(() =>
        useForm({
          mode,
          initialModified,
        }),
      )
      expect(hook.result.current.getModifiedFields()).toStrictEqual(initialModified)
    })

    it('should set mark form as modified', () => {
      const hook = renderHook(() =>
        useForm({
          mode,
          initialModified,
        }),
      )
      expect(hook.result.current.isModified()).toBe(true)
    })
  })
}

describe('useForm({ mode: "controlled", initialModified })', () => {
  tests('controlled')
})

describe('useForm({ mode: "uncontrolled", initialModified })', () => {
  tests('uncontrolled')
})
