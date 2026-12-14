# Ti.App & Ti.Platform API Reference

<!-- TOC-START -->
## Contents

- [Ti.App](#tiapp)
- [Ti.App.Android](#tiappandroid)
- [Ti.App.Properties](#tiappproperties)
- [Ti.App.iOS](#tiappios)
- [Ti.App.iOS.SceneProxy](#tiappiossceneproxy)
- [Ti.App.iOS.BackgroundService](#tiappiosbackgroundservice)
- [Ti.App.iOS.LocalNotification](#tiappioslocalnotification)
- [Ti.App.iOS.SearchQuery](#tiappiossearchquery)
- [Ti.App.iOS.SearchableIndex](#tiappiossearchableindex)
- [Ti.App.iOS.SearchableItem](#tiappiossearchableitem)
- [Ti.App.iOS.SearchableItemAttributeSet](#tiappiossearchableitemattributeset)
- [Ti.App.iOS.UserActivity](#tiappiosuseractivity)
- [Ti.App.iOS.UserDefaults](#tiappiosuserdefaults)
- [Ti.App.iOS.UserNotificationAction](#tiappiosusernotificationaction)
- [Ti.App.iOS.UserNotificationCategory](#tiappiosusernotificationcategory)
- [Ti.App.iOS.UserNotificationCenter](#tiappiosusernotificationcenter)
- [Ti.Platform](#tiplatform)
- [Ti.Platform.Android](#tiplatformandroid)
- [Ti.Platform.DisplayCaps](#tiplatformdisplaycaps)

<!-- TOC-END -->

## Ti.App
> [Titanium.App](https://titaniumsdk.com/docs/sdk/14.0/Titanium.App) · [14.0.1 JSON](https://github.com/tidev/titaniumsdk.com/blob/ba46bba44b3c9037849bdba3d1134d30cb22be3d/registry/sdk/_pool/6aa7cae4d7ef1c99.json)

> The top-level App module is mainly used for accessing information about the application at runtime, and for sending or listening for system events.
> Extends Ti.Module
> Platforms: both
> Type: module

### Properties (unique: 21/26)
| Property | Type | Platform | Description |
|----------|------|----------|-------------|
| accessibilityEnabled | Boolean | both | Indicates whether Accessibility is enabled by the system. |
| copyright | String | both | Application copyright statement, determined by `tiapp.xml`. |
| currentService | Ti.App.iOS.BackgroundService | ios | A reference to the current background service running when the application is placed in the background. |
| deployType | String | both | Build type that reflects how the application was packaged. Returns one of the following values: * `development` (Simulator) * `test` (Device) * `production` (App Store / Adhoc) |
| description | String | both | Application description, determined by `tiapp.xml`. |
| guid | String | both | Application globally-unique ID, determined by `tiapp.xml`. |
| forceSplashAsSnapshot | Boolean | ios | Shows the application's splash screen on app resume. |
| id | String | both | Application ID, from `tiapp.xml`. |
| installId | String | ios | The install ID for this application. |
| idleTimerDisabled | Boolean | ios | Determines whether the screen is locked when the device is idle. |
| name | String | both | Application name, determined by `tiapp.xml`. |
| proximityDetection | Boolean | both | Determines whether proximity detection is enabled. |
| proximityState | Boolean | both | Indicates the state of the device's proximity sensor, according to the [Titanium.App.proximity](https://titaniumsdk.com/docs/sdk/14.0/Titanium.App) event. |
| disableNetworkActivityIndicator | Boolean | ios | Prevents network activity indicator from being displayed. |
| publisher | String | both | Application publisher, from `tiapp.xml`. |
| sessionId | String | both | Unique session identifier for the current continuous run of the application. |
| url | String | both | Application URL, from `tiapp.xml`. |
| version | String | both | Application version, from `tiapp.xml`. |
| keyboardVisible | Boolean | both | Indicates whether or not the soft keyboard is visible. |
| trackUserInteraction | Boolean | ios | Indicates whether or not the user interaction should be tracked. |
| arguments | launchOptions | ios | The arguments passed to the application on startup. |

### Constants (2)
- **EVENT_ACCESSIBILITY_\***: EVENT_ACCESSIBILITY_ANNOUNCEMENT, EVENT_ACCESSIBILITY_CHANGED

### Methods (2)
| Method | Returns | Platform | Description |
|--------|---------|----------|-------------|
| fireSystemEvent(eventName, param) | void | both | Fire a system-level event such as [Titanium.App.EVENT_ACCESSIBILITY_ANNOUNCEMENT](https://titaniumsdk.com/docs/sdk/14.0/Titanium.App). |
| getArguments(—) | launchOptions | ios | Returns the arguments passed to the application on startup. |

### Events (15)
| Event | Platform | Description |
|-------|----------|-------------|
| accessibilitychanged | both | Fired by the system when the device's accessibility service is turned on or off. |
| close | both | Fired by the system when the application is about to be terminated. |
| memorywarning | ios | Fired when the app receives a warning from the operating system about low memory availability. |
| pause | both | Fired when the application transitions from active to inactive state on a multitasked system. |
| paused | both | Fired when the application transitions to the background on a multitasked system. |
| proximity | both | Fired when the proximity sensor changes state. |
| screenshotcaptured | both | Fired after the user takes a screenshot, e.g. by pressing both the home and lock screen buttons. |
| uncaughtException | both | Fired when an uncaught JavaScript exception occurs. |
| resume | both | Fired when the application returns to the foreground on a multitasked system. |
| resumed | both | Fired when the application returns to the foreground. |
| started | both | Fired after the "app.js" or "alloy.js" gets executed during application startup. |
| keyboardframechanged | both | Fired when the soft keyboard is presented, on and off the screen. |
| significanttimechange | ios | Fired when there is a significant change in the time. |
| shortcutitemclick | both | Fired when a <Titanium.UI.ShortcutItem> is clicked. |
| userinteraction | both | Called whenever an interaction with the window occurred. To be used together with the [Titanium.App.trackUserInteraction](https://titaniumsdk.com/docs/sdk/14.0/Titanium.App) property. |

---

## Ti.App.Android
> [Titanium.App.Android](https://titaniumsdk.com/docs/sdk/14.0/Titanium.App.Android) · [14.0.1 JSON](https://github.com/tidev/titaniumsdk.com/blob/ba46bba44b3c9037849bdba3d1134d30cb22be3d/registry/sdk/_pool/8a57ec65bdda7924.json)

> A module used to access Android application resources.
> Extends Ti.Module
> Platforms: android
> Type: module

### Properties (unique: 4/7)
| Property | Type | Platform | Description |
|----------|------|----------|-------------|
| R | Ti.Android.R | android | The `R` namespace for application resources. |
| appVersionCode | Number | android | The version number of the application. |
| appVersionName | String | android | The version name of the application. |
| launchIntent | Ti.Android.Intent | android | Return the intent that was used to launch the application. |

### Methods (2)
| Method | Returns | Platform | Description |
|--------|---------|----------|-------------|
| changeIcon(options) | void | android | Changes the launcher icon by disabling one activity alias and enabling another. Since 14.0.0. |
| clearUserCache(—) | void | android | Clears app data and cache. This will close the app. |

Add the aliases under the Android manifest's `<application>` in `tiapp.xml`. Set `android:targetActivity` to your real main activity, and each alternate `android:icon` to its desired icon resource. For example, replace `.TestActivity` below with the main activity of your app and choose the icon resource for `.red`:

```xml
<activity-alias android:enabled="true" android:name=".default" android:targetActivity=".TestActivity" android:exported="true">
  <intent-filter>
    <action android:name="android.intent.action.MAIN"/>
    <category android:name="android.intent.category.LAUNCHER"/>
  </intent-filter>
</activity-alias>
<activity-alias android:icon="@mipmap/ic_launcher" android:name=".red" android:enabled="false" android:targetActivity=".TestActivity" android:exported="true">
  <intent-filter>
    <action android:name="android.intent.action.MAIN"/>
    <category android:name="android.intent.category.LAUNCHER"/>
  </intent-filter>
</activity-alias>
```

At least one alias must have the `MAIN` action and `LAUNCHER` category and must not set `android:enabled="false"`. The build then removes the main activity's launcher entry; otherwise that entry remains. Switch with `Ti.App.Android.changeIcon({ from: 'default', to: 'red' })`, then use `{ from: 'red', to: 'default' }` to switch back.

### Events (1)
| Event | Platform | Description |
|-------|----------|-------------|
| shortcutitemclick | android | Fired when a <Titanium.UI.ShortcutItem> is clicked. |

### Related Types

#### ChangeIconOptions

`changeIcon(options: ChangeIconOptions)` requires `from: String` and `to: String`: the current and new `<activity-alias>` names without their leading dot. Your app must track which alias is enabled to switch back correctly.

---

## Ti.App.Properties
> [Titanium.App.Properties](https://titaniumsdk.com/docs/sdk/14.0/Titanium.App.Properties) · [14.0.1 JSON](https://github.com/tidev/titaniumsdk.com/blob/ba46bba44b3c9037849bdba3d1134d30cb22be3d/registry/sdk/_pool/cd05aa1212f0ea94.json)

> The App Properties module is used for storing application-related data in property/value pairs  that persist beyond application sessions and device power cycles.
> Extends Ti.Module
> Platforms: both
> Type: module

### Methods (16)
| Method | Returns | Platform | Description |
|--------|---------|----------|-------------|
| getBool(property, default) | Boolean | both | Returns the value of a property as a boolean data type. |
| getDouble(property, default) | Number | both | Returns the value of a property as a double (double-precision, floating point) data type. |
| getInt(property, default) | Number | both | Returns the value of a property as an integer data type. |
| getList(property, default) | Array<Object> | both | Returns the value of a property as an array data type. |
| getObject(property, default) | Object | both | Returns the value of a property as an object. |
| getString(property, default) | String | both | Returns the value of a property as a string data type. |
| hasProperty(property) | Boolean | both | Indicates whether a property exists. |
| listProperties(—) | Array<Object> | both | Returns an array of property names. |
| removeProperty(property) | void | both | Removes a property if it exists, or does nothing otherwise. |
| removeAllProperties(—) | void | both | Removes all properties that have been set by the user on runtime, or does nothing otherwise. |
| setBool(property, value) | void | both | Sets the value of a property as a boolean data type. The property will be created if it does not exist. |
| setDouble(property, value) | void | both | Sets the value of a property as a double (double-precision, floating point) data type. The property will be created if it does not exist. |
| setInt(property, value) | void | both | Sets the value of a property as an integer data type. The property will be created if it does not exist. |
| setList(property, value) | void | both | Sets the value of a property as an array data type. The property will be created if it does not exist. |
| setObject(property, value) | void | both | Sets the value of a property as an object data type. The property will be created if it does not exist. |
| setString(property, value) | void | both | Sets the value of a property as a string data type. The property will be created if it does not exist. |

### Events (1)
| Event | Platform | Description |
|-------|----------|-------------|
| change | ios | Fired when a property is changed. |

---

## Ti.App.iOS
> [Titanium.App.iOS](https://titaniumsdk.com/docs/sdk/14.0/Titanium.App.iOS) · [14.0.1 JSON](https://github.com/tidev/titaniumsdk.com/blob/ba46bba44b3c9037849bdba3d1134d30cb22be3d/registry/sdk/_pool/fbea4c943a921e03.json)

> The top-level App iOS module, available only to iOS devices, that includes the facilities to create and manage local notifications and background services.
> Extends Ti.Module
> Platforms: ios
> Type: module

### Properties (unique: 7/79)
| Property | Type | Platform | Description |
|----------|------|----------|-------------|
| currentUserNotificationSettings | UserNotificationSettings | ios | Notification types and user notification categories the application is registered to use. |
| supportedUserActivityTypes | Array<String> | ios | Provides an Array of the NSUserActivityTypes keys defined within your Titanium project. |
| applicationOpenSettingsURL | String | ios | Returns a URL to open the app's settings. |
| userInterfaceStyle | Number | ios | The style associated with the user interface. |
| currentScene | Ti.App.iOS.SceneProxy | ios | Read-only scene for the calling JavaScript context; iOS 13+, since 14.0.0. |
| scenes | Array<Ti.App.iOS.SceneProxy> | ios | Read-only array of all registered scenes; iOS 13+, since 14.0.0. |
| focusedScene | Ti.App.iOS.SceneProxy | ios | Read-only scene that most recently received a touch; iOS 13+, since 14.0.0. |

`currentScene` is null and `scenes` is empty when scenes are unavailable (before iOS 13 or without a scene manifest). Each scene has its own JavaScript context. `focusedScene` uses hit-test tracking and is null before any interaction or before iOS 13; two scenes can both be active and foreground, so those states alone do not identify input focus.

### Constants (70)
- **HINGE_STATUS_\***: HINGE_STATUS_UNKNOWN, HINGE_STATUS_CLOSED, HINGE_STATUS_PARTIALLY_OPEN, HINGE_STATUS_FULLY_OPEN
- **BACKGROUNDFETCHINTERVAL_\***: BACKGROUNDFETCHINTERVAL_MIN, BACKGROUNDFETCHINTERVAL_NEVER
- **EVENT_ACCESSIBILITY_LAYOUT_\***: EVENT_ACCESSIBILITY_LAYOUT_CHANGED
- **EVENT_ACCESSIBILITY_SCREEN_\***: EVENT_ACCESSIBILITY_SCREEN_CHANGED
- **USER_INTERFACE_STYLE_\***: USER_INTERFACE_STYLE_UNSPECIFIED, USER_INTERFACE_STYLE_LIGHT, USER_INTERFACE_STYLE_DARK
- **USER_NOTIFICATION_ACTIVATION_MODE_\***: USER_NOTIFICATION_ACTIVATION_MODE_BACKGROUND, USER_NOTIFICATION_ACTIVATION_MODE_FOREGROUND
- **USER_NOTIFICATION_ALERT_STYLE_\***: USER_NOTIFICATION_ALERT_STYLE_NONE, USER_NOTIFICATION_ALERT_STYLE_ALERT, USER_NOTIFICATION_ALERT_STYLE_BANNER
- **USER_NOTIFICATION_AUTHORIZATION_STATUS_\***: USER_NOTIFICATION_AUTHORIZATION_STATUS_AUTHORIZED, USER_NOTIFICATION_AUTHORIZATION_STATUS_DENIED, USER_NOTIFICATION_AUTHORIZATION_STATUS_PROVISIONAL
- **USER_NOTIFICATION_AUTHORIZATION_STATUS_NOT_\***: USER_NOTIFICATION_AUTHORIZATION_STATUS_NOT_DETERMINED
- **USER_NOTIFICATION_BEHAVIOR_\***: USER_NOTIFICATION_BEHAVIOR_DEFAULT, USER_NOTIFICATION_BEHAVIOR_TEXTINPUT
- **USER_NOTIFICATION_CATEGORY_OPTION_\***: USER_NOTIFICATION_CATEGORY_OPTION_NONE
- **USER_NOTIFICATION_CATEGORY_OPTION_ALLOW_IN_\***: USER_NOTIFICATION_CATEGORY_OPTION_ALLOW_IN_CARPLAY
- **USER_NOTIFICATION_CATEGORY_OPTION_CUSTOM_DISMISS_\***: USER_NOTIFICATION_CATEGORY_OPTION_CUSTOM_DISMISS_ACTION
- **USER_NOTIFICATION_CATEGORY_OPTION_HIDDEN_PREVIEWS_SHOW_\***: USER_NOTIFICATION_CATEGORY_OPTION_HIDDEN_PREVIEWS_SHOW_TITLE, USER_NOTIFICATION_CATEGORY_OPTION_HIDDEN_PREVIEWS_SHOW_SUBTITLE
- **USER_NOTIFICATION_SETTING_\***: USER_NOTIFICATION_SETTING_ENABLED, USER_NOTIFICATION_SETTING_DISABLED
- **USER_NOTIFICATION_SETTING_NOT_\***: USER_NOTIFICATION_SETTING_NOT_SUPPORTED
- **USER_NOTIFICATION_TYPE_\***: USER_NOTIFICATION_TYPE_NONE, USER_NOTIFICATION_TYPE_BADGE, USER_NOTIFICATION_TYPE_SOUND, USER_NOTIFICATION_TYPE_ALERT, USER_NOTIFICATION_TYPE_PROVISIONAL
- **USER_NOTIFICATION_TYPE_CRITICAL_\***: USER_NOTIFICATION_TYPE_CRITICAL_ALERT
- **USER_NOTIFICATION_TYPE_PROVIDES_APP_NOTIFICATION_\***: USER_NOTIFICATION_TYPE_PROVIDES_APP_NOTIFICATION_SETTINGS
- **UTTYPE_\***: UTTYPE_TEXT, UTTYPE_RTF, UTTYPE_HTML, UTTYPE_XML, UTTYPE_PDF, UTTYPE_RTFD, UTTYPE_IMAGE, UTTYPE_JPEG, UTTYPE_JPEG2000, UTTYPE_TIFF, UTTYPE_PICT, UTTYPE_GIF, UTTYPE_PNG, UTTYPE_BMP, UTTYPE_ICO, UTTYPE_MOVIE, UTTYPE_VIDEO, UTTYPE_AUDIO, UTTYPE_MPEG, UTTYPE_MPEG4, UTTYPE_MP3
- **UTTYPE_APPLE_\***: UTTYPE_APPLE_ICNS
- **UTTYPE_APPLE_PROTECTED_MPEG4_\***: UTTYPE_APPLE_PROTECTED_MPEG4_AUDIO
- **UTTYPE_FLAT_\***: UTTYPE_FLAT_RTFD
- **UTTYPE_MPEG4_\***: UTTYPE_MPEG4_AUDIO
- **UTTYPE_PLAIN_\***: UTTYPE_PLAIN_TEXT
- **UTTYPE_QUICKTIME_\***: UTTYPE_QUICKTIME_IMAGE, UTTYPE_QUICKTIME_MOVIE
- **UTTYPE_TXN_TEXT_AND_MULTIMEDIA_\***: UTTYPE_TXN_TEXT_AND_MULTIMEDIA_DATA
- **UTTYPE_UTF16_EXTERNAL_PLAIN_\***: UTTYPE_UTF16_EXTERNAL_PLAIN_TEXT
- **UTTYPE_UTF16_PLAIN_\***: UTTYPE_UTF16_PLAIN_TEXT
- **UTTYPE_UTF8_PLAIN_\***: UTTYPE_UTF8_PLAIN_TEXT
- **UTTYPE_WEB_\***: UTTYPE_WEB_ARCHIVE

### Methods (17)
| Method | Returns | Platform | Description |
|--------|---------|----------|-------------|
| createSearchableIndex(—) | Ti.App.iOS.SearchableIndex | ios | Create the search index used to add or remove items. |
| createSearchableItemAttributeSet(parameters) | Ti.App.iOS.SearchableItemAttributeSet | ios | Supply a String `itemContentType` for the metadata. |
| createSearchableItem(parameters) | Ti.App.iOS.SearchableItem | ios | Pass String values for `uniqueIdentifier` and `domainIdentifier` plus the `attributeSet` proxy. The [native factory](https://github.com/tidev/titanium-sdk/blob/14_0_1_GA/iphone/Classes/TiAppiOSProxy.m#L319-L399) checks all three. |
| createSearchQuery(parameters) | Ti.App.iOS.SearchQuery | ios | Supply a query dictionary, including `queryString` and requested `attributes`. Listen for result batches before starting the query. |
| createUserActivity(parameters) | Ti.App.iOS.UserActivity | ios | Pass a String `activityType` at creation. Handoff requires compatible physical devices. |
| createUserDefaults(parameters) | Ti.App.iOS.UserDefaults | ios | Creates and returns an instance of Titanium.App.iOS.UserDefaults. |
| cancelAllLocalNotifications(—) | void | ios | Cancels all scheduled local notifications. |
| cancelLocalNotification(id) | void | ios | Cancels a local notification. |
| registerBackgroundService(params) | Ti.App.iOS.BackgroundService | ios | Registers a service to run when the application is placed in the background. |
| registerUserNotificationSettings(params) | void | ios | Registers the application to use the requested notification types and categories. |
| scheduleLocalNotification(params) | Ti.App.iOS.LocalNotification | ios | Schedule a local notification. |
| setMinimumBackgroundFetchInterval(fetchInterval) | void | ios | Specifies the minimum amount of time that must elapse between background fetch operations. Available only on iOS 7 and later. |
| endBackgroundHandler(handlerID) | void | ios | Marks the end of the app execution after initiating the download operation. Available only on iOS 7 and later. |
| sendWatchExtensionReply(handlerId, userInfo) | void | ios | Marks the end of an `openParentApplication:reply` execution by a WatchKit extension. |
| createUserNotificationAction(parameters) | Ti.App.iOS.UserNotificationAction | ios | Creates and returns an instance of [Titanium.App.iOS.UserNotificationAction](https://titaniumsdk.com/docs/sdk/14.0/Titanium.App.iOS.UserNotificationAction). |
| createUserNotificationCategory(parameters) | Ti.App.iOS.UserNotificationCategory | ios | Creates and returns an instance of [Titanium.App.iOS.UserNotificationCategory](https://titaniumsdk.com/docs/sdk/14.0/Titanium.App.iOS.UserNotificationCategory). |
| requestScene(options?) | Promise<RequestSceneResult> | ios | Asynchronously requests a new scene; iOS 13+, since 14.0.0. |

`requestScene(options?: Dictionary<RequestSceneOptions>)` asks iOS to activate a new scene session, such as another iPadOS Split View or Slide Over window. A new scene boots the app's JavaScript in its own context. The Promise resolves to `{ scene: Ti.App.iOS.SceneProxy }` when that scene connects; use `await` or `then` rather than expecting a synchronous proxy. It rejects with an Error if activation is refused, iOS is older than 13, or `UIApplicationSceneManifest` is unavailable. Attach per-scene lifecycle listeners to the returned proxy.

The registry also generates a `createSceneProxy` entry. The [scene contract](https://github.com/tidev/titanium-sdk/blob/14_0_1_GA/apidoc/Titanium/App/iOS/SceneProxy.yml#L4-L7) exposes scenes through `currentScene`, `scenes`, `focusedScene` and `Window.scene`. Use `requestScene` for activation. Do not assume a generated factory creates a system scene.

#### Activity attributes

The registry classifies [ActivityAttributes](https://github.com/tidev/titanium-sdk/blob/14_0_1_GA/apidoc/Titanium/App/iOS/ActivityAttributes.yml) as a supporting type. Its iOS 16+ example requires a configured Widget Extension and uses `Ti.App.iOS.createActivityAttributes()`. Check availability on the target build before calling it. Pass a dictionary to `startActivity(value)` with string values and JSON-encode nested data inside that dictionary. The [native method](https://github.com/tidev/titanium-sdk/blob/14_0_1_GA/iphone/Classes/TiAppiOSActivityAttributesProxy.m#L12-L16) expects the outer argument to remain a dictionary.

### Events (21)
| Event | Platform | Description |
|-------|----------|-------------|
| notification | ios | Fired when a local notification is received by the application. |
| localnotificationaction | ios | Fired when a user selects an action for an interactive local notification. |
| remotenotificationaction | ios | Fired when a user selects an action for an interactive remote notification. |
| backgroundfetch | ios | Fired when the application is woken up for a fetch operation. Available only on iOS 7 and later. |
| silentpush | ios | Fired when the application is woken up by a silent remote notification. Available only on iOS 7 and later. |
| backgroundtransfer | ios | Fired when the events related to a [urlSession](api-modules-coremotion-urlsession.md#modulesurlsession) are waiting to be processed. Available only on iOS 7 and later. |
| downloadprogress | ios | Fired periodically to inform the app about the download's progress of a [urlSession](api-modules-coremotion-urlsession.md#modulesurlsession). Available only on iOS 7 and later. |
| uploadprogress | ios | Fired periodically to inform the app about the upload's progress of a [urlSession](api-modules-coremotion-urlsession.md#modulesurlsession). Available only on iOS 7 and later. |
| downloadcompleted | ios | Fired to indicate that a [urlSession's](api-modules-coremotion-urlsession.md#modulesurlsession) download task has finished downloading. Available only on iOS 7 and later. |
| sessioncompleted | ios | Fired to indicate that a [urlSession](api-modules-coremotion-urlsession.md#modulesurlsession) task finished transferring data. Available only on iOS 7 and later. |
| sessioneventscompleted | ios | Fired to indicate that all messages enqueued for a [urlSession](api-modules-coremotion-urlsession.md#modulesurlsession) have been delivered. Available only on iOS 7 and later. |
| usernotificationsettings | ios | Fired when the user notification settings are registered. |
| watchkitextensionrequest | ios | Fired when openParentApplication:reply is called from a WatchKit extension. Available only on iOS 8.2 and later. |
| continueactivity | ios | Fired when iOS continueactivity calls `continueUserActivity`. |
| shortcutitemclick | ios | Fired when a user taps the Application Shortcut. |
| handleurl | ios | Fired when a new URL is handled by the application. |
| traitcollectionchange | ios | Fired when the trait collection of the device changes, e.g. the user interface style. |
| screenshotcaptured | ios | Fired after the user takes a screenshot, e.g. by pressing both the home and lock screen buttons. |
| hingechange | iphone, ipad | Fold status changes; `{ status: Number, angle: Number }`. Since 14.0.0; device/build requirements below. |
| scenewillconnect | iphone, ipad | New scene connecting, not yet active/foreground; `{ sceneId: String, scene: Ti.App.iOS.SceneProxy }`. iOS 13+, since 14.0.0. |
| scenediddismiss | iphone, ipad | Scene removed by user/system; `{ sceneId: String }`. iOS 13+, since 14.0.0. |

The read-only Number `HINGE_STATUS_*` constants require iOS 27.1+. `hingechange` fires only on iPhone Duo running iOS 27.1+ when built with the iOS 27.1+ SDK, continuously during folding and once with the current state after the first listener is added. `angle` is degrees: 0 closed, 180 flat, and 0 for unknown status. Use this for visual effects; use the window's size for layout. Other devices never fire the event.

### Related Types

#### RequestSceneOptions

Optional `configurationName: String` must match a `UISceneConfiguration` in the app's `UIApplicationSceneManifest`; omission selects the default configuration. The dictionary is available on iphone/ipad since 14.0.0.

#### RequestSceneResult

Contains the newly connected `scene: Ti.App.iOS.SceneProxy`. Available on iphone/ipad since 14.0.0.

---

## Ti.App.iOS.SceneProxy
> [Titanium.App.iOS.SceneProxy](https://titaniumsdk.com/docs/sdk/14.0/Titanium.App.iOS.SceneProxy) · [14.0.1 JSON](https://github.com/tidev/titaniumsdk.com/blob/ba46bba44b3c9037849bdba3d1134d30cb22be3d/registry/sdk/_pool/403c90834c6adffb.json)

> Proxy for one UIWindowScene in a multi-scene application.
> Extends Ti.Proxy
> Platforms: iphone, ipad, macos
> Since: 14.0.0

Obtain a scene from `Ti.App.iOS.currentScene`, `scenes`, `focusedScene`, or [Ti.UI.Window.scene](api-ui-windows-navigation.md#tiuiwindow). Multi-scene support requires iOS 13+. The SDK generates `UIApplicationSceneManifest` in Info.plist with `UIApplicationSupportsMultipleScenes: true` and one configuration named `Default Configuration`, using delegate `TiApp`.

Add extra configurations in `tiapp.xml` under `<ios><plist><dict>` → `UIApplicationSceneManifest` → `UISceneConfigurations` → `UIWindowSceneSessionRoleApplication`. Its array entries set `UISceneConfigurationName` and `UISceneDelegateClassName` (the default entry uses `Default Configuration` and `TiApp`). Keep `UIApplicationSupportsMultipleScenes` true. Without a manifest, `currentScene` is null and `scenes` is empty.

### Properties (unique: 9/11)
| Property | Type | Description |
|----------|------|-------------|
| id | String | Read-only alias of `sceneId`. |
| sceneId | String | Read-only persistent identifier of the scene's UISceneSession. |
| sceneName | String | Read-only configuration name; defaults to `Default Configuration`. |
| isActive | Boolean | Read-only: foreground and receiving input; becomes true on `focus`, false on `blur`. |
| isForeground | Boolean | Read-only: visible even if inactive; true on `resumed`, false on `paused`. |
| isPrimary | Boolean | Read-only: first-launched or designated primary scene. |
| isKey | Boolean | Read-only: last scene to receive a touch; hit-test focus tracking, iOS 13+. |
| window | Ti.UI.Window | Read-only root window, or null if none. |
| traitCollection | Dictionary | Read-only scene traits, or null without a window/before iOS 13. |

In iPad Split View, both scenes may report native `isKeyWindow` and `foregroundActive` simultaneously. Use `isKey`, or `Ti.App.iOS.focusedScene`, to identify the most recent touch target.

`traitCollection` contains Number values: `userInterfaceStyle` (0 unspecified, 1 light, 2 dark), `horizontalSizeClass` and `verticalSizeClass` (0 unspecified, 1 compact, 2 regular), `displayScale`, and `layoutDirection` (0 left-to-right, 1 right-to-left).

### Events (4)
| Event | Platform | Description |
|-------|----------|-------------|
| focus | iphone, ipad | Became active and receives input; equivalent to legacy Ti.App `resumed`. |
| blur | iphone, ipad | About to resign active status; equivalent to legacy Ti.App `pause`. |
| paused | iphone, ipad | Entered background and is no longer visible; equivalent to legacy Ti.App `paused`. |
| resumed | iphone, ipad | About to enter foreground, visible but not necessarily active; equivalent to legacy Ti.App `resume`. |

All four events require iOS 13+ and carry `{ sceneId: String, scene: Ti.App.iOS.SceneProxy }`. Attach them with `scene.addEventListener(eventName, listener)`; they fire only for that scene, not other scenes or the `Ti.App.iOS` module. For example, inspect `scene.sceneId`, `scene.isActive`, `scene.isForeground`, `scene.isPrimary`, `scene.isKey` and `scene.traitCollection` after checking for a non-null `Ti.App.iOS.currentScene`.

---

## Ti.App.iOS.BackgroundService
> [Titanium.App.iOS.BackgroundService](https://titaniumsdk.com/docs/sdk/14.0/Titanium.App.iOS.BackgroundService) · [14.0.1 JSON](https://github.com/tidev/titaniumsdk.com/blob/ba46bba44b3c9037849bdba3d1134d30cb22be3d/registry/sdk/_pool/764ad2ce3b4c8a7d.json)

> A service that runs when the application is placed in the background.
> Extends Ti.Proxy
> Platforms: ios

### Properties (unique: 1/3)
| Property | Type | Platform | Description |
|----------|------|----------|-------------|
| url | String | ios | A local URL to a JavaScript file containing the code to run in the background. |

### Methods (2)
| Method | Returns | Platform | Description |
|--------|---------|----------|-------------|
| stop(—) | void | ios | Stops the service from running during the current background session to conserve resources. |
| unregister(—) | void | ios | Unregisters the background service. |

---

## Ti.App.iOS.LocalNotification
> [Titanium.App.iOS.LocalNotification](https://titaniumsdk.com/docs/sdk/14.0/Titanium.App.iOS.LocalNotification) · [14.0.1 JSON](https://github.com/tidev/titaniumsdk.com/blob/ba46bba44b3c9037849bdba3d1134d30cb22be3d/registry/sdk/_pool/101313ef77d3366d.json)

> A local notification to alert the user of new or pending application information.
> Extends Ti.Proxy
> Platforms: ios

### Methods (1)
| Method | Returns | Platform | Description |
|--------|---------|----------|-------------|
| cancel(—) | void | ios | Cancels the pending notification. |

---

## Ti.App.iOS.SearchQuery
> [Titanium.App.iOS.SearchQuery](https://titaniumsdk.com/docs/sdk/14.0/Titanium.App.iOS.SearchQuery) · [14.0.1 JSON](https://github.com/tidev/titaniumsdk.com/blob/ba46bba44b3c9037849bdba3d1134d30cb22be3d/registry/sdk/_pool/ea6abf68650db444.json)

> A search query object manages the criteria to apply when searching app content that you have previously  indexed by using the Core Spotlight APIs.
> Extends Ti.Proxy
> Platforms: ios

### Properties (unique: 2/4)
| Property | Type | Platform | Description |
|----------|------|----------|-------------|
| queryString | String | ios | A formatted string that defines the matching criteria to apply to indexed items. |
| attributes | Array<String> | ios | An array of strings that represent the attributes of indexed items. |

### Methods (3)
| Method | Returns | Platform | Description |
|--------|---------|----------|-------------|
| start(—) | void | ios | Asynchronously queries the index for items that match the query object's specifications. |
| cancel(—) | void | ios | Cancels a query operation. |
| isCancelled(—) | Boolean | ios | A Boolean value that indicates if the query has been cancelled (`true`) or not (`false`). |

### Events (2)
| Event | Platform | Description |
|-------|----------|-------------|
| founditems | ios | Fired when the query finds a new batch of matching items. |
| completed | ios | Fired when the query completes to inform you about it's success. To receive items, use the `founditems` event. |

---

## Ti.App.iOS.SearchableIndex
> [Titanium.App.iOS.SearchableIndex](https://titaniumsdk.com/docs/sdk/14.0/Titanium.App.iOS.SearchableIndex) · [14.0.1 JSON](https://github.com/tidev/titaniumsdk.com/blob/ba46bba44b3c9037849bdba3d1134d30cb22be3d/registry/sdk/_pool/1b53509c7ed5aebd.json)

> The SearchableIndex module is used to add or remove Ti.App.iOS.SearchableItem objects from the device search index.
> Extends Ti.Proxy
> Platforms: ios

### Methods (5)
| Method | Returns | Platform | Description |
|--------|---------|----------|-------------|
| isSupported(—) | Boolean | ios | Indicates whether indexing is supported by the device. |
| addToDefaultSearchableIndex(Array, callback) | void | ios | Adds an array of Titanium.App.iOS.SearchableItem objects to the default search index. |
| deleteAllSearchableItems(callback) | void | ios | Removes all search items added by the application. |
| deleteAllSearchableItemByDomainIdentifiers(Array, callback) | void | ios | Removes search items based on an array of domain identifiers. |
| deleteSearchableItemsByIdentifiers(Array, callback) | void | ios | Removes search items based on an array of identifiers. |

---

## Ti.App.iOS.SearchableItem
> [Titanium.App.iOS.SearchableItem](https://titaniumsdk.com/docs/sdk/14.0/Titanium.App.iOS.SearchableItem) · [14.0.1 JSON](https://github.com/tidev/titaniumsdk.com/blob/ba46bba44b3c9037849bdba3d1134d30cb22be3d/registry/sdk/_pool/c6821f7cbd7b9d1d.json)

> Used to create a unique object containing all of the search information that will appear in the device search index.
> Extends Ti.Proxy
> Platforms: ios

### Properties (unique: 4/6)
| Property | Type | Platform | Description |
|----------|------|----------|-------------|
| attributeSet | Ti.App.iOS.SearchableItemAttributeSet | ios | Set of metadata properties to display for the item. |
| domainIdentifier | String | ios | Identifier that represents the "domain" or owner of this item. |
| expirationDate | String | ios | Searchable items have an expiration date or time to live. By default it is set to one month. |
| uniqueIdentifier | String | ios | Unique identifier to your application group. |

---

## Ti.App.iOS.SearchableItemAttributeSet
> [Titanium.App.iOS.SearchableItemAttributeSet](https://titaniumsdk.com/docs/sdk/14.0/Titanium.App.iOS.SearchableItemAttributeSet) · [14.0.1 JSON](https://github.com/tidev/titaniumsdk.com/blob/ba46bba44b3c9037849bdba3d1134d30cb22be3d/registry/sdk/_pool/fa549bfed00f7522.json)

> The SearchableItemAttributeSet module defines metadata properties for SearchItem and UserActivity objects.
> Extends Ti.Proxy
> Platforms: ios

### Properties (unique: 94/96)
| Property | Type | Platform | Description |
|----------|------|----------|-------------|
| itemContentType | String | ios | Content type of the attribute set. |
| displayName | String | ios | A localized string to be displayed in the UI for this item. |
| alternateNames | Array<String> | ios | An array of localized strings of alternate display names for this item. |
| path | String | ios | The complete path to the item. |
| contentURL | String | ios | File URL representing the content to be indexed. |
| thumbnailURL | String | ios | File URL pointing to a thumbnail image for this item. |
| thumbnailData | String \| Ti.Blob | ios | Image data for thumbnail for this item. |
| relatedUniqueIdentifier | String | ios | For activities this is the unique identifier for the item this activity is related to. |
| metadataModificationDate | String | ios | The date that the last metadata attribute was changed. |
| contentType | String | ios | UTI Type pedigree for an item. |
| contentTypeTree | Array<String> | ios | Array of strings related to the content tree of the item. |
| keywords | Array<String> | ios | Represents keywords associated with this particular item. Example keywords might be Birthday etc. |
| title | String | ios | The title of the particular item. |
| subject | String | ios | Subject of the the item. |
| theme | String | ios | Theme of the the item. |
| contentDescription | String | ios | An account of the content of the resource. |
| identifier | String | ios | Used to reference to the resource within a given context. |
| audiences | Array<String> | ios | A class of entity for whom the resource is intended or useful. |
| fileSize | Number | ios | Size of the document in MB. |
| pageCount | Number | ios | Number of pages in the item. |
| pageWidth | Number | ios | Width in points (72 points per inch) of the document page. |
| pageHeight | Number | ios | Height in points (72 points per inch) of the document page. |
| securityMethod | String | ios | Security (encryption) method used in the file. |
| creator | String | ios | Application used to create the document content (e.g. "Word","Framemaker", etc.). |
| encodingApplications | Array<String> | ios | Software used to convert the original content into a PDF stream. |
| kind | String | ios | Kind that the item represents. |
| fontNames | Array<String> | ios | Array of font names used in the item. |
| audioSampleRate | Number | ios | The sample rate of the audio data contained in the file. |
| audioChannelCount | Number | ios | The number of channels in the audio data contained in the file. |
| tempo | Number | ios | The tempo of the music contained in the audio file in Beats Per Minute. |
| keySignature | String | ios | The musical key of the song/composition contained in an audio file. |
| timeSignature | String | ios | The time signature of the musical composition contained in the audio/MIDI file. |
| audioEncodingApplication | String | ios | The name of the application that encoded the data contained in the audio file. |
| composer | String | ios | The composer of the song/composition contained in the audio file. |
| lyricist | String | ios | The lyricist/text writer for song/composition contained in the audio file. |
| album | String | ios | The title for a collection of media. |
| artist | String | ios | The artist for the media. |
| audioTrackNumber | Number | ios | The track number of a song/composition when it is part of an album. |
| recordingDate | String | ios | The recording date of the song/composition. |
| musicalGenre | String | ios | The musical genre of the song/composition contained in the audio file. |
| generalMIDISequence | Number | ios | Used to indicates whether the MIDI sequence contained in the file is setup for use with a General MIDI device. |
| musicalInstrumentCategory | String | ios | Metadata attribute that stores the category of instrument. |
| musicalInstrumentName | String | ios | Metadata attribute that stores the name of instrument. |
| supportsPhoneCall | Number | ios | Used to indicate that using the phone number is appropriate. |
| supportsNavigation | Number | ios | Used to determine if navigation is supported. |
| containerTitle | String | ios | Title displayed in the search container |
| containerDisplayName | String | ios | Display of the search container |
| containerIdentifier | String | ios | Identifier for the search container |
| containerOrder | Number | ios | Order the search container is displayed. |
| editors | Array<String> | ios | The list of editor/editors that have worked on this item. |
| participants | Array<String> | ios | The list of people who are visible in an image or movie or written about in a document. |
| projects | Array<String> | ios | The list of projects that this item is part of. |
| downloadedDate | String | ios | The date that the file was last downloaded / received. |
| lastUsedDate | String | ios | The date that the item was last used. |
| contentCreationDate | String | ios | The date that the contents of the item were created. |
| contentModificationDate | String | ios | The date that the contents of the item were last modified. |
| addedDate | String | ios | The date that the item was moved into the current location. |
| contentSources | Array<String> | ios | Used to indicate where the item was obtained from. |
| comment | String | ios | Comment related to a file. |
| copyright | String | ios | Copyright of the content. |
| duration | Number | ios | Duration in seconds of the content of the item (if appropriate). |
| contactKeywords | Array<String> | ios | A list of contacts that are somehow associated with this document beyond what is captured as Author. |
| codecs | Array<String> | ios | The codecs used to encode/decode the media. |
| organizations | Array<String> | ios | Used to indicate company/Organization that created the document. |
| mediaTypes | Array<String> | ios | Media types present in the content. |
| version | String | ios | A version specifier for this item. |
| role | String | ios | Used to indicate the role of the document creator. |
| streamable | Number | ios | Whether the content is prepared for streaming. Set to `0` for not streamable and `1` for streamable. |
| totalBitRate | Number | ios | The total bit rate (audio and video combined) of the media. |
| videoBitRate | Number | ios | The video bit rate. |
| audioBitRate | Number | ios | The audio bit rate. |
| deliveryType | Number | ios | The delivery type of the item. Set to `0` for fast start and `1` for RTSP. |
| languages | Array<String> | ios | Used to designate the languages of the intellectual content of the resource. |
| rights | Array<String> | ios | Used to provide a link to information about rights held in and over resource. |
| publishers | Array<String> | ios | Used to designate the entity responsible for making the resource available. |
| contributors | Array<String> | ios | Used to designate the entity responsible for making contributions to the content of the resource. |
| coverage | Array<String> | ios | Used to designate the extent or scope of the content of the resource. |
| rating | Number | ios | User rating of this item out of 5 stars. |
| ratingDescription | String | ios | A description of the rating, for example, the number of reviewers. |
| playCount | Number | ios | User play count of this item. |
| information | String | ios | Information about the item. |
| director | String | ios | Director of the item, for example, the movie director. |
| producer | String | ios | Producer of the content. |
| genre | String | ios | Genre of the item, for example, movie genre. |
| performers | Array<String> | ios | Performers in the movie. |
| originalFormat | String | ios | Original format of the movie. |
| originalSource | String | ios | Original source of the movie. |
| local | Number | ios | Whether or not the item is local. Set to `1` if true and `0` otherwise. |
| contentRating | Number | ios | Whether or not the item has explicit content. Set to `1` for explicit or `0` for clean. |
| url | String | ios | URL of the item. |
| fullyFormattedAddress | String | ios | The fully formatted address of the item (obtained from MapKit). |
| subThoroughfare | String | ios | The sub-location (e.g., street number) for the item according to guidelines established by the provider. |
| thoroughfare | String | ios | The location (e.g., street name) for the item according to guidelines established by the provider. |
| postalCode | String | ios | The postal code for the item according to guidelines established by the provider. |

---

## Ti.App.iOS.UserActivity
> [Titanium.App.iOS.UserActivity](https://titaniumsdk.com/docs/sdk/14.0/Titanium.App.iOS.UserActivity) · [14.0.1 JSON](https://github.com/tidev/titaniumsdk.com/blob/ba46bba44b3c9037849bdba3d1134d30cb22be3d/registry/sdk/_pool/2fda4ffe53e06225.json)

> The UserActivity module is used to enable device Handoff and to create User Activities.
> Extends Ti.Proxy
> Platforms: ios

### Properties (unique: 14/16)
| Property | Type | Platform | Description |
|----------|------|----------|-------------|
| activityType | String | ios | Name of the activity type. |
| eligibleForPublicIndexing | Boolean | ios | Set to `true` if the user activity can be publicly accessed by all iOS users. |
| eligibleForSearch | Boolean | ios | Set to true if the user activity should be added to the on-device index. |
| eligibleForHandoff | Boolean | ios | Set to true if this user activity should be eligible to be handed off to another device |
| eligibleForPrediction | Boolean | ios | A Boolean value that determines whether Siri can suggest the user activity as a shortcut to the user. |
| persistentIdentifier | String | ios | A value used to identify the user activity. |
| expirationDate | String | ios | Absolute date after which the activity is no longer eligible to be indexed or handed off. |
| keywords | Array<String> | ios | An array of string keywords representing words or phrases that might help the user to find the activity in the application history. |
| needsSave | Boolean | ios | Set to true every time you have updated the user activity and need the changes to be saved before handing it off to another device. |
| requiredUserInfoKeys | Array<String> | ios | An array of String keys from the userInfo property which represent the minimal information about the user activity that should be stored for later restoration. |
| supported | Boolean | ios | Determines if user activities are supported (`true`) or not (`false`) by the device. |
| title | String | ios | An optional, user-visible title for this activity such as a document name or web page title. |
| userInfo | Dictionary | ios | The userInfo dictionary contains application-specific state needed to continue an activity on another device. |
| webpageURL | String | ios | When no suitable application is installed on a resuming device and the `webpageURL` property is set, the user activity will instead be continued in a web browser by loading the specified URL. |

### Methods (7)
| Method | Returns | Platform | Description |
|--------|---------|----------|-------------|
| addContentAttributeSet(contentAttributeSet) | void | ios | Adds a Titanium.App.iOS.SearchableItemAttributeSet to the user activity. |
| becomeCurrent(—) | void | ios | Marks the activity as currently in use by the user. |
| invalidate(—) | void | ios | Invalidates an activity when it is no longer eligible for continuation. |
| resignCurrent(—) | void | ios | Marks the activity as currently **not** in use and ineligible to be continued. |
| isSupported(—) | Boolean | ios | Determines if user activities are supported (`true`) or not (`false`) by the device. |
| deleteSavedUserActivitiesForPersistentIdentifiers(persistentIdentifiers) | void | ios | Deletes user activities created by your app that have the specified persistent identifiers. |
| deleteAllSavedUserActivities(—) | void | ios | Deletes all user activities created by your app. |

### Events (3)
| Event | Platform | Description |
|-------|----------|-------------|
| useractivitywillsave | ios | Fired if the activity context needs to be saved before being continued on another device. To fire the event, set the UserActivity object's `needsSave ` property to `true`. The receiver should update the activity with current activity state. After the event is fired, iOS will reset the `needsSave` property to false. |
| useractivitywascontinued | ios | Fired when the user activity was continued on another device. |
| useractivitydeleted | ios | Fired when the user activity get deleted using the [Titanium.App.iOS.UserActivity.deleteAllSavedUserActivities](https://titaniumsdk.com/docs/sdk/14.0/Titanium.App.iOS.UserActivity) or [Titanium.App.iOS.UserActivity.deleteSavedUserActivitiesForPersistentIdentifiers](https://titaniumsdk.com/docs/sdk/14.0/Titanium.App.iOS.UserActivity) methods. |

---

## Ti.App.iOS.UserDefaults
> [Titanium.App.iOS.UserDefaults](https://titaniumsdk.com/docs/sdk/14.0/Titanium.App.iOS.UserDefaults) · [14.0.1 JSON](https://github.com/tidev/titaniumsdk.com/blob/ba46bba44b3c9037849bdba3d1134d30cb22be3d/registry/sdk/_pool/52755dd46d8c9aed.json)

> The UserDefaults module is used for storing application-related data in property/value pairs  that persist beyond application sessions and device power cycles. UserDefaults allows the suiteName of the UserDefaults to be specified at creation time.  **Important**: Using this API requires the `NSPrivacyAccessedAPICategoryUserDefaults` property set in the privacy manifest that was introduced in iOS 17. You can learn more about it [here](https://developer.apple.com/documentation/bundleresources/privacy_manifest_files/describing_use_of_required_reason_api).
> Extends Ti.App.Properties
> Platforms: ios
> Type: module

### Properties (unique: 1/3)
| Property | Type | Platform | Description |
|----------|------|----------|-------------|
| suiteName | String | ios | Sets the name of the suite to be used to access UserDefaults. |

---

## Ti.App.iOS.UserNotificationAction
> [Titanium.App.iOS.UserNotificationAction](https://titaniumsdk.com/docs/sdk/14.0/Titanium.App.iOS.UserNotificationAction) · [14.0.1 JSON](https://github.com/tidev/titaniumsdk.com/blob/ba46bba44b3c9037849bdba3d1134d30cb22be3d/registry/sdk/_pool/5a0f2a996205fb90.json)

> An action the user selects in response to an interactive notification.
> Extends Ti.Proxy
> Platforms: ios

### Properties (unique: 6/7)
| Property | Type | Platform | Description |
|----------|------|----------|-------------|
| activationMode | Number | ios | Selects how to activate the application. |
| behavior | Number | ios | Custom behavior the user notification supports. |
| authenticationRequired | Boolean | ios | Set to true if the action requires the device to be unlocked. On the Apple Watch actions never require authentication. |
| destructive | Boolean | ios | Set to true if the action causes destructive behavior to the user's data or the application. |
| identifier | String | ios | Identifier for this action. Used to identify the action the user pressed. |
| title | String | ios | Title of the button displayed in the notification. |

---

## Ti.App.iOS.UserNotificationCategory
> [Titanium.App.iOS.UserNotificationCategory](https://titaniumsdk.com/docs/sdk/14.0/Titanium.App.iOS.UserNotificationCategory) · [14.0.1 JSON](https://github.com/tidev/titaniumsdk.com/blob/ba46bba44b3c9037849bdba3d1134d30cb22be3d/registry/sdk/_pool/418d6d170d276c33.json)

> A set of notification actions to associate with a notification.
> Extends Ti.Proxy
> Platforms: ios

### Properties (unique: 7/8)
| Property | Type | Platform | Description |
|----------|------|----------|-------------|
| actionsForDefaultContext | Array<Titanium.App.iOS.UserNotificationAction> | ios | Array of notification actions to associate with the group. |
| actionsForMinimalContext | Array<Titanium.App.iOS.UserNotificationAction> | ios | Array of notification actions to display for non-dialog-style notification. |
| categorySummaryFormat | String | ios | A format string for the summary description used when the system groups the category's notifications. |
| identifier | String | ios | Identifier for this category. |
| intentIdentifiers | Array<String> | ios | The intents related to notifications of this category. |
| hiddenPreviewsBodyPlaceholder | String | ios | The placeholder text to display when notification previews are disabled for the app. |
| options | Array<Number> | ios | Options for how to handle notifications of this type. |

---

## Ti.App.iOS.UserNotificationCenter
> [Titanium.App.iOS.UserNotificationCenter](https://titaniumsdk.com/docs/sdk/14.0/Titanium.App.iOS.UserNotificationCenter) · [14.0.1 JSON](https://github.com/tidev/titaniumsdk.com/blob/ba46bba44b3c9037849bdba3d1134d30cb22be3d/registry/sdk/_pool/105fbe03a7fde216.json)

> The top-level App iOS Notification Center module. It is used to control scheduled notifications and receive details about the system-wide notification settings.
> Extends Ti.Module
> Platforms: ios
> Type: module

### Methods (5)
| Method | Returns | Platform | Description |
|--------|---------|----------|-------------|
| getPendingNotifications(callback) | void | ios | Fetches the pending notifications asynchronously. |
| getDeliveredNotifications(callback) | void | ios | Fetches the delivered notifications asynchronously. |
| removePendingNotifications(notifications) | void | ios | Removes the specified pending notifications to prevent them from being triggered. If no notifications are specified, all pending notifications will be removed. |
| removeDeliveredNotifications(notifications) | void | ios | Removes the specified delivered notifications from the notification-center. If no notifications are specified, all delivered notifications will be removed. |
| requestUserNotificationSettings(callback) | void | ios | Notification types and user notification categories the application is registered to use. |

---

## Ti.Platform
> [Titanium.Platform](https://titaniumsdk.com/docs/sdk/14.0/Titanium.Platform) · [14.0.1 JSON](https://github.com/tidev/titaniumsdk.com/blob/ba46bba44b3c9037849bdba3d1134d30cb22be3d/registry/sdk/_pool/22f46e4d30e3701d.json)

> The top-level Platform module.  The Platform module is used to access the device's platform-related functionality.
> Extends Ti.Module
> Platforms: both
> Type: module

### Properties (unique: 29/36)
| Property | Type | Platform | Description |
|----------|------|----------|-------------|
| address | String | both | System's WIFI IP address. No other network types are supported. |
| architecture | String | both | System's processor architecture. |
| availableMemory | Number | both | System's unused memory, measured in bytes. |
| batteryLevel | Number | both | Battery level in percent, accessible only when `batteryMonitoring` is enabled. Measured in 5% increments on iPhone/iPad. |
| batteryMonitoring | Boolean | both | Determines whether battery monitoring is enabled. |
| batteryState | Number | both | Indicates the state of the battery. Accessible only when `batteryMonitoring` is enabled. |
| displayCaps | Ti.Platform.DisplayCaps | both | Returns the DisplayCaps object. |
| id | String | both | Applications's globally-unique ID (UUID). |
| identifierForVendor | String | ios | An alphanumeric string that uniquely identifies a device to the app's vendor. |
| identifierForAdvertising | String | ios | An alphanumeric string unique to each device, used only for serving advertisements. |
| isAdvertisingTrackingEnabled | Boolean | ios | A Boolean value that indicates whether the user has limited ad tracking. |
| isTranslatedBinaryOnAppleSilicon | Boolean | ios | A Boolean value that indicates whether the current app is running as a translated binary using Rosetta on an Apple Silicon device. |
| locale | String | both | System's default language. |
| macaddress | String | both | System's network interface mac address, or app UUID. |
| manufacturer | String | both | Manufacturer of the device. |
| model | String | both | Model of the device. |
| name | String | both | Name of the platform. Returns `android` for the Android platform, `iPhone OS` for the iOS platform (iPhone, iPad, or iPod Touch), and `windows` for the Windows platform. This property returns `iOS` for for the iOS platform (iPhone & iPod Touch). For the iPad, it returns `iOS` for iOS < 13 and `iPadOS` for iPadOS > 13 as part of the iPadOS rebranding for the iPad. If you need one identifier for both iOS and iPadOS, use [Titanium.Platform.osname](https://titaniumsdk.com/docs/sdk/14.0/Titanium.Platform) instead. |
| netmask | String | both | System's WIFI network mask. No other network types are supported. |
| osname | String | both | Short name of the system's Operating System. Returns `android` for the Android platform, `iphone` for the iPhone or iPod Touch, `ipad` for the iPad, `windowsphone` for Windows Phone, and `windowsstore` for Windows Store platform. |
| ostype | String | both | Operating System architecture. On Android, this is `32bit`. |
| processorCount | Number | both | Number of logical processing cores. |
| runtime | String | both | Short name of the JavaScript runtime in use. |
| totalMemory | Number | both | System's total memory, measured in bytes. |
| uptime | Number | both | System uptime since last boot in seconds. |
| username | String | both | System name, if set. On iOS, this can be found in Settings > General > About > Name. |
| version | String | both | The operating system's version string. |
| versionMajor | Number | both | The operating system's major version number. |
| versionMinor | Number | both | The operating system's minor version number. |
| versionPatch | Number | both | The operating system's patch version number. |

### Constants (4)
- **BATTERY_STATE_\***: BATTERY_STATE_CHARGING, BATTERY_STATE_FULL, BATTERY_STATE_UNKNOWN, BATTERY_STATE_UNPLUGGED

### Methods (5)
| Method | Returns | Platform | Description |
|--------|---------|----------|-------------|
| canOpenURL(url) | Boolean | both | Returns whether the system is configured with a default application to handle the URL's protocol/scheme. |
| cpus(—) | Array<CPU> | android | Returns an array of basic CPU information for all logical processors |
| createUUID(—) | String | both | Creates a globally-unique identifier. |
| openURL(url, options, callback) | Boolean | both | Opens this URL using the system's default application for its protocol/scheme. |
| is24HourTimeFormat(—) | Boolean | both | Returns whether the system settings are configured to show times in 24-hour format. |

### Events (1)
| Event | Platform | Description |
|-------|----------|-------------|
| battery | both | Fired when the battery state changes. This is measured in 5% increments on iPhone/iPad. |

---

## Ti.Platform.Android
> [Titanium.Platform.Android](https://titaniumsdk.com/docs/sdk/14.0/Titanium.Platform.Android) · [14.0.1 JSON](https://github.com/tidev/titaniumsdk.com/blob/ba46bba44b3c9037849bdba3d1134d30cb22be3d/registry/sdk/_pool/af7dc18644a7ccda.json)

> The Android-specific Platform module, used to access the device's platform-related functionality.
> Extends Ti.Module
> Platforms: android
> Type: module

### Properties (unique: 1/10)
| Property | Type | Platform | Description |
|----------|------|----------|-------------|
| physicalSizeCategory | Number | android | The physical size category of the Android device or emulator. |

### Constants (6)
- **API_\***: API_LEVEL
- **PHYSICAL_SIZE_CATEGORY_\***: PHYSICAL_SIZE_CATEGORY_LARGE, PHYSICAL_SIZE_CATEGORY_NORMAL, PHYSICAL_SIZE_CATEGORY_SMALL, PHYSICAL_SIZE_CATEGORY_UNDEFINED, PHYSICAL_SIZE_CATEGORY_XLARGE

---

## Ti.Platform.DisplayCaps
> [Titanium.Platform.DisplayCaps](https://titaniumsdk.com/docs/sdk/14.0/Titanium.Platform.DisplayCaps) · [14.0.1 JSON](https://github.com/tidev/titaniumsdk.com/blob/ba46bba44b3c9037849bdba3d1134d30cb22be3d/registry/sdk/_pool/2c15d672d640b0ca.json)

> The Display Caps object returned by the <Titanium.Platform.displayCaps> property.
> Extends Ti.Proxy
> Platforms: both

### Properties (unique: 7/10)
| Property | Type | Platform | Description |
|----------|------|----------|-------------|
| density | String | both | Logical density of the display. |
| dpi | Number | both | Display density expressed as dots-per-inch. |
| logicalDensityFactor | Number | both | Logical density of the display, as a scaling factor for the Density Independent Pixel (dip) unit. |
| platformHeight | Number | both | Absolute height of the display in relation to UI orientation. Measured in platform-specific units; pixels on Android and density-independent pixels (dip) on iOS. |
| platformWidth | Number | both | Absolute width of the display in relation to UI orientation. Measured in platform-specific units; pixels on Android and density-independent pixels (dip) on iOS. |
| xdpi | Number | android | Physical pixels per inch of the display in the X dimension. |
| ydpi | Number | android | Physical pixels per inch of the display in the Y dimension. |

---

