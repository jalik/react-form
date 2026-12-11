/*
 * This file is licensed under the MIT License (MIT)
 * Copyright (c) 2026 Karl STEIN
 */

import { renderHook, waitFor } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { FormMode } from '../../src'
import useForm from '../../src/useForm'

async function load(): Promise<undefined> {
  throw new Error('Unknown error')
}

function tests(mode: FormMode) {
  it('should contain the error thrown during loading', async () => {
    const hook = renderHook(() =>
      useForm({
        mode,
        load,
      }),
    )
    expect(hook.result.current.loadError).toBeUndefined()
    // await act(() => hook.result.current.load())
    await waitFor(() => {
      expect(hook.result.current.loadError).toBeDefined()
    })
  })
}

describe('useForm({ mode: "controlled" }).loadError', () => {
  tests('controlled')
})

describe('useForm({ mode: "uncontrolled" }).loadError', () => {
  tests('uncontrolled')
})
