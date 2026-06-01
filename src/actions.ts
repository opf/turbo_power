import { TurboStreamActions } from "@hotwired/turbo"

import * as Attributes from "./actions/attributes"
import * as Browser from "./actions/browser"
import * as Debug from "./actions/debug"
import * as Deprecated from "./actions/deprecated"
import * as Document from "./actions/document"
import * as DOM from "./actions/dom"
import * as Events from "./actions/events"
import * as Form from "./actions/form"
import * as History from "./actions/history"
import * as Notification from "./actions/notification"
import * as Storage from "./actions/storage"
import * as Turbo from "./actions/turbo"
import * as TurboProgressBar from "./actions/turbo_progress_bar"
import * as TurboFrame from "./actions/turbo_frame"

export * from "./actions/attributes"
export * from "./actions/browser"
export * from "./actions/debug"
export * from "./actions/deprecated"
export * from "./actions/document"
export * from "./actions/dom"
export * from "./actions/events"
export * from "./actions/form"
export * from "./actions/history"
export * from "./actions/notification"
export * from "./actions/storage"
export * from "./actions/turbo"
export * from "./actions/turbo_progress_bar"
export * from "./actions/turbo_frame"

export interface ActionGroup {
  register(streamActions: TurboStreamActions): void
}

export const AttributeActions: ActionGroup = { register: Attributes.registerAttributesActions }
export const BrowserActions: ActionGroup = { register: Browser.registerBrowserActions }
export const DebugActions: ActionGroup = { register: Debug.registerDebugActions }
export const DeprecatedActions: ActionGroup = { register: Deprecated.registerDeprecatedActions }
export const DocumentActions: ActionGroup = { register: Document.registerDocumentActions }
export const DOMActions: ActionGroup = { register: DOM.registerDOMActions }
export const EventActions: ActionGroup = { register: Events.registerEventsActions }
export const FormActions: ActionGroup = { register: Form.registerFormActions }
export const HistoryActions: ActionGroup = { register: History.registerHistoryActions }
export const NotificationActions: ActionGroup = { register: Notification.registerNotificationActions }
export const StorageActions: ActionGroup = { register: Storage.registerStorageActions }
export const TurboActions: ActionGroup = { register: Turbo.registerTurboActions }
export const TurboProgressBarActions: ActionGroup = { register: TurboProgressBar.registerTurboProgressBarActions }
export const TurboFrameActions: ActionGroup = { register: TurboFrame.registerTurboFrameActions }

export const allActionGroups: ActionGroup[] = [
  AttributeActions,
  BrowserActions,
  DebugActions,
  DeprecatedActions,
  DocumentActions,
  DOMActions,
  EventActions,
  FormActions,
  HistoryActions,
  NotificationActions,
  StorageActions,
  TurboActions,
  TurboProgressBarActions,
  TurboFrameActions,
]

export function register(streamActions: TurboStreamActions, actionGroups: ActionGroup[] = allActionGroups) {
  actionGroups.forEach((group) => group.register(streamActions))
}
