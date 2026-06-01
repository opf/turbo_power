import { assert } from "@open-wc/testing"
import TurboPower, { AttributeActions, BrowserActions } from "../"

describe("initialize", () => {
  it("registers all action groups when none are specified", () => {
    const streamActions = {}

    TurboPower.initialize(streamActions)

    assert.isFunction(streamActions.add_css_class, "attribute action")
    assert.isFunction(streamActions.reload, "browser action")
    assert.isFunction(streamActions.console_log, "debug action")
    assert.isFunction(streamActions.dispatch_event, "event action")
    assert.isFunction(streamActions.notification, "notification action")
    assert.isFunction(streamActions.morph, "morph action")
  })

  it("registers only the provided action groups", () => {
    const streamActions = {}

    TurboPower.initialize(streamActions, [AttributeActions, BrowserActions])

    assert.isFunction(streamActions.add_css_class, "attribute action is registered")
    assert.isFunction(streamActions.reload, "browser action is registered")

    assert.isUndefined(streamActions.console_log, "debug action is not registered")
    assert.isUndefined(streamActions.dispatch_event, "event action is not registered")
    assert.isUndefined(streamActions.notification, "notification action is not registered")
  })

  it("registers no actions when an empty array is provided", () => {
    const streamActions = {}

    TurboPower.initialize(streamActions, [])

    assert.isUndefined(streamActions.add_css_class)
    assert.isUndefined(streamActions.reload)

    // morph is always registered via turbo-morph
    assert.isFunction(streamActions.morph)
  })

  it("exposes action groups on the default export", () => {
    assert.strictEqual(TurboPower.AttributeActions, AttributeActions)
    assert.strictEqual(TurboPower.BrowserActions, BrowserActions)
  })
})
