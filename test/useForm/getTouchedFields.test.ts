/*
 * This file is licensed under the MIT License (MIT)
 * Copyright (c) 2026 Karl STEIN
 */

import { renderHook } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { FormMode } from '../../src'
import useForm from '../../src/useForm'

function tests(mode: FormMode) {
  describe('without arguments', () => {
    const initialTouched = {
      a: true,
      b: false,
    }

    it('should return touched fields', () => {
      const hook = renderHook(() =>
        useForm({
          mode,
          initialTouched,
        }),
      )
      expect(hook.result.current.getTouchedFields()).toStrictEqual(initialTouched)
    })
  })
}

describe('useForm({ mode: "controlled" }).getTouchedFields()', () => {
  tests('controlled')
})

describe('useForm({ mode: "uncontrolled" }).getTouchedFields()', () => {
  tests('uncontrolled')
})
