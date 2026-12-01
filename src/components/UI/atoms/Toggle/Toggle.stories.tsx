import React, { useState } from 'react'
import { Meta, StoryObj } from '@storybook/react'
import { Toggle } from './Toggle.component'

const meta: Meta = {
  title: 'Atoms/Toggle'
}

export default meta

type SwitchStory = StoryObj<typeof Toggle.Switch>

const toggleRowStyle: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: 8
}

export const Switch: SwitchStory = {
  render: (args) => (
    <label style={toggleRowStyle}>
      <Toggle.Switch {...args} />
      Airplane mode
    </label>
  )
}

export const SwitchStates: SwitchStory = {
  name: 'Switch states',
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <strong>Default</strong>
        <label style={toggleRowStyle}>
          <Toggle.Switch />
          Off
        </label>
        <label style={toggleRowStyle}>
          <Toggle.Switch defaultChecked />
          On
        </label>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <strong>Disabled</strong>
        <div style={toggleRowStyle}>
          <label htmlFor="switch-disabled-off">Off</label>
          <Toggle.Switch id="switch-disabled-off" disabled />
        </div>
        <div style={toggleRowStyle}>
          <label htmlFor="switch-disabled-on">On</label>
          <Toggle.Switch id="switch-disabled-on" disabled defaultChecked />
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <strong>Read only</strong>
        <div style={toggleRowStyle}>
          <span id="switch-readonly-off-label">Off</span>
          <Toggle.Switch aria-labelledby="switch-readonly-off-label" readOnly />
        </div>
        <div style={toggleRowStyle}>
          <span id="switch-readonly-on-label">On</span>
          <Toggle.Switch aria-labelledby="switch-readonly-on-label" readOnly defaultChecked />
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <strong>Error</strong>
        <Toggle.Switch aria-label="Off" error>
          Off
        </Toggle.Switch>
        <Toggle.Switch aria-label="On" error defaultChecked>
          On
        </Toggle.Switch>
      </div>
    </div>
  )
}
