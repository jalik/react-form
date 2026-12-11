/*
 * This file is licensed under the MIT License (MIT)
 * Copyright (c) 2026 Karl STEIN
 */

import { render, renderHook, screen } from '@testing-library/react'
import { expect, it } from 'vitest'

import { Field, Form, useForm } from '../../src'
import '@testing-library/jest-dom/vitest'

it('should render component with passed props', () => {
  const hook = renderHook(() =>
    useForm({
      initialValues: { password: null },
    }),
  )

  render(
    <Form context={hook.result.current}>
      <Field data-testid="pass" name="pass" type="password" disabled required />
    </Form>,
  )
  const el = screen.getByTestId('pass')
  expect(el).toBeInTheDocument()
  expect(el).toHaveAttribute('disabled')
  expect(el).toHaveAttribute('required')
  expect(el).toHaveAttribute('name', 'pass')
  expect(el).toHaveAttribute('type', 'password')
})
