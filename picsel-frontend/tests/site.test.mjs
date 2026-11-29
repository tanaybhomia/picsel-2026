import assert from 'node:assert/strict'
import test from 'node:test'

test('home route starts with the SPICE splash', async () => {
  const response = await fetch('http://localhost:3000/')
  assert.equal(response.status, 200)

  const html = await response.text()
  assert.match(html, /PICSEL cinematic introduction/)
  assert.match(html, /SPICE — Students/)
  assert.match(html, /picsel\/spice-logo\.png/)
})
