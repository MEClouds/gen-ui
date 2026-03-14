import test from 'node:test'
import assert from 'node:assert/strict'
import { canSubmitMessage } from '../packages/systems/ai-chat/generic-chat-shell'
import { roleStyle } from '../packages/systems/ai-chat/generic-message-renderer'
import { streamStateLabel } from '../packages/systems/ai-chat/generic-stream-state'

test('roleStyle: assistant', () => {
  assert.equal(roleStyle('assistant'), 'bg-muted text-foreground')
})

test('roleStyle: user', () => {
  assert.equal(roleStyle('user'), 'bg-primary text-primary-foreground')
})

test('streamStateLabel: streaming', () => {
  assert.equal(streamStateLabel('streaming'), 'Streaming')
})

test('canSubmitMessage: blocks empty/disabled/limit', () => {
  assert.equal(canSubmitMessage('', false), false)
  assert.equal(canSubmitMessage('hello', true), false)
  assert.equal(canSubmitMessage('hello', false, 3), false)
  assert.equal(canSubmitMessage('hello', false, 20), true)
})
