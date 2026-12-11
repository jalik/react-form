/*
 * This file is licensed under the MIT License (MIT)
 * Copyright (c) 2026 Karl STEIN
 */

import { act, renderHook } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { FormMode } from '../../src'
import useForm from '../../src/useForm'

type TestValues = { a: string; b: string; c: string }

function test(mode: FormMode) {
  describe('with partial = false', () => {
    it('should replace all errors', () => {
      const hook = renderHook(() =>
        useForm<TestValues, string>({
          mode,
        }),
      )
      act(() =>
        hook.result.current.setErrors(
          {
            a: 'required',
            b: 'required',
          },
          { partial: false },
        ),
      )

      expect(
        mode === 'controlled' ? hook.result.current.errors : hook.result.current.getErrors(),
      ).toStrictEqual({
        a: 'required',
        b: 'required',
      })
    })
  })

  describe('with partial = true', () => {
    it('should replace given errors only', () => {
      const hook = renderHook(() =>
        useForm<TestValues, string>({
          mode,
          initialErrors: {
            a: 'invalid',
          },
        }),
      )
      act(() =>
        hook.result.current.setErrors(
          {
            b: 'required',
            c: 'required',
          },
          { partial: true },
        ),
      )

      expect(
        mode === 'controlled' ? hook.result.current.errors : hook.result.current.getErrors(),
      ).toStrictEqual({
        a: 'invalid',
        b: 'required',
        c: 'required',
      })
    })

    it('should delete errors with null or undefined value', () => {
      const hook = renderHook(() =>
        useForm<TestValues, string>({
          mode,
          initialErrors: {
            a: 'invalid',
            b: 'invalid',
            c: 'invalid',
          },
        }),
      )
      act(() =>
        hook.result.current.setErrors(
          {
            b: null,
            c: undefined,
          },
          { partial: true },
        ),
      )

      expect(
        mode === 'controlled' ? hook.result.current.errors : hook.result.current.getErrors(),
      ).toStrictEqual({
        a: 'invalid',
      })
    })
  })
}

describe('useForm({ mode : "controlled" }).setErrors()', () => {
  test('controlled')
})

describe('useForm({ mode: "uncontrolled" }).setErrors()', () => {
  test('uncontrolled')
})
