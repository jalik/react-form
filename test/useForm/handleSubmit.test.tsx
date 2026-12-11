/*
 * This file is licensed under the MIT License (MIT)
 * Copyright (c) 2026 Karl STEIN
 */

import { act, render, renderHook, waitFor } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'

import useForm from '../../src/useForm'

function renderForm(options: Parameters<typeof useForm>[0]) {
  const hook = renderHook(() => useForm(options))
  const { container } = render(
    <form {...hook.result.current.getFormProps({})}>
      <input name="submit" />
    </form>,
  )
  const form = container.querySelector('form')

  if (form == null) {
    throw new Error('Form not found')
  }

  return { form, hook }
}

function createSubmitEvent() {
  return new Event('submit', { bubbles: true, cancelable: true })
}

function createDeferredValidation() {
  let resolve!: (errors: Record<string, string>) => void
  const promise = new Promise<Record<string, string>>((resolvePromise) => {
    resolve = resolvePromise
  })
  return { promise, resolve }
}

afterEach(() => {
  vi.restoreAllMocks()
})

describe('useForm().handleSubmit()', () => {
  it('should submit natively once after successful async validation', async () => {
    const validation = createDeferredValidation()
    const nativeSubmit = vi.spyOn(HTMLFormElement.prototype, 'submit').mockImplementation(() => {})
    const { form } = renderForm({
      initialValues: { username: 'test' },
      preventDefaultOnSubmit: false,
      validate: () => validation.promise,
    })

    expect(form.dispatchEvent(createSubmitEvent())).toBe(false)
    expect(nativeSubmit).not.toHaveBeenCalled()

    await act(async () => {
      validation.resolve({})
      await validation.promise
    })

    expect(nativeSubmit).toHaveBeenCalledTimes(1)
    expect(nativeSubmit.mock.contexts[0]).toBe(form)
  })

  it('should not submit natively when async validation fails', async () => {
    const validation = createDeferredValidation()
    const nativeSubmit = vi.spyOn(HTMLFormElement.prototype, 'submit').mockImplementation(() => {})
    const { form } = renderForm({
      initialValues: { username: 'test' },
      preventDefaultOnSubmit: false,
      validate: () => validation.promise,
    })

    expect(form.dispatchEvent(createSubmitEvent())).toBe(false)

    await act(async () => {
      validation.resolve({ username: 'invalid' })
      await validation.promise
    })

    expect(nativeSubmit).not.toHaveBeenCalled()
  })

  it('should not submit natively after validation when preventDefaultOnSubmit is true', async () => {
    const validation = createDeferredValidation()
    const nativeSubmit = vi.spyOn(HTMLFormElement.prototype, 'submit').mockImplementation(() => {})
    const { form } = renderForm({
      initialValues: { username: 'test' },
      preventDefaultOnSubmit: true,
      validate: () => validation.promise,
    })

    expect(form.dispatchEvent(createSubmitEvent())).toBe(false)

    await act(async () => {
      validation.resolve({})
      await validation.promise
    })

    expect(nativeSubmit).not.toHaveBeenCalled()
  })

  it('should allow native submission when validation is not needed', () => {
    const nativeSubmit = vi.spyOn(HTMLFormElement.prototype, 'submit').mockImplementation(() => {})
    const { form } = renderForm({
      initialValues: { username: 'test' },
      preventDefaultOnSubmit: false,
    })

    expect(form.dispatchEvent(createSubmitEvent())).toBe(true)
    expect(nativeSubmit).not.toHaveBeenCalled()
  })

  it('should prevent native submission when preventDefaultOnSubmit is true', () => {
    const nativeSubmit = vi.spyOn(HTMLFormElement.prototype, 'submit').mockImplementation(() => {})
    const { form } = renderForm({
      initialValues: { username: 'test' },
      preventDefaultOnSubmit: true,
    })

    expect(form.dispatchEvent(createSubmitEvent())).toBe(false)
    expect(nativeSubmit).not.toHaveBeenCalled()
  })

  it('should prevent native submission when an onSubmit handler is provided', async () => {
    const onSubmit = vi.fn()
    const nativeSubmit = vi.spyOn(HTMLFormElement.prototype, 'submit').mockImplementation(() => {})
    const { form } = renderForm({
      initialValues: { username: 'test' },
      onSubmit,
      preventDefaultOnSubmit: false,
      submitDelay: 0,
    })

    expect(form.dispatchEvent(createSubmitEvent())).toBe(false)

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledTimes(1)
    })
    expect(nativeSubmit).not.toHaveBeenCalled()
  })
})
