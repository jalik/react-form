/*
 * This file is licensed under the MIT License (MIT)
 * Copyright (c) 2026 Karl STEIN
 */

import { act, renderHook } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { FormMode } from '../../src'
import useForm from '../../src/useForm'

function tests(mode: FormMode) {
  describe('with partial = false', () => {
    it('should set all values', () => {
      const hook = renderHook(() =>
        useForm({
          mode,
          initialValues: {
            a: 0,
            c: 0,
          },
        }),
      )
      const values = {
        a: 1,
        b: 2,
      }
      expect(hook.result.current.getValue('a')).toBe(0)
      expect(hook.result.current.getValue('b')).toBe(undefined)
      expect(hook.result.current.getValue('c')).toBe(0)
      act(() => hook.result.current.setValues(values, { partial: false }))
      expect(hook.result.current.getValue('a')).toBe(1)
      expect(hook.result.current.getValue('b')).toBe(2)
      expect(hook.result.current.getValue('c')).toBe(undefined)
    })
  })

  describe('with partial = true', () => {
    it('should set values of given paths only', () => {
      const hook = renderHook(() =>
        useForm({
          mode,
          initialValues: {
            a: 0,
            b: 0,
            c: 0,
          },
        }),
      )
      const values = {
        a: 1,
        b: 2,
      }
      expect(hook.result.current.getValue('a')).toBe(0)
      expect(hook.result.current.getValue('b')).toBe(0)
      expect(hook.result.current.getValue('c')).toBe(0)
      act(() => hook.result.current.setValues(values, { partial: true }))
      expect(hook.result.current.getValue('a')).toBe(1)
      expect(hook.result.current.getValue('b')).toBe(2)
      expect(hook.result.current.getValue('c')).toBe(0)
    })
  })

  describe('with nullify', () => {
    const values = {
      a: '',
      b: '',
    }
    describe('with nullify = true', () => {
      it('should replace empty string by null', () => {
        const hook = renderHook(() =>
          useForm({
            mode,
            nullify: true,
          }),
        )
        act(() => hook.result.current.setValues(values))
        expect(hook.result.current.getValue('a')).toBe(null)
        expect(hook.result.current.getValue('b')).toBe(null)
      })
    })

    describe('with nullify = false', () => {
      it('should not replace empty string by null', () => {
        const hook = renderHook(() =>
          useForm({
            mode,
            nullify: false,
          }),
        )
        act(() => hook.result.current.setValues(values))
        expect(hook.result.current.getValue('a')).toBe('')
        expect(hook.result.current.getValue('b')).toBe('')
      })
    })
  })

  it('should not set field as modified when value changes', () => {
    const hook = renderHook(() =>
      useForm({
        mode,
        initialValues: { a: 1 },
      }),
    )
    expect(hook.result.current.isModified('a')).toBe(false)
    expect(hook.result.current.isModified()).toBe(false)
    act(() => hook.result.current.setValues({ a: 2 }))
    expect(hook.result.current.isModified('a')).toBe(true)
    expect(hook.result.current.isModified()).toBe(true)
  })

  it('should treat null and undefined as different values', () => {
    const hook = renderHook(() =>
      useForm({
        mode,
        initialValues: { a: undefined },
      }),
    )
    expect(hook.result.current.isModified('a')).toBe(false)
    act(() => hook.result.current.setValue('a', null))
    expect(hook.result.current.isModified('a')).toBe(true)
    expect(hook.result.current.isModified()).toBe(true)
    act(() => hook.result.current.setValue('a', undefined))
    expect(hook.result.current.isModified('a')).toBe(false)
    expect(hook.result.current.isModified()).toBe(false)
  })

  it('should treat undefined and null as different values', () => {
    const hook = renderHook(() =>
      useForm({
        mode,
        initialValues: { a: null },
      }),
    )
    act(() => hook.result.current.setValues({ a: undefined }))
    expect(hook.result.current.isModified('a')).toBe(true)
    act(() => hook.result.current.setValues({ a: null }))
    expect(hook.result.current.isModified('a')).toBe(false)
  })

  it('should keep a field modified after repeated full replacements', () => {
    const hook = renderHook(() =>
      useForm({
        mode,
        initialValues: { a: undefined },
      }),
    )
    act(() => hook.result.current.setValues({ a: null }))
    expect(hook.result.current.isModified('a')).toBe(true)
    act(() => hook.result.current.setValues({ a: null }))
    expect(hook.result.current.isModified('a')).toBe(true)
  })

  it('should detect nullified values as modified', () => {
    const hook = renderHook(() =>
      useForm({
        mode,
        initialValues: { a: undefined },
        nullify: true,
      }),
    )
    act(() => hook.result.current.setValues({ a: '' }))
    expect(hook.result.current.getValue('a')).toBe(null)
    expect(hook.result.current.isModified('a')).toBe(true)
  })

  it('should not mark an unchanged null value as modified', () => {
    const hook = renderHook(() =>
      useForm({
        mode,
        initialValues: { a: null },
      }),
    )
    act(() => hook.result.current.setValues({ a: null }))
    expect(hook.result.current.isModified('a')).toBe(false)
    expect(hook.result.current.isModified()).toBe(false)
  })

  it('should not set field as touched when value changes', () => {
    const hook = renderHook(() =>
      useForm({
        mode,
        initialValues: { a: 1 },
      }),
    )
    expect(hook.result.current.isTouched('a')).toBe(false)
    expect(hook.result.current.isTouched()).toBe(false)
    act(() => hook.result.current.setValues({ a: 2 }))
    expect(hook.result.current.isTouched('a')).toBe(false)
    expect(hook.result.current.isTouched()).toBe(false)
  })
}

describe('useForm({ mode: "controlled" }).setValues()', () => {
  tests('controlled')
})

describe('useForm({ mode: "uncontrolled" }).setValues()', () => {
  tests('uncontrolled')
})
