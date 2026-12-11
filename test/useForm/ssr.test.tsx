/*
 * This file is licensed under the MIT License (MIT)
 * Copyright (c) 2026 Karl STEIN
 */

import { act } from '@testing-library/react'
import { hydrateRoot } from 'react-dom/client'
import { renderToString } from 'react-dom/server'
import { describe, expect, it, vi } from 'vitest'

import { Field, Form, useForm } from '../../src'

type FormsProps = {
  revision: number
}

function TestForm(props: { name: string } & FormsProps) {
  const { name, revision } = props
  const form = useForm({
    initialValues: {
      checked: false,
      choice: 'first',
      name: '',
    },
  })

  return (
    <Form context={form} data-form={name}>
      <Field data-field="text" name="name" />
      <Field data-field="radio" name="choice" type="radio" value="first" />
      <Field data-field="checkbox" name="checked" type="checkbox" />
      <Field data-field="custom" id={`${name}-custom-id`} name="custom" />
      <output>{revision}</output>
    </Form>
  )
}

function Forms(props: FormsProps) {
  return (
    <>
      <TestForm name="first" revision={props.revision} />
      <TestForm name="second" revision={props.revision} />
    </>
  )
}

function getIds(container: ParentNode): string[] {
  return Array.from(container.querySelectorAll('form, input')).map((element) => element.id)
}

describe('useForm server rendering', () => {
  it('keeps form and field IDs stable during hydration and rerenders', async () => {
    const markup = renderToString(<Forms revision={0} />)
    const serverContainer = document.createElement('div')
    serverContainer.innerHTML = markup
    const serverIds = getIds(serverContainer)
    const container = document.createElement('div')
    container.innerHTML = markup
    document.body.appendChild(container)

    const hydrationErrors: unknown[] = []
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {})
    const root = await act(async () =>
      hydrateRoot(container, <Forms revision={0} />, {
        onRecoverableError: (error) => hydrationErrors.push(error),
      }),
    )

    try {
      expect(hydrationErrors).toEqual([])
      expect(consoleError).not.toHaveBeenCalled()
      expect(getIds(container)).toEqual(serverIds)
      expect(new Set(serverIds).size).toBe(serverIds.length)
      expect(serverContainer.querySelector('[data-field="custom"]')?.id).toBe('first-custom-id')

      await act(async () => root.render(<Forms revision={1} />))

      expect(container.querySelector('output')?.textContent).toBe('1')
      expect(getIds(container)).toEqual(serverIds)
    } finally {
      await act(async () => root.unmount())
      consoleError.mockRestore()
      container.remove()
    }
  })
})
