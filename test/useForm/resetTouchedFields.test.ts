/*
 * This file is licensed under the MIT License (MIT)
 * Copyright (c) 2026 Karl STEIN
 */

import { act, renderHook } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { FormMode } from '../../src'
import useForm from '../../src/useForm'

function tests(mode: FormMode) {
  const initialTouched = {
    a: true,
    b: true,
    c: false,
  }

  describe('without arguments', () => {
    it('should reset touched fields to their initial state', () => {
      const hook = renderHook(() =>
        useForm({
          mode,
          initialTouched,
        }),
      )
      expect(hook.result.current.getTouchedFields()).toStrictEqual(initialTouched)
      act(() => hook.result.current.setTouchedFields({ a: !initialTouched.a }))
      expect(hook.result.current.isTouched('a')).toBe(!initialTouched.a)
      act(() => hook.result.current.resetTouchedFields())
      expect(hook.result.current.getTouchedFields()).toStrictEqual(initialTouched)
    })
  })

  describe('with paths', () => {
    it('should reset touched state of given fields', () => {
      const hook = renderHook(() =>
        useForm({
          mode,
          initialTouched,
        }),
      )
      expect(hook.result.current.getTouchedFields()).toStrictEqual(initialTouched)
      act(() =>
        hook.result.current.setTouchedFields({
          a: !initialTouched.a,
          b: !initialTouched.b,
          c: !initialTouched.c,
        }),
      )
      expect(hook.result.current.isTouched('a')).toBe(!initialTouched.a)
      expect(hook.result.current.isTouched('b')).toBe(!initialTouched.b)
      expect(hook.result.current.isTouched('c')).toBe(!initialTouched.c)
      act(() => hook.result.current.resetTouchedFields(['a', 'c']))
      expect(hook.result.current.isTouched('a')).toBe(initialTouched.a)
      expect(hook.result.current.isTouched('b')).toBe(!initialTouched.b)
      expect(hook.result.current.isTouched('c')).toBe(initialTouched.c)
    })
  })
}

describe('useForm({ mode: "controlled" }).resetTouchedFields()', () => {
  tests('controlled')
})

describe('useForm({ mode: "uncontrolled" }).resetTouchedFields()', () => {
  tests('uncontrolled')
})
