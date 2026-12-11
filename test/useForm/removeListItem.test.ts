/*
 * This file is licensed under the MIT License (MIT)
 * Copyright (c) 2026 Karl STEIN
 */

import { act, renderHook } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { FormMode } from '../../src'
import useForm from '../../src/useForm'

function tests(mode: FormMode) {
  it('should remove items from a list', () => {
    const hook = renderHook(() =>
      useForm({
        mode,
        initialValues: { a: [1, 2, 3, 4] },
      }),
    )
    expect(hook.result.current.getValue('a')).toStrictEqual([1, 2, 3, 4])
    act(() => hook.result.current.removeListItem('a', 0, 2))
    expect(hook.result.current.getValue('a')).toStrictEqual([2, 4])
  })

  it('should update errors state', () => {
    const hook = renderHook(() =>
      useForm({
        mode,
        initialValues: { a: [1, 2, 3, 4] },
        initialErrors: {
          'a[0]': 'invalid',
          'a[1]': 'invalid',
        },
      }),
    )
    expect(hook.result.current.getError('a[0]')).toBe('invalid')
    expect(hook.result.current.getError('a[1]')).toBe('invalid')
    expect(hook.result.current.getError('a[2]')).toBe(undefined)
    expect(hook.result.current.getError('a[3]')).toBe(undefined)
    act(() => hook.result.current.removeListItem('a', 0, 2))
    expect(hook.result.current.getError('a[0]')).toBe('invalid')
    expect(hook.result.current.getError('a[1]')).toBe(undefined)
    expect(hook.result.current.getError('a[2]')).toBe(undefined)
    expect(hook.result.current.getError('a[3]')).toBe(undefined)
  })

  it('should update modified state', () => {
    const hook = renderHook(() =>
      useForm({
        mode,
        initialValues: { a: [1, 2, 3, 4] },
        initialModified: {
          'a[0]': true,
          'a[1]': true,
        },
      }),
    )
    expect(hook.result.current.isModified('a[0]')).toBe(true)
    expect(hook.result.current.isModified('a[1]')).toBe(true)
    expect(hook.result.current.isModified('a[2]')).toBe(false)
    expect(hook.result.current.isModified('a[3]')).toBe(false)
    act(() => hook.result.current.removeListItem('a', 0, 2))
    expect(hook.result.current.isModified('a[0]')).toBe(true)
    expect(hook.result.current.isModified('a[1]')).toBe(false)
    expect(hook.result.current.isModified('a[2]')).toBe(false)
    expect(hook.result.current.isModified('a[3]')).toBe(false)
  })

  it('should update touched state', () => {
    const hook = renderHook(() =>
      useForm({
        mode,
        initialValues: { a: [1, 2, 3, 4] },
        initialTouched: {
          'a[0]': true,
          'a[1]': true,
        },
      }),
    )
    expect(hook.result.current.isTouched('a[0]')).toBe(true)
    expect(hook.result.current.isTouched('a[1]')).toBe(true)
    expect(hook.result.current.isTouched('a[2]')).toBe(false)
    expect(hook.result.current.isTouched('a[3]')).toBe(false)
    act(() => hook.result.current.removeListItem('a', 0, 2))
    expect(hook.result.current.isTouched('a[0]')).toBe(true)
    expect(hook.result.current.isTouched('a[1]')).toBe(false)
    expect(hook.result.current.isTouched('a[2]')).toBe(false)
    expect(hook.result.current.isTouched('a[3]')).toBe(false)
  })

  it('should clear removed touched state from the public state', () => {
    const hook = renderHook(() =>
      useForm({
        mode,
        initialValues: { a: [{ b: 1 }, { b: 2 }] },
        initialTouched: { 'a[0].b': true },
      }),
    )

    act(() => hook.result.current.removeListItem('a', 0))

    expect(hook.result.current.isTouched('a[0].b')).toBe(false)
    expect(hook.result.current.touchedFields['a[0].b']).toBe(undefined)
  })

  it('should clear removed modified state from the public state', () => {
    const hook = renderHook(() =>
      useForm({
        mode,
        initialValues: { a: [{ b: 1 }, { b: 2 }] },
        initialModified: { 'a[0].b': true },
      }),
    )

    act(() => hook.result.current.removeListItem('a', 0))

    expect(hook.result.current.isModified('a[0].b')).toBe(false)
    expect(hook.result.current.modifiedFields['a[0].b']).toBe(undefined)
  })

  it('should reindex states in nested lists', () => {
    const hook = renderHook(() =>
      useForm({
        mode,
        initialValues: { a: [{ b: [[{ c: 1 }], [{ c: 2 }]] }], other: { c: 3 } },
        initialErrors: {
          'a[0].b[0][0].c': 'invalid',
          'a[0].b[1][0].c': 'invalid',
          'other.c': 'invalid',
        },
        initialModified: {
          'a[0].b[0][0].c': true,
          'a[0].b[1][0].c': true,
          'other.c': true,
        },
        initialTouched: {
          'a[0].b[0][0].c': true,
          'a[0].b[1][0].c': true,
          'other.c': true,
        },
      }),
    )

    act(() => hook.result.current.removeListItem('a[0].b', 0))

    expect(hook.result.current.getError('a[0].b[0][0].c')).toBe('invalid')
    expect(hook.result.current.getError('a[0].b[1][0].c')).toBe(undefined)
    expect(hook.result.current.isModified('a[0].b[0][0].c')).toBe(true)
    expect(hook.result.current.isModified('a[0].b[1][0].c')).toBe(false)
    expect(hook.result.current.isTouched('a[0].b[0][0].c')).toBe(true)
    expect(hook.result.current.isTouched('a[0].b[1][0].c')).toBe(false)
    expect(hook.result.current.getError('other.c')).toBe('invalid')
    expect(hook.result.current.isModified('other.c')).toBe(true)
    expect(hook.result.current.isTouched('other.c')).toBe(true)
  })

  it('should remove multiple items using numeric index order', () => {
    const hook = renderHook(() =>
      useForm({
        mode,
        initialValues: { a: Array.from({ length: 12 }, (_, i) => i) },
      }),
    )

    act(() => hook.result.current.removeListItem('a', 2, 10))

    expect(hook.result.current.getValue('a')).toStrictEqual([0, 1, 3, 4, 5, 6, 7, 8, 9, 11])
  })
}

describe('useForm({ mode: "controlled" }).removeListItem()', () => {
  tests('controlled')
})

describe('useForm({ mode: "uncontrolled" }).removeListItem()', () => {
  tests('uncontrolled')
})
