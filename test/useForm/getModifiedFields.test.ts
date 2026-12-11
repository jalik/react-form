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
    const initialModified = {
      a: true,
      b: false,
    }

    it('should return modified fields', () => {
      const hook = renderHook(() =>
        useForm({
          mode,
          initialModified,
        }),
      )
      expect(hook.result.current.getModifiedFields()).toStrictEqual(initialModified)
    })
  })
}

describe('useForm({ mode: "controlled" }).getModifiedFields()', () => {
  tests('controlled')
})

describe('useForm({ mode: "uncontrolled" }).getModifiedFields()', () => {
  tests('uncontrolled')
})
