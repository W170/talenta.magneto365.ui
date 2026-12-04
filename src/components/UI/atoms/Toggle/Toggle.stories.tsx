import React, { useState } from 'react'
import { Meta, StoryObj } from '@storybook/react'
import { Toggle } from './Toggle.component'
import { Typography } from '../../atoms/Typography'

const meta: Meta = {
  title: 'Atoms/Toggle'
}

export default meta

const Container = ({ children, gap = 12 }: { children: React.ReactNode; gap?: number }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap }}>{children}</div>
)

type SwitchStory = StoryObj<typeof Toggle.Switch>

export const Switch: SwitchStory = {
  render: function SwitchStory() {
    const [checked, setChecked] = useState(false)

    return (
      <Container>
        <Toggle.Switch id="switch-uncontrolled" defaultChecked>
          <Typography.Label htmlFor="switch-uncontrolled" size="lg" weight="normal">
            Uncontrolled
          </Typography.Label>
        </Toggle.Switch>
        <Toggle.Switch id="switch-controlled" checked={checked} onChange={(event) => setChecked(event.target.checked)}>
          <Typography.Label htmlFor="switch-controlled" size="lg" weight="normal">
            Controlled ({checked ? 'on' : 'off'})
          </Typography.Label>
        </Toggle.Switch>
      </Container>
    )
  }
}

export const SwitchSizes: SwitchStory = {
  name: 'Switch sizes',
  render: () => (
    <Container>
      <Toggle.Switch id="switch-size-xl" size="xl" defaultChecked>
        <Typography.Label htmlFor="switch-size-xl" size="lg" weight="normal">
          xl 20px
        </Typography.Label>
      </Toggle.Switch>
      <Toggle.Switch id="switch-size-3xl" size="3xl" defaultChecked>
        <Typography.Label htmlFor="switch-size-3xl" size="lg" weight="normal">
          3xl 28px
        </Typography.Label>
      </Toggle.Switch>
    </Container>
  )
}

export const SwitchStates: SwitchStory = {
  name: 'Switch states',
  render: () => (
    <Container gap={24}>
      <Container>
        <strong>Default</strong>
        <Toggle.Switch id="switch-default-off">
          <Typography.Label htmlFor="switch-default-off" size="lg" weight="normal">
            Off
          </Typography.Label>
        </Toggle.Switch>
        <Toggle.Switch id="switch-default-on" defaultChecked>
          <Typography.Label htmlFor="switch-default-on" size="lg" weight="normal">
            On
          </Typography.Label>
        </Toggle.Switch>
      </Container>

      <Container>
        <strong>Disabled</strong>
        <Toggle.Switch id="switch-disabled-off" disabled>
          <Typography.Label htmlFor="switch-disabled-off" size="lg" weight="normal">
            Off
          </Typography.Label>
        </Toggle.Switch>
        <Toggle.Switch id="switch-disabled-on" disabled defaultChecked>
          <Typography.Label htmlFor="switch-disabled-on" size="lg" weight="normal">
            On
          </Typography.Label>
        </Toggle.Switch>
      </Container>

      <Container>
        <strong>Read only</strong>
        <Toggle.Switch id="switch-readonly-off" readOnly>
          <Typography.Label htmlFor="switch-readonly-off" size="lg" weight="normal">
            Off
          </Typography.Label>
        </Toggle.Switch>
        <Toggle.Switch id="switch-readonly-on" readOnly defaultChecked>
          <Typography.Label htmlFor="switch-readonly-on" size="lg" weight="normal">
            On
          </Typography.Label>
        </Toggle.Switch>
      </Container>

      <Container>
        <strong>Error</strong>
        <Toggle.Switch id="switch-error-off" error>
          <Typography.Label htmlFor="switch-error-off" size="lg" weight="normal">
            Off
          </Typography.Label>
        </Toggle.Switch>
        <Toggle.Switch id="switch-error-on" error defaultChecked>
          <Typography.Label htmlFor="switch-error-on" size="lg" weight="normal">
            On
          </Typography.Label>
        </Toggle.Switch>
      </Container>
    </Container>
  )
}

type CheckboxStory = StoryObj<typeof Toggle.Checkbox>

export const Checkbox: CheckboxStory = {
  render: function CheckboxStory() {
    const [checked, setChecked] = useState(false)

    return (
      <Container>
        <Toggle.Checkbox id="checkbox-uncontrolled" defaultChecked>
          <Typography.Label htmlFor="checkbox-uncontrolled" size="lg" weight="normal">
            Uncontrolled
          </Typography.Label>
        </Toggle.Checkbox>
        <Toggle.Checkbox
          id="checkbox-controlled"
          checked={checked}
          onChange={(event) => setChecked(event.target.checked)}
        >
          <Typography.Label htmlFor="checkbox-controlled" size="lg" weight="normal">
            Controlled ({checked ? 'checked' : 'unchecked'})
          </Typography.Label>
        </Toggle.Checkbox>
      </Container>
    )
  }
}

export const CheckboxSizes: CheckboxStory = {
  name: 'Checkbox sizes',
  render: () => (
    <Container>
      <Toggle.Checkbox id="checkbox-size-xl" size="xl" defaultChecked>
        <Typography.Label htmlFor="checkbox-size-xl" size="lg" weight="normal">
          xl 20x20
        </Typography.Label>
      </Toggle.Checkbox>
      <Toggle.Checkbox id="checkbox-size-3xl" size="3xl" defaultChecked>
        <Typography.Label htmlFor="checkbox-size-3xl" size="lg" weight="normal">
          3xl 28x28
        </Typography.Label>
      </Toggle.Checkbox>
    </Container>
  )
}

const DEFAULT_OPTIONS = ['Option A', 'Option B', 'Option C']

const CheckboxDefaultStatesComponent = () => {
  const [checkedList, setCheckedList] = useState<string[]>(['Option A', 'Option C'])

  const checkAll = checkedList.length === DEFAULT_OPTIONS.length
  const indeterminate = checkedList.length > 0 && checkedList.length < DEFAULT_OPTIONS.length
  const masterLabel = checkAll ? 'Checked' : indeterminate ? 'Indeterminate' : 'Unchecked'

  return (
    <Container>
      <Toggle.Checkbox
        id="checkbox-states-all"
        checked={checkAll}
        indeterminate={indeterminate}
        onChange={(event) => setCheckedList(event.target.checked ? DEFAULT_OPTIONS : [])}
      >
        <Typography.Label htmlFor="checkbox-states-all" size="lg" weight="normal">
          {masterLabel}
        </Typography.Label>
      </Toggle.Checkbox>
      {DEFAULT_OPTIONS.map((option) => {
        const id = `checkbox-states-${option}`

        return (
          <Toggle.Checkbox
            key={option}
            id={id}
            checked={checkedList.includes(option)}
            onChange={(event) => {
              setCheckedList((prev) =>
                event.target.checked ? [...prev, option] : prev.filter((item) => item !== option)
              )
            }}
          >
            <Typography.Label htmlFor={id} size="lg" weight="normal">
              {option}
            </Typography.Label>
          </Toggle.Checkbox>
        )
      })}
    </Container>
  )
}

export const CheckboxStates: CheckboxStory = {
  name: 'Checkbox states',
  render: () => (
    <Container gap={24}>
      <Container>
        <strong>Default</strong>
        <CheckboxDefaultStatesComponent />
      </Container>

      <Container>
        <strong>Disabled</strong>
        <Toggle.Checkbox id="checkbox-disabled-off" disabled>
          <Typography.Label htmlFor="checkbox-disabled-off" size="lg" weight="normal">
            Unchecked
          </Typography.Label>
        </Toggle.Checkbox>
        <Toggle.Checkbox id="checkbox-disabled-on" disabled defaultChecked>
          <Typography.Label htmlFor="checkbox-disabled-on" size="lg" weight="normal">
            Checked
          </Typography.Label>
        </Toggle.Checkbox>
        <Toggle.Checkbox id="checkbox-disabled-indeterminate" disabled indeterminate>
          <Typography.Label htmlFor="checkbox-disabled-indeterminate" size="lg" weight="normal">
            Indeterminate
          </Typography.Label>
        </Toggle.Checkbox>
      </Container>

      <Container>
        <strong>Read only</strong>
        <Toggle.Checkbox id="checkbox-readonly-off" readOnly>
          <Typography.Label htmlFor="checkbox-readonly-off" size="lg" weight="normal">
            Unchecked
          </Typography.Label>
        </Toggle.Checkbox>
        <Toggle.Checkbox id="checkbox-readonly-on" readOnly defaultChecked>
          <Typography.Label htmlFor="checkbox-readonly-on" size="lg" weight="normal">
            Checked
          </Typography.Label>
        </Toggle.Checkbox>
        <Toggle.Checkbox id="checkbox-readonly-indeterminate" readOnly indeterminate>
          <Typography.Label htmlFor="checkbox-readonly-indeterminate" size="lg" weight="normal">
            Indeterminate
          </Typography.Label>
        </Toggle.Checkbox>
      </Container>

      <Container>
        <strong>Error</strong>
        <Toggle.Checkbox id="checkbox-error-off" error>
          <Typography.Label htmlFor="checkbox-error-off" size="lg" weight="normal">
            Unchecked
          </Typography.Label>
        </Toggle.Checkbox>
        <Toggle.Checkbox id="checkbox-error-on" error defaultChecked>
          <Typography.Label htmlFor="checkbox-error-on" size="lg" weight="normal">
            Checked
          </Typography.Label>
        </Toggle.Checkbox>
        <Toggle.Checkbox id="checkbox-error-indeterminate" error indeterminate>
          <Typography.Label htmlFor="checkbox-error-indeterminate" size="lg" weight="normal">
            Indeterminate
          </Typography.Label>
        </Toggle.Checkbox>
      </Container>
    </Container>
  )
}

const OPTIONS = ['Apple', 'Pear', 'Orange']

const CheckboxIndeterminateComponent = () => {
  const [checkedList, setCheckedList] = useState<string[]>(['Apple', 'Orange'])

  const checkAll = checkedList.length === OPTIONS.length
  const indeterminate = checkedList.length > 0 && checkedList.length < OPTIONS.length

  return (
    <Container gap={8}>
      <Toggle.Checkbox
        id="checkbox-indeterminate-all"
        checked={checkAll}
        indeterminate={indeterminate}
        onChange={(event) => setCheckedList(event.target.checked ? OPTIONS : [])}
      >
        <Typography.Label htmlFor="checkbox-indeterminate-all" size="lg" weight="normal">
          Check all
        </Typography.Label>
      </Toggle.Checkbox>
      {OPTIONS.map((option) => {
        const id = `checkbox-indeterminate-${option}`

        return (
          <Toggle.Checkbox
            key={option}
            id={id}
            checked={checkedList.includes(option)}
            onChange={(event) => {
              setCheckedList((prev) =>
                event.target.checked ? [...prev, option] : prev.filter((item) => item !== option)
              )
            }}
          >
            <Typography.Label htmlFor={id} size="lg" weight="normal">
              {option}
            </Typography.Label>
          </Toggle.Checkbox>
        )
      })}
    </Container>
  )
}

export const CheckboxIndeterminate: CheckboxStory = {
  name: 'Checkbox indeterminate',
  render: () => <CheckboxIndeterminateComponent />
}

export const CheckboxGroup: CheckboxStory = {
  name: 'Checkbox group',
  render: function CheckboxGroupStory() {
    const [value, setValue] = useState<(string | number | boolean)[]>(['a', 'c'])

    return (
      <Container gap={24}>
        <Container>
          <Typography.Text id="benefits-uncontrolled-label" size="lg" weight="semi-bold">
            Uncontrolled benefits
          </Typography.Text>
          <Toggle.Checkbox.Group
            name="benefits-uncontrolled"
            defaultValue={['a']}
            aria-labelledby="benefits-uncontrolled-label"
          >
            <Toggle.Checkbox id="checkbox-group-uncontrolled-a" value="a">
              <Typography.Label htmlFor="checkbox-group-uncontrolled-a" size="lg" weight="normal">
                Health
              </Typography.Label>
            </Toggle.Checkbox>
            <Toggle.Checkbox id="checkbox-group-uncontrolled-b" value="b">
              <Typography.Label htmlFor="checkbox-group-uncontrolled-b" size="lg" weight="normal">
                Food
              </Typography.Label>
            </Toggle.Checkbox>
            <Toggle.Checkbox id="checkbox-group-uncontrolled-c" value="c">
              <Typography.Label htmlFor="checkbox-group-uncontrolled-c" size="lg" weight="normal">
                Transport
              </Typography.Label>
            </Toggle.Checkbox>
          </Toggle.Checkbox.Group>
        </Container>

        <Container>
          <Typography.Text id="benefits-controlled-label" size="lg" weight="semi-bold">
            Controlled benefits ({value.join(', ') || 'none'})
          </Typography.Text>
          <Toggle.Checkbox.Group
            name="benefits-controlled"
            value={value}
            onChange={setValue}
            aria-labelledby="benefits-controlled-label"
          >
            <Toggle.Checkbox id="checkbox-group-controlled-a" value="a">
              <Typography.Label htmlFor="checkbox-group-controlled-a" size="lg" weight="normal">
                Health
              </Typography.Label>
            </Toggle.Checkbox>
            <Toggle.Checkbox id="checkbox-group-controlled-b" value="b">
              <Typography.Label htmlFor="checkbox-group-controlled-b" size="lg" weight="normal">
                Food
              </Typography.Label>
            </Toggle.Checkbox>
            <Toggle.Checkbox id="checkbox-group-controlled-c" value="c">
              <Typography.Label htmlFor="checkbox-group-controlled-c" size="lg" weight="normal">
                Transport
              </Typography.Label>
            </Toggle.Checkbox>
          </Toggle.Checkbox.Group>
        </Container>
      </Container>
    )
  }
}

type RadioStory = StoryObj<typeof Toggle.Radio>

export const Radio: RadioStory = {
  render: function RadioStory() {
    const [value, setValue] = useState('b')

    return (
      <Container>
        <Toggle.Radio id="radio-uncontrolled" name="radio-uncontrolled" value="a" defaultChecked>
          <Typography.Label htmlFor="radio-uncontrolled" size="lg" weight="normal">
            Uncontrolled
          </Typography.Label>
        </Toggle.Radio>
        <Toggle.Radio
          id="radio-controlled"
          name="radio-controlled"
          value="b"
          checked={value === 'b'}
          onChange={() => setValue('b')}
        >
          <Typography.Label htmlFor="radio-controlled" size="lg" weight="normal">
            Controlled ({value === 'b' ? 'on' : 'off'})
          </Typography.Label>
        </Toggle.Radio>
      </Container>
    )
  }
}

export const RadioSizes: RadioStory = {
  name: 'Radio sizes',
  render: () => (
    <Container>
      <Toggle.Radio id="radio-size-xl" name="radio-sizes" value="xl" size="xl" defaultChecked>
        <Typography.Label htmlFor="radio-size-xl" size="lg" weight="normal">
          xl 20x20
        </Typography.Label>
      </Toggle.Radio>
      <Toggle.Radio id="radio-size-3xl" name="radio-sizes" value="3xl" size="3xl">
        <Typography.Label htmlFor="radio-size-3xl" size="lg" weight="normal">
          3xl 28x28
        </Typography.Label>
      </Toggle.Radio>
    </Container>
  )
}

export const RadioStates: RadioStory = {
  name: 'Radio states',
  render: () => (
    <Container gap={24}>
      <Container>
        <strong>Default</strong>
        <Toggle.Radio id="radio-default-off" name="radio-default" value="off">
          <Typography.Label htmlFor="radio-default-off" size="lg" weight="normal">
            Off
          </Typography.Label>
        </Toggle.Radio>
        <Toggle.Radio id="radio-default-on" name="radio-default" value="on" defaultChecked>
          <Typography.Label htmlFor="radio-default-on" size="lg" weight="normal">
            On
          </Typography.Label>
        </Toggle.Radio>
      </Container>

      <Container>
        <strong>Disabled</strong>
        <Toggle.Radio id="radio-disabled-off" name="radio-disabled" value="off" disabled>
          <Typography.Label htmlFor="radio-disabled-off" size="lg" weight="normal">
            Off
          </Typography.Label>
        </Toggle.Radio>
        <Toggle.Radio id="radio-disabled-on" name="radio-disabled" value="on" disabled defaultChecked>
          <Typography.Label htmlFor="radio-disabled-on" size="lg" weight="normal">
            On
          </Typography.Label>
        </Toggle.Radio>
      </Container>

      <Container>
        <strong>Read only</strong>
        <Toggle.Radio id="radio-readonly-off" name="radio-readonly" value="off" readOnly>
          <Typography.Label htmlFor="radio-readonly-off" size="lg" weight="normal">
            Off
          </Typography.Label>
        </Toggle.Radio>
        <Toggle.Radio id="radio-readonly-on" name="radio-readonly" value="on" readOnly defaultChecked>
          <Typography.Label htmlFor="radio-readonly-on" size="lg" weight="normal">
            On
          </Typography.Label>
        </Toggle.Radio>
      </Container>

      <Container>
        <strong>Error</strong>
        <Toggle.Radio id="radio-error-off" name="radio-error" value="off" error>
          <Typography.Label htmlFor="radio-error-off" size="lg" weight="normal">
            Off
          </Typography.Label>
        </Toggle.Radio>
        <Toggle.Radio id="radio-error-on" name="radio-error" value="on" error defaultChecked>
          <Typography.Label htmlFor="radio-error-on" size="lg" weight="normal">
            On
          </Typography.Label>
        </Toggle.Radio>
      </Container>
    </Container>
  )
}

export const RadioGroup: RadioStory = {
  name: 'Radio group',
  render: function RadioGroupStory() {
    const [value, setValue] = useState<string | number | boolean>('a')

    return (
      <Container gap={24}>
        <Container>
          <Typography.Text id="plan-uncontrolled-label" size="lg" weight="semi-bold">
            Uncontrolled plan
          </Typography.Text>
          <Toggle.Radio.Group name="plan-uncontrolled" defaultValue="a" aria-labelledby="plan-uncontrolled-label">
            <Toggle.Radio id="radio-group-uncontrolled-a" value="a">
              <Typography.Label htmlFor="radio-group-uncontrolled-a" size="lg" weight="normal">
                Plan A
              </Typography.Label>
            </Toggle.Radio>
            <Toggle.Radio id="radio-group-uncontrolled-b" value="b">
              <Typography.Label htmlFor="radio-group-uncontrolled-b" size="lg" weight="normal">
                Plan B
              </Typography.Label>
            </Toggle.Radio>
          </Toggle.Radio.Group>
        </Container>

        <Container>
          <Typography.Text id="plan-controlled-label" size="lg" weight="semi-bold">
            Controlled plan ({String(value)})
          </Typography.Text>
          <Toggle.Radio.Group
            name="plan-controlled"
            value={value}
            onChange={setValue}
            aria-labelledby="plan-controlled-label"
          >
            <Toggle.Radio id="radio-group-controlled-a" value="a">
              <Typography.Label htmlFor="radio-group-controlled-a" size="lg" weight="normal">
                Plan A
              </Typography.Label>
            </Toggle.Radio>
            <Toggle.Radio id="radio-group-controlled-b" value="b">
              <Typography.Label htmlFor="radio-group-controlled-b" size="lg" weight="normal">
                Plan B
              </Typography.Label>
            </Toggle.Radio>
            <Toggle.Radio id="radio-group-controlled-c" value="c">
              <Typography.Label htmlFor="radio-group-controlled-c" size="lg" weight="normal">
                Plan C
              </Typography.Label>
            </Toggle.Radio>
          </Toggle.Radio.Group>
        </Container>
      </Container>
    )
  }
}
