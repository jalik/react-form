/*
 * This file is licensed under the MIT License (MIT)
 * Copyright (c) 2026 Karl STEIN
 */

import { act, renderHook } from '@testing-library/react'
import { ComponentProps } from 'react'
import { describe, expect, it, vi } from 'vitest'

import { FormMode } from '../../src'
import useForm from '../../src/useForm'

function tests(mode: FormMode) {
  const checkedAttribute = mode === 'controlled' ? 'checked' : 'defaultChecked'
  const valueAttribute = mode === 'controlled' ? 'value' : 'defaultValue'
  const invertedValueAttribute = mode === 'controlled' ? 'defaultValue' : 'value'

  describe('with input type="number"', () => {
    const initialValues = { a: 1 }
    const hook = renderHook(() =>
      useForm({
        mode,
        initialValues,
      }),
    )

    describe('with custom props', () => {
      const customProps: ComponentProps<'input'> = { type: 'number' }
      const props = hook.result.current.getFieldProps('a', customProps)

      it('should set onBlur attribute', () => {
        expect(typeof props.onBlur === 'function').toBe(true)
      })

      it('should set onChange attribute', () => {
        expect(typeof props.onChange === 'function').toBe(true)
      })

      it('should pass given custom props', () => {
        expect(props.type).toBe(customProps.type)
      })

      it(`should set "${valueAttribute}" attribute as string`, () => {
        expect(props[valueAttribute]).toBe(String(initialValues.a))
      })
    })
  })

  describe('with input type="checkbox"', () => {
    describe('without input value', () => {
      describe('with form value = true', () => {
        const initialValues = { a: true }
        const hook = renderHook(() =>
          useForm({
            mode,
            initialValues,
          }),
        )
        const props = hook.result.current.getFieldProps('a', { type: 'checkbox' })
        it(`should set "${checkedAttribute}"="true"`, () => {
          expect(props[checkedAttribute]).toBe(true)
        })
      })

      describe('with form value = false', () => {
        const initialValues = { a: false }
        const hook = renderHook(() =>
          useForm({
            mode,
            initialValues,
          }),
        )
        const props = hook.result.current.getFieldProps('a', { type: 'checkbox' })
        it(`should set "${checkedAttribute}"="false"`, () => {
          expect(props[checkedAttribute]).toBe(false)
        })
      })

      describe('with form value = null or undefined', () => {
        const initialValues = {
          a: null,
          b: undefined,
        }
        const hook = renderHook(() =>
          useForm({
            mode,
            initialValues,
          }),
        )
        const aProps = hook.result.current.getFieldProps('a', { type: 'checkbox' })
        const bProps = hook.result.current.getFieldProps('b', { type: 'checkbox' })

        it(`should set "${checkedAttribute}"="false"`, () => {
          expect(aProps[checkedAttribute]).toBe(false)
          expect(bProps[checkedAttribute]).toBe(false)
        })
      })
    })

    describe('with input value', () => {
      describe('with form value matching input value', () => {
        const initialValues = { a: '1' }
        const hook = renderHook(() =>
          useForm({
            mode,
            initialValues,
          }),
        )
        const props = hook.result.current.getFieldProps('a', {
          type: 'checkbox',
          [valueAttribute]: '1',
        })

        it(`should set "${checkedAttribute}" = true`, () => {
          expect(props[checkedAttribute]).toBe(true)
        })
      })

      describe('with form value not matching input value', () => {
        const initialValues = { a: '2' }
        const hook = renderHook(() =>
          useForm({
            mode,
            initialValues,
          }),
        )
        const props = hook.result.current.getFieldProps('a', {
          type: 'checkbox',
          [valueAttribute]: '1',
        })
        it(`should set "${checkedAttribute}" = false`, () => {
          expect(props[checkedAttribute]).toBe(false)
        })
      })

      describe(`with input ${valueAttribute}=""`, () => {
        const hook = renderHook(() =>
          useForm({
            mode,
            initialValues: { a: null },
          }),
        )
        const props = hook.result.current.getFieldProps('a', {
          type: 'checkbox',
          [valueAttribute]: '',
        })
        it(`should set "${checkedAttribute}" = true`, () => {
          expect(props[checkedAttribute]).toBe(true)
        })
      })
    })
  })

  describe('with input type="radio"', () => {
    it(`should not set ${valueAttribute} with form value`, () => {
      const initialValues = { a: 1 }
      const hook = renderHook(() =>
        useForm({
          mode,
          initialValues,
        }),
      )
      const props = hook.result.current.getFieldProps('a', {
        type: 'radio',
        [valueAttribute]: '2',
      })
      expect(props[valueAttribute]).toBe('2')
    })

    describe('without input value', () => {
      describe('with form value = undefined', () => {
        const initialValues = { a: null }
        const hook = renderHook(() =>
          useForm({
            mode,
            initialValues,
          }),
        )
        const props = hook.result.current.getFieldProps('a', { type: 'radio' })
        it(`should set "${checkedAttribute}" = false`, () => {
          expect(props[checkedAttribute]).toBe(false)
        })
      })
    })

    describe('with input value', () => {
      describe('with form value matching input value', () => {
        const initialValues = { a: '1' }
        const hook = renderHook(() =>
          useForm({
            mode,
            initialValues,
          }),
        )
        const props = hook.result.current.getFieldProps('a', {
          type: 'radio',
          [valueAttribute]: '1',
        })
        it(`should set "${checkedAttribute}" = true`, () => {
          expect(props[checkedAttribute]).toBe(true)
        })
      })

      describe('with form value not matching input value', () => {
        const initialValues = { a: '2' }
        const hook = renderHook(() =>
          useForm({
            mode,
            initialValues,
          }),
        )
        const props = hook.result.current.getFieldProps('a', {
          type: 'radio',
          [valueAttribute]: '1',
        })
        it(`should set "${checkedAttribute}" = false`, () => {
          expect(props[checkedAttribute]).toBe(false)
        })
      })

      describe(`with input ${valueAttribute}=""`, () => {
        const hook = renderHook(() =>
          useForm({
            mode,
            initialValues: { a: null },
          }),
        )
        const props = hook.result.current.getFieldProps('a', {
          type: 'radio',
          [valueAttribute]: '',
        })
        it(`should set "${checkedAttribute}" = true`, () => {
          expect(props[checkedAttribute]).toBe(true)
        })
      })
    })
  })

  describe('with form disabled = true', () => {
    it('should be disabled', () => {
      const hook = renderHook(() =>
        useForm({
          mode,
          disabled: true,
        }),
      )
      const props = hook.result.current.getFieldProps('test')
      expect(props.disabled).toBe(true)
    })
  })

  describe('with form disabled = false', () => {
    it('should not be disabled', () => {
      const hook = renderHook(() =>
        useForm({
          mode,
          initialValues: {},
          disabled: false,
        }),
      )
      const props = hook.result.current.getFieldProps('test')
      expect(props.disabled).toBeFalsy()
    })
  })

  describe(`with "${valueAttribute}" defined`, () => {
    describe('with type != "checkbox" and "radio"', () => {
      it(`should use form value and ignore "${valueAttribute}"`, () => {
        const hook = renderHook(() =>
          useForm({
            initialValues: { a: '1' },
            mode,
          }),
        )
        const customProps = { [valueAttribute]: '2' }
        const props = hook.result.current.getFieldProps('a', customProps)
        expect(props[valueAttribute]).toBe(hook.result.current.getValue('a'))
      })
    })
  })

  describe('with both "value" and "defaultValue" defined', () => {
    const hook = renderHook(() =>
      useForm({
        initialValues: { a: '1' },
        mode,
      }),
    )
    const customProps = {
      defaultValue: '2',
      value: '1',
    }

    it(`should not set "${invertedValueAttribute}"`, () => {
      const props = hook.result.current.getFieldProps('a', customProps)
      expect(props[invertedValueAttribute]).toBeUndefined()
    })

    describe('with type="checkbox"', () => {
      it(`should set "${valueAttribute}" using "${valueAttribute}"`, () => {
        const props = hook.result.current.getFieldProps('a', {
          ...customProps,
          type: 'checkbox',
        })
        expect(props[valueAttribute]).toBe(customProps[valueAttribute])
      })
    })

    describe('with type="radio"', () => {
      it(`should set "${valueAttribute}" using "${valueAttribute}"`, () => {
        const props = hook.result.current.getFieldProps('a', {
          ...customProps,
          type: 'radio',
        })
        expect(props[valueAttribute]).toBe(customProps[valueAttribute])
      })
    })
  })

  describe(`with "${valueAttribute}" not defined and "${invertedValueAttribute}" defined`, () => {
    describe(`with "${invertedValueAttribute}" != null`, () => {
      const hook = renderHook(() =>
        useForm({
          initialValues: { a: '1' },
          mode,
        }),
      )

      describe('with type="checkbox"', () => {
        it(`should set "${valueAttribute}" using "${invertedValueAttribute}"`, () => {
          const customProps = {
            [invertedValueAttribute]: '2',
            type: 'checkbox',
          }
          const props = hook.result.current.getFieldProps('a', customProps)
          expect(props[valueAttribute]).toBe(customProps[invertedValueAttribute])
        })
      })

      describe('with type="radio"', () => {
        it(`should set "${valueAttribute}" using "${invertedValueAttribute}"`, () => {
          const customProps = {
            [invertedValueAttribute]: '2',
            type: 'radio',
          }
          const props = hook.result.current.getFieldProps('a', customProps)
          expect(props[valueAttribute]).toBe(customProps[invertedValueAttribute])
        })
      })
    })

    describe(`with "${invertedValueAttribute}" == null`, () => {
      const hook = renderHook(() =>
        useForm({
          initialValues: { a: null },
          mode,
        }),
      )

      describe(`with "${invertedValueAttribute}" matching form value`, () => {
        describe('with type="checkbox"', () => {
          it(`should set "${invertedValueAttribute}"="true"`, () => {
            const customProps = {
              [invertedValueAttribute]: null,
              type: 'checkbox',
            }
            const props = hook.result.current.getFieldProps('a', customProps)
            expect(props[checkedAttribute]).toBe(true)
          })
        })

        describe('with type="radio"', () => {
          it(`should use "${invertedValueAttribute}"="true"`, () => {
            const customProps = {
              [invertedValueAttribute]: null,
              type: 'radio',
            }
            const props = hook.result.current.getFieldProps('a', customProps)
            expect(props[checkedAttribute]).toBe(true)
          })
        })
      })
    })
  })

  describe('with generated "id" attribute', () => {
    it('should contain value if type = "checkbox"', () => {
      const hook = renderHook(() => useForm({}))
      const props = hook.result.current.getFieldProps('a', {
        type: 'checkbox',
        value: 'TRUE',
      })
      expect(props.id).toBeDefined()
      expect(props.id.includes('TRUE')).toBe(true)
    })
    it('should contain value if type = "radio"', () => {
      const hook = renderHook(() => useForm({}))
      const props = hook.result.current.getFieldProps('a', {
        type: 'radio',
        value: 'TRUE',
      })
      expect(props.id).toBeDefined()
      expect(props.id.includes('TRUE')).toBe(true)
    })
  })

  describe('with options.format', () => {
    const initialValues = {
      und: undefined,
      nul: null,
      num: 1,
      boo: true,
      arr: [1, 2, 3],
    }
    const hook = renderHook(() =>
      useForm({
        mode,
        initialValues,
      }),
    )

    describe('with format = false', () => {
      const undProps = hook.result.current.getFieldProps('und', null, { format: false })
      const nulProps = hook.result.current.getFieldProps('nul', null, { format: false })
      const numProps = hook.result.current.getFieldProps('num', null, { format: false })
      const booProps = hook.result.current.getFieldProps('boo', null, { format: false })
      const arrProps = hook.result.current.getFieldProps('arr', null, { format: false })

      it(`should not modify "${valueAttribute}"`, () => {
        expect(undProps[valueAttribute]).toBe('')
        expect(nulProps[valueAttribute]).toBe('')
        expect(numProps[valueAttribute]).toBe(initialValues.num)
        expect(booProps[valueAttribute]).toBe(initialValues.boo)
        expect(arrProps[valueAttribute]).toBe(initialValues.arr)
      })
    })

    describe('with format = null', () => {
      const undProps = hook.result.current.getFieldProps('und', null, { format: null })
      const nulProps = hook.result.current.getFieldProps('nul', null, { format: null })
      const numProps = hook.result.current.getFieldProps('num', null, { format: null })
      const booProps = hook.result.current.getFieldProps('boo', null, { format: null })
      const arrProps = hook.result.current.getFieldProps('arr', null, { format: null })

      it(`should not modify "${valueAttribute}"`, () => {
        expect(undProps[valueAttribute]).toBe('')
        expect(nulProps[valueAttribute]).toBe('')
        expect(numProps[valueAttribute]).toBe(initialValues.num)
        expect(booProps[valueAttribute]).toBe(initialValues.boo)
        expect(arrProps[valueAttribute]).toBe(initialValues.arr)
      })
    })

    describe('with format = function', () => {
      const format = (value: unknown) => '_' + String(value) + '_'

      const undProps = hook.result.current.getFieldProps('und', null, { format })
      const nulProps = hook.result.current.getFieldProps('nul', null, { format })
      const numProps = hook.result.current.getFieldProps('num', null, { format })
      const booProps = hook.result.current.getFieldProps('boo', null, { format })
      const arrProps = hook.result.current.getFieldProps('arr', null, { format })

      it('should not use format function when value is null or undefined', () => {
        expect(undProps[valueAttribute]).toBe('')
        expect(nulProps[valueAttribute]).toBe('')
      })

      it(`should use format function to return "${valueAttribute}"`, () => {
        expect(numProps[valueAttribute]).toBe(format(initialValues.num))
        expect(booProps[valueAttribute]).toBe(format(initialValues.boo))
        expect(arrProps[valueAttribute]).toStrictEqual(initialValues.arr.map(format))
      })

      describe('and formatItems = true', () => {
        it('should call the format function on array items', () => {
          const props = hook.result.current.getFieldProps('arr', null, {
            format,
            formatItems: true,
          })
          expect(props[valueAttribute]).toStrictEqual(initialValues.arr.map(format))
        })
      })

      describe('and formatItems = false', () => {
        it(`should use format function to format the array "${valueAttribute}"`, () => {
          const props = hook.result.current.getFieldProps('arr', null, {
            format,
            formatItems: false,
          })
          expect(props[valueAttribute]).toBe(format(initialValues.arr))
        })
      })
    })
  })

  describe('with options.parse', () => {
    const initialValues = {
      arr: [1, 2, 3],
      num: 1,
      num2: true,
    }
    const hook = renderHook(() =>
      useForm({
        mode,
        initialValues,
      }),
    )

    describe('with parse = function', () => {
      const parse = Number

      it('should use parse function on string values when onChange() is called', () => {
        const numProps = hook.result.current.getFieldProps('num2', null, { parse })
        const numVal = '1337'
        act(() => numProps.onChange(numVal))
        expect(hook.result.current.getValue('num2')).toBe(parse(numVal))

        const arrProps = hook.result.current.getFieldProps('arr', null, { parse })
        const arrVal = ['4', '5']
        act(() => arrProps.onChange(arrVal))
        expect(hook.result.current.getValue('arr')).toStrictEqual(arrVal.map(parse))
      })

      it('should not use parse function on non string values when onChange() is called', () => {
        const parseFn = vi.fn(parse)
        const numProps = hook.result.current.getFieldProps('num2', null, { parse: parseFn })
        const numVal = 999
        act(() => numProps.onChange(numVal))
        expect(parseFn).not.toHaveBeenCalled()
        expect(hook.result.current.getValue('num2')).toBe(numVal)

        const arrProps = hook.result.current.getFieldProps('arr', null, { parse: parseFn })
        const arrVal = [8, 9]
        act(() => arrProps.onChange(arrVal))
        expect(parseFn).not.toHaveBeenCalled()
        expect(hook.result.current.getValue('arr')).toStrictEqual(arrVal)
      })

      describe('with input type="checkbox"', () => {
        it(`should set ${checkedAttribute}="true" when parsed input value = form value`, () => {
          const props = hook.result.current.getFieldProps(
            'num',
            {
              type: 'checkbox',
              [valueAttribute]: String(initialValues.num),
            },
            { parse },
          )
          expect(props[checkedAttribute]).toBe(true)
        })

        it(`should set ${checkedAttribute}="false" when parsed input value != form value`, () => {
          const props = hook.result.current.getFieldProps(
            'num',
            {
              type: 'checkbox',
              [valueAttribute]: String(Math.random()),
            },
            { parse },
          )
          expect(props[checkedAttribute]).toBe(false)
        })
      })

      describe('with input type="radio"', () => {
        it(`should set ${checkedAttribute}="true" when parsed input value = form value`, () => {
          const props = hook.result.current.getFieldProps(
            'num',
            {
              type: 'radio',
              [valueAttribute]: String(initialValues.num),
            },
            { parse },
          )
          expect(props[checkedAttribute]).toBe(true)
        })

        it(`should set ${checkedAttribute}="false" when parsed input value != form value`, () => {
          const props = hook.result.current.getFieldProps(
            'num',
            {
              type: 'radio',
              [valueAttribute]: String(Math.random()),
            },
            { parse },
          )
          expect(props[checkedAttribute]).toBe(false)
        })
      })
    })
  })

  describe('with options.replaceNull', () => {
    const initialValues = {
      und: undefined,
      nul: null,
      num: 1,
      boo: true,
      arr: [1, 2, 3],
    }
    const hook = renderHook(() =>
      useForm({
        mode,
        initialValues,
      }),
    )

    describe('with replaceNull = false', () => {
      const undProps = hook.result.current.getFieldProps('und', null, { replaceNull: false })
      const nulProps = hook.result.current.getFieldProps('nul', null, { replaceNull: false })

      it('should not replace null with empty string', () => {
        expect(undProps[valueAttribute]).toBe(undefined)
        expect(nulProps[valueAttribute]).toBe(null)
      })
    })

    describe('with replaceNull = true', () => {
      const undProps = hook.result.current.getFieldProps('und', null, { replaceNull: true })
      const nulProps = hook.result.current.getFieldProps('nul', null, { replaceNull: true })

      it('should replace null with empty string', () => {
        expect(undProps[valueAttribute]).toBe('')
        expect(nulProps[valueAttribute]).toBe('')
      })
    })
  })
}

describe('useForm({ mode: "controlled" }).getFieldProps()', () => {
  tests('controlled')
})

describe('useForm({ mode: "uncontrolled" }).getFieldProps()', () => {
  tests('uncontrolled')
})
