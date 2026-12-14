# Ti.UI Windows & Navigation API Reference

<!-- TOC-START -->
## Contents

- [Ti.UI.Window](#tiuiwindow)
- [Ti.UI.NavigationWindow](#tiuinavigationwindow)
- [Ti.UI.TabGroup](#tiuitabgroup)
- [Ti.UI.Tab](#tiuitab)
- [Ti.UI.AlertDialog](#tiuialertdialog)
- [Ti.UI.OptionDialog](#tiuioptiondialog)
- [Ti.UI.Notification](#tiuinotification)

<!-- TOC-END -->

## Ti.UI.Window
> [Titanium.UI.Window](https://titaniumsdk.com/docs/sdk/14.0/Titanium.UI.Window) · [14.0.1 JSON](https://github.com/tidev/titaniumsdk.com/blob/ba46bba44b3c9037849bdba3d1134d30cb22be3d/registry/sdk/_pool/246e37c4f1f7c0cf.json)

> The Window is an empty drawing surface or container.
> Extends Ti.UI.View
> Platforms: both

To create a window, use the <Titanium.UI.createWindow> method or a **`<Window>`** Alloy element.

A window is a top-level container which can contain other views. Windows can be *opened* and *closed*.  Opening a window causes the window and its child views to be added to the application's render stack, on top of any previously opened windows. Closing a window removes the window and its children from the render stack.

Windows *contain* other views, but in general they are not *contained* inside other views. There are a few specialized views that manage windows:

* [NavigationWindow](https://titaniumsdk.com/docs/sdk/14.0/Titanium.UI.NavigationWindow)
* [SplitWindow](https://titaniumsdk.com/docs/sdk/14.0/Titanium.UI.iOS.SplitWindow)
* [TabGroup](https://titaniumsdk.com/docs/sdk/14.0/Titanium.UI.TabGroup)
* [Tab](https://titaniumsdk.com/docs/sdk/14.0/Titanium.UI.Tab)


14.0 overview, setup, examples and version restrictions: [official Titanium.UI.Window API](https://titaniumsdk.com/docs/sdk/14.0/Titanium.UI.Window).

On iOS 26+, adjacent `leftNavButtons`/`rightNavButtons` items share a Liquid Glass background. Set an individual item's `hideSharedBackground: true` to give it a separate container; this has no effect before iOS 26.0.

`reservedRegions` is read-only and requires iPhone Duo, iOS 27.1+ and an app built with the iOS 27.1 SDK or later. It helps place custom controls outside the safe area without overlapping the fold or camera. All regions are returned, including inactive ones: check `active`. Coordinates are relative to the window. The array is empty before the window opens, on devices without reserved regions, or with an older OS/build SDK.

`reservedregionschange` runs after layout and fires only if the regions differ from the previous layout. On a device with reserved regions it first fires after opening/layout. Its payload is `regions: Array<ReservedRegion>`.

`scene` is a read-only `Ti.App.iOS.SceneProxy` on iPhone/iPad (SDK 14.0.0+, iOS 13+); read it after `open`. It returns `null` when scenes are unavailable or the app lacks a scene manifest. See [scene APIs](api-app-platform.md#tiappios).

The [14.0.1 YAML](https://github.com/tidev/titanium-sdk/blob/14_0_1_GA/apidoc/Titanium/UI/Window.yml#L1404) places all three properties on Window. The 14.0.0 YAML lists `scene`, `verticalBarBehavior` and `verticalBarCompressionBehavior` under [openWindowParams](#openwindowparams), although its descriptions and the [released native `TiWindowProxy`](https://github.com/tidev/titanium-sdk/blob/14_0_0_GA/iphone/TitaniumKit/TitaniumKit/Sources/API/TiWindowProxy.m#L887) expose Window properties. In particular, `scene` is a getter, not a creation option. The two bar preferences also have native getters/setters. This distinction avoids treating a YAML placement issue as a different runtime API.

Both bar preferences are Number values for iPhone/iPad, SDK 14.0.0+, iOS 27.1+ and apps built with the iOS 27.1 SDK or later. `verticalBarBehavior` defaults to `Ti.UI.iOS.VERTICAL_BAR_BEHAVIOR_AUTOMATIC`; use `DISABLED` to keep horizontal bars on suitable screens, such as full-screen video or a calculator. Treat this as a stable screen preference, not something to toggle frequently. Set it on the content Window inside a NavigationWindow/TabGroup; the visible window's preference applies.

`verticalBarCompressionBehavior` defaults to `Ti.UI.iOS.VERTICAL_BAR_COMPRESSION_BEHAVIOR_AUTOMATIC`. It only affects a vertical bar and requires the Window inside a NavigationWindow/TabGroup. [Vertical-bar constants](api-ui-ios-namespace.md#sdk-1400-constants) select whether bar items or the tab bar compress first.

### Properties (unique: 76/143)
| Property | Type | Default | Platform | Description |
|----------|------|---------|----------|-------------|
| scene | Ti.App.iOS.SceneProxy | — | ios | Read-only after open. May be null without a scene manifest. |
| verticalBarBehavior | Number | Ti.UI.iOS.VERTICAL_BAR_BEHAVIOR_AUTOMATIC | ios | Vertical bar preference on iOS 27.1+. See build requirements above. |
| verticalBarCompressionBehavior | Number | Ti.UI.iOS.VERTICAL_BAR_COMPRESSION_BEHAVIOR_AUTOMATIC | ios | Vertical bar compression inside a NavigationWindow or TabGroup, iOS 27.1+. |
| backgroundColor | String \| Ti.UI.Color | Transparent | both | Background color of the window, as a color name or hex triplet. |
| bottom | Number \| String | 0 | both | Window's bottom position, in platform-specific units. |
| left | Number \| String | 0 | both | Window's left position, in platform-specific units. |
| opacity | Number | — | both | The opacity from 0.0-1.0. |
| right | Number \| String | 0 | both | Window's right position, in platform-specific units. |
| top | Number \| String | 0 | both | Window's top position, in platform-specific units. |
| activity | Ti.Android.Activity | — | android | Contains a reference to the Android Activity object associated with this window. |
| backButtonTitle | String | — | ios | Title for the back button. This is only valid when the window is a child of a tab. |
| backButtonTitleImage | String \| Ti.Blob | — | ios | The image to show as the back button. This is only valid when the window is a child of a tab. |
| barColor | String \| Ti.UI.Color | — | both | Background color for the nav bar, as a color name or hex triplet. |
| barImage | String | — | ios | Background image for the nav bar, specified as a URL to a local image. |
| closed | Boolean | true | both | Determines whether this Window is closed. |
| exitOnClose | Boolean | true if this is the first window launched else false; prior to Release 3.3.0, the default was always false. | android | Boolean value indicating if the application should exit when the Android Back button is pressed while the window is being shown or when the window is closed programmatically. |
| extendEdges | Array<Number> | — | ios | An array of supported values specified using the EXTEND_EDGE constants in [Titanium.UI](https://titaniumsdk.com/docs/sdk/14.0/Titanium.UI). |
| flagSecure | Boolean | false | android | Treat the content of the window as secure, preventing it from appearing in screenshots or from being viewed on non-secure displays. |
| focused | Boolean | false | both | Determines whether this TextArea has focus. |
| includeOpaqueBars | Boolean | — | ios | Specifies if the edges should extend beyond opaque bars (navigation bar, tab bar, toolbar). |
| autoAdjustScrollViewInsets | Boolean | — | ios | Specifies whether or not the view controller should automatically adjust its scroll view insets. |
| extendSafeArea | Boolean | `false` on Android, `true` on iOS. | both | Specifies whether the screen insets/notches are allowed to overlap the window's content or not. |
| fullscreen | Boolean | false | both | Boolean value indicating if the window is fullscreen. |
| homeIndicatorAutoHidden | Boolean | false | ios | Boolean value indicating whether the system is allowed to hide the visual indicator for returning to the Home screen. |
| hideShadow | Boolean | false | ios | Set this to true to hide the shadow image of the navigation bar. |
| hidesBarsOnSwipe | Boolean | false | ios | Set this to true to hide the navigation bar on swipe. |
| hidesBarsOnTap | Boolean | false | ios | Set this to true to hide the navigation bar on tap. |
| hidesBarsWhenKeyboardAppears | Boolean | false | ios | Set this to true to hide the navigation bar when the keyboard appears. |
| hidesBackButton | Boolean | false | both | Set this to true to hide the back button of navigation bar. |
| largeTitleEnabled | Boolean | false | ios | A Boolean value indicating whether the title should be displayed in a large format. |
| hidesSearchBarWhenScrolling | Boolean | true | ios | A Boolean value indicating whether the integrated search bar is hidden when scrolling any underlying content. |
| largeTitleDisplayMode | Number | Titanium.UI.iOS.LARGE_TITLE_DISPLAY_MODE_AUTOMATIC | ios | The mode to use when displaying the title of the navigation bar. |
| leftNavButton | Ti.UI.View | — | ios | View to show in the left nav bar area. |
| leftNavButtons | Array<Titanium.UI.View> | — | ios | An Array of views to show in the left nav bar area. |
| modal | Boolean | false | both | Indicates to open a modal window or not. |
| navBarHidden | Boolean | false | both | Hides the navigation bar (`true`) or shows the navigation bar (`false`). |
| navTintColor | String \| Ti.UI.Color | — | ios | The tintColor to apply to the navigation bar. |
| navigationWindow | Ti.UI.NavigationWindow | — | ios | The <Titanium.UI.NavigationWindow> instance hosting this window. |
| onBack | Callback<void> | — | android | Callback function that overrides the default behavior when the user presses the **Back** button. |
| orientationModes | Array<Number> | empty array | both | Array of supported orientation modes, specified using the orientation constants defined in [Titanium.UI](https://titaniumsdk.com/docs/sdk/14.0/Titanium.UI). |
| orientation | Number | — | both | Current orientation of the window. |
| rightNavButton | Ti.UI.View | — | ios | View to show in the right nav bar area. |
| rightNavButtons | Array<Titanium.UI.View> | — | ios | An Array of views to show in the right nav bar area. |
| reservedRegions | Array<ReservedRegion> | — | ios | Read-only system-reserved regions; iPhone/iPad iOS 27.1+, SDK 14.0.0+. |
| safeAreaPadding | Padding | — | both | The padding needed to safely display content without it being overlapped by the screen insets and notches. |
| shadowImage | String | — | ios | Shadow image for the navigation bar, specified as a URL to a local image.. |
| splitActionBar | Boolean | — | android | Boolean value to enable split action bar. |
| statusBarStyle | Number | — | ios | The status bar style associated with this window. |
| statusBarColor | Number | — | android | The color of the status bar (top bar) for this window. |
| navBarColor | Number | — | android | The color of the navigation bar (bottom bar) for this window. |
| sustainedPerformanceMode | Boolean | — | android | Maintain a sustainable level of performance. |
| swipeToClose | Boolean | true | ios | Boolean value indicating if the user should be able to close a window using a swipe gesture. |
| tabBarHidden | Boolean | — | ios | Boolean value indicating if the tab bar should be hidden. |
| theme | String | — | android | Name of the theme to apply to the window. |
| title | String | — | both | Title of the window. |
| titleAttributes | titleAttributesParams | — | both | Title text attributes of the window. |
| titleControl | Ti.UI.View | — | ios | View to show in the title area of the nav bar. |
| titleImage | String | — | ios | Image to show in the title area of the nav bar, specified as a local file path or URL. |
| titlePrompt | String | — | ios | Title prompt for the window. |
| titleid | String | — | both | Key identifying a string from the locale file to use for the window title. |
| titlepromptid | String | — | ios | Key identifying a string from the locale file to use for the window title prompt. |
| toolbar | Array<Titanium.UI.View> | — | ios | Array of button objects to show in the window's toolbar. |
| transitionAnimation | Ti.Proxy | — | ios | Use a transition animation when opening or closing windows in a [Titanium.UI.NavigationWindow](https://titaniumsdk.com/docs/sdk/14.0/Titanium.UI.NavigationWindow) or [Titanium.UI.Tab](https://titaniumsdk.com/docs/sdk/14.0/Titanium.UI.Tab). |
| translucent | Boolean | true on iOS 7 and above, false otherwise. | ios | Boolean value indicating if the nav bar is translucent. |
| windowFlags | Number | — | android | Additional flags to set on the Activity Window. |
| uiFlags | Number | — | android | Additional UI flags to set on the Activity Window. |
| windowSoftInputMode | Number | — | android | Determines whether a window's soft input area (ie software keyboard) is visible as it receives focus and how the window behaves in order to accommodate it while keeping its contents in view. |
| windowPixelFormat | Number | — | android | Set the pixel format for the Activity's Window. |
| activityExitTransition | Number | If not specified uses platform theme transition. | android | The type of transition used when activity is exiting. |
| activityEnterTransition | Number | If not specified uses platform theme transition. | android | The type of transition used when activity is entering. |
| activityReturnTransition | Number | If not specified uses `activityEnterTransition`. | android | The type of transition used when returning from a previously started activity. |
| activityReenterTransition | Number | If not specified uses `activityExitTransition`. | android | The type of transition used when reentering to a previously started activity. |
| activitySharedElementExitTransition | Number | Defaults to Android platform's [move](https://github.com/android/platform_frameworks_base/blob/lollipop-release/core/res/res/transition/move.xml) transition. | android | The type of exit transition used when animating shared elements between two activities. |
| activitySharedElementEnterTransition | Number | Defaults to Android platform's [move](https://github.com/android/platform_frameworks_base/blob/lollipop-release/core/res/res/transition/move.xml) transition. | android | The type of enter transition used when animating shared elements between two activities. |
| activitySharedElementReturnTransition | Number | Defaults to Android platform's [move](https://github.com/android/platform_frameworks_base/blob/lollipop-release/core/res/res/transition/move.xml) transition. | android | The type of return transition used when animating shared elements between two activities. |
| activitySharedElementReenterTransition | Number | Defaults to Android platform's [move](https://github.com/android/platform_frameworks_base/blob/lollipop-release/core/res/res/transition/move.xml) transition. | android | The type of reenter transition used when animating shared elements between two activities. |


### Methods (11)
| Method | Returns | Platform | Description |
|--------|---------|----------|-------------|
| addSharedElement(view, transitionName) | void | android | Adds a common UI element to participate in window transition animation. |
| close(params) | Promise<any> | both | Closes the window. |
| hideNavBar(options) | void | ios | Hides the navigation bar. |
| hideTabBar(—) | void | ios | Hides the tab bar. Must be called before opening the window. |
| open(params) | Promise<any> | both | Opens the window. |
| removeAllSharedElements(—) | void | android | Clears all added shared elements. |
| setToolbar(items, params) | void | ios | Sets the array of items to show in the window's toolbar. |
| showNavBar(options) | void | ios | Makes the navigation bar visible. |
| showTabBar(—) | void | ios | Shows the tab bar. Must be called before opening the window. |
| showToolbar(options) | void | ios | Makes the bottom toolbar visible. |
| hideToolbar(options) | void | ios | Makes the bottom toolbar invisible. |

### Events (11)
| Event | Platform | Description |
|-------|----------|-------------|
| focus | both | Fired when the window gains focus. |
| androidback | android | Fired when the back button is pressed by the user. |
| androidcamera | android | Fired when the Camera button is released. |
| androidfocus | android | Fired when the Camera button is half-pressed then released. |
| androidsearch | android | Fired when the Search button is released. |
| androidvoldown | android | Fired when the volume down button is released. |
| androidvolup | android | Fired when the volume up button is released. |
| blur | both | Fired when the window loses focus. |
| close | both | Fired when the window is closed. |
| open | both | Fired when the window is opened. |
| reservedregionschange | ios | Reserved regions changed after layout; iPhone/iPad SDK 14.0.0+. |

### Community-Discovered Patterns

#### Large title with ScrollView

When using `largeTitleEnabled` with a ScrollView inside NavigationWindow, three properties must be configured together on the Window:

| Property | Required Value | Role |
|----------|----------------|------|
| `largeTitleEnabled` | `true` | Displays title in large format, collapses on scroll |
| `extendEdges` | `[Ti.UI.EXTEND_EDGE_ALL]` | Content extends behind bars (blur/translucent effect) |
| `autoAdjustScrollViewInsets` | `true` | Adjusts ScrollView insets to prevent content overlap |

**Without `autoAdjustScrollViewInsets`**, setting `extendEdges` causes ScrollView content to render behind the navigation bar. **Without `extendEdges`**, the large title renders with a visible delay (empty nav bar gap, then title draws).

Use `largeTitleDisplayMode` to control collapse behavior:
- `Ti.UI.iOS.LARGE_TITLE_DISPLAY_MODE_AUTOMATIC` (default) — inherits from previous window in the navigation stack; collapses on scroll
- `Ti.UI.iOS.LARGE_TITLE_DISPLAY_MODE_ALWAYS` — title stays large
- `Ti.UI.iOS.LARGE_TITLE_DISPLAY_MODE_NEVER` — always standard size

This applies to Windows inside both standalone NavigationWindow and TabGroup (which wraps each Tab in an implicit NavigationWindow on iOS).

### Related Types

#### ReservedRegion
> System-reserved region returned by `Window.reservedRegions` and `reservedregionschange.regions`.

| Property | Type | Description |
|----------|------|-------------|
| kind | String | `division` for the fold, `occlusion` for the inner camera. |
| active | Boolean | Whether it currently applies; division is active only while partially folded, occlusion only while the camera is in use. |
| rect | Dimension | Rectangle in window coordinates, already including `margins`. |
| margins | Padding | Interactive-content margins included in `rect`. |

#### AnimatedOptions
> A JavaScript object holding an `animated` property. Used for many UI methods as a means of specifying some transition should be animated.

| Property | Type | Platform | Description |
|----------|------|----------|-------------|
| animated | Boolean | both | If `true`, animate a transition for the method/value change. Note that for most uses cases the default is assumed to be `false`. The exceptions tend to be [Titanium.UI.Window](https://titaniumsdk.com/docs/sdk/14.0/Titanium.UI.Window) methods. |

#### closeWindowParams
> Dictionary of options for the <Titanium.UI.Window.close> method.

| Property | Type | Platform | Description |
|----------|------|----------|-------------|
| animated | Boolean | both | Determines whether to use an animated effect when the window is closed. Defaults to `true` on Android, `false` on iOS. |
| animationDuration | Number | ios | duration of the animation in milliseconds |
| animationStyle | Number | ios | Transition type to use during a transition animation. |
| activityEnterAnimation | Number | android | Animation resource to use for the incoming activity. |
| activityExitAnimation | Number | android | Animation resource to use for the outgoing activity. |

#### Padding
> Dictionary object of parameters for the padding/insets applied to all kinds of views.

| Property | Type | Platform | Description |
|----------|------|----------|-------------|
| left | Number | both | Left padding/inset |
| right | Number | both | Right padding/inset |
| top | Number | both | Top padding/inset |
| bottom | Number | both | Bottom padding/inset |

#### shadowDict
> Dictionary describing the shadow effect for text.

| Property | Type | Platform | Description |
|----------|------|----------|-------------|
| blurRadius | Number | both | Specifies the blur radius of the shadow. |
| color | String \| Ti.UI.Color | both | Color name or hex triplet specifying the color of the shadow. |
| offset | Size | both | [Size](https://titaniumsdk.com/docs/sdk/14.0/Size) with the properties `width` and `height` used as the horizontal and vertical offset of the shadow, respectively. |

#### titleAttributesParams
> Dictionary of options for the <Titanium.UI.Window.titleAttributes> property.

| Property | Type | Platform | Description |
|----------|------|----------|-------------|
| color | String \| Ti.UI.Color | both | Color of the window title, as a color name or hex triplet. |
| font | Font | ios | Font to use for the window title. |
| shadow | shadowDict | ios | Shadow color and offset for the window title. |

#### windowToolbarParam
> Dictionary of options for the <Titanium.UI.Window.setToolbar> method.

| Property | Type | Platform | Description |
|----------|------|----------|-------------|
| translucent | Boolean | both | Defines if the toolbar is translucent. |
| animated | Boolean | both | Defines if the toolbar appearance is animated. |
| barColor | String \| Ti.UI.Color | both | Background color for the toolbar, as a color name or hex triplet. |
| tintColor | String \| Ti.UI.Color | both | The tintColor to apply to the tool bar. |

Also referenced by this API, documented elsewhere: `Dictionary`, [Font](api-ui-lists.md#font), [openWindowParams](#openwindowparams).

---

## Ti.UI.NavigationWindow
> [Titanium.UI.NavigationWindow](https://titaniumsdk.com/docs/sdk/14.0/Titanium.UI.NavigationWindow) · [14.0.1 JSON](https://github.com/tidev/titaniumsdk.com/blob/ba46bba44b3c9037849bdba3d1134d30cb22be3d/registry/sdk/_pool/507f4c80f4e2a7ad.json)

> A `NavigationWindow` implements a specialized view that manages the navigation of hierarchical content.
> Extends Ti.UI.Window
> Platforms: both

You create a `NavigationWindow` with the <Titanium.UI.createNavigationWindow> factory method or a `<NavigationWindow>` Alloy element.

All `NavigationWindow` objects must have at least one root window that cannot be removed. When creating a `NavigationWindow` with the factory method, you must set its `window` property to the root level window. Equivalently, in an Alloy application, insert a `<Window>` element as a child of the `<NavigationWindow>` element. See examples below.

This object is not meant to be added to other windows. However, it can be used within a <Titanium.UI.iOS.SplitWindow>.

### Properties (unique: 2/121)
| Property | Type | Default | Platform | Description |
|----------|------|---------|----------|-------------|
| window | Ti.UI.Window | — | both | Window to add to this navigation window. |
| interactiveDismissModeEnabled | Boolean | false | ios | A boolean indicating whether or not child windows of this navigation window should have the ability to be swipe-to-closed over the full width of it's window or not. |


### Methods (3)
| Method | Returns | Platform | Description |
|--------|---------|----------|-------------|
| closeWindow(window, options) | void | both | Closes a window and removes it from the navigation window. |
| openWindow(window, options) | void | both | Opens a window within the navigation window. |
| popToRootWindow(options) | void | both | Closes all windows that are currently opened inside the navigation window. |


### Related Types

#### AnimatedOptions
> A JavaScript object holding an `animated` property. Used for many UI methods as a means of specifying some transition should be animated.

| Property | Type | Description |
|----------|------|-------------|
| animated | Boolean | If `true`, animate a transition for the method/value change. Note that for most uses cases the default is assumed to be `false`. The exceptions tend to be [Titanium.UI.Window](https://titaniumsdk.com/docs/sdk/14.0/Titanium.UI.Window) methods. |

#### Dictionary
> Plain JavaScript object.

---

## Ti.UI.TabGroup
> [Titanium.UI.TabGroup](https://titaniumsdk.com/docs/sdk/14.0/Titanium.UI.TabGroup) · [14.0.1 JSON](https://github.com/tidev/titaniumsdk.com/blob/ba46bba44b3c9037849bdba3d1134d30cb22be3d/registry/sdk/_pool/cdde1ab353bfd54f.json)

> A tabbed group of windows.
> Extends Ti.UI.Window
> Platforms: both

| Android | iOS |
| ------- | --- |
| [Android API reference](https://titaniumsdk.com/docs/sdk/14.0/Titanium.UI.TabGroup) |  |

A tab group can contain one or more [Tab](https://titaniumsdk.com/docs/sdk/14.0/Titanium.UI.Tab) objects, each of which has an associated tab control that is used to bring it into focus.

Use the <Titanium.UI.createTabGroup> method or **`<TabGroup>`** Alloy element to create a tab group that, in turn, contains one or more `<Tab>` elements.

You can add tabs to the group using [addTab](https://titaniumsdk.com/docs/sdk/14.0/Titanium.UI.TabGroup), and programmatically switch to a specific tab using [setActiveTab](https://titaniumsdk.com/docs/sdk/14.0/Titanium.UI.TabGroup).

### Platform Implementation Notes


14.0 overview, setup, examples and version restrictions: [official Titanium.UI.TabGroup API](https://titaniumsdk.com/docs/sdk/14.0/Titanium.UI.TabGroup).

`lazyLoadingEnabled` is creation-only on iPhone/iPad/macOS, documented since SDK 13.3.0. `true` opens a tab's root Window when that tab is first shown; `false` opens all tab roots during initialization. **The released SDK 14.0.1 default remains `false`.** The YAML's sentence promising a default switch to `true` in 14.0.0.GA is stale; both its `default: false` and the [tagged native initializer/getter](https://github.com/tidev/titanium-sdk/blob/14_0_1_GA/iphone/Classes/TiUITabGroupProxy.m#L42) agree on `false`. Set the option explicitly when lifecycle timing matters.

For Android floating bottom navigation, set `paddingLeft`, `paddingRight` or `paddingBottom`. Since SDK 14.0.0, set a single `borderRadius` at creation (default `17dp`); it is clamped to half the tab bar's height and has no effect without one of those paddings. Use `tabsBackgroundColor` for its background. A custom `titanium_rounded_corners.xml` is no longer needed for this configuration.

The TabGroup YAML lists `open()` and `close()` without arguments or return metadata. The native implementation also supports optional Window parameters and returns promises. See [Android TabGroup](https://github.com/tidev/titanium-sdk/blob/14_0_1_GA/android/modules/ui/src/java/ti/modules/titanium/ui/TabGroupProxy.java#L113-L122), [Android Window](https://github.com/tidev/titanium-sdk/blob/14_0_1_GA/android/titanium/src/java/org/appcelerator/titanium/proxy/TiWindowProxy.java#L115-L180) and [iOS Window](https://github.com/tidev/titanium-sdk/blob/14_0_1_GA/iphone/TitaniumKit/TitaniumKit/Sources/API/TiWindowProxy.m#L246-L330).

### Properties (unique: 45/142)
| Property | Type | Default | Platform | Description |
|----------|------|---------|----------|-------------|
| navBarHidden | Boolean | false | android | Set at creation since SDK 14.0.0 to hide the action bar before the first frame. Hiding it on open can cause a flash. |
| tintColor | String | — | both | The tintColor to apply to tabs. |
| activity | Ti.Android.Activity | — | android | Reference to the Android Activity object associated with this tab group. |
| barColor | String \| Ti.UI.Color | — | both | Default navigation bar color (typically for the **More** tab), as a color name or hex triplet. |
| exitOnClose | Boolean | True if tab group is opened on top of the root activity. False otherwise. | android | Boolean value indicating if the application should exit when closing the tab group, whether via Android back button or the [close](https://titaniumsdk.com/docs/sdk/14.0/Titanium.UI.TabGroup) method. |
| navTintColor | String \| Ti.UI.Color | — | ios | The tintColor to apply to the navigation bar (typically for the **More** tab). |
| shadowImage | String | — | ios | Image of the shadow placed between the tab group and the content area. |
| statusBarColor | Number | — | android | The color of the status bar (top bar) for this window. |
| title | String | — | android | Title for this tabGroup. |
| titleAttributes | titleAttributesParams | — | ios | Title text attributes of the window to be applied on the **More** tab. |
| translucent | Boolean | true on iOS 7 and above, false otherwise. | ios | Boolean value indicating if the nav bar (typically for the **More** tab), is translucent. |
| windowSoftInputMode | Number | — | android | Determines how the tab group is treated when a soft input method (such as a virtual keyboard) is displayed. |
| activeTab | Number \| Ti.UI.Tab | — | both | Active tab. |
| allowUserCustomization | Boolean | true | ios | Allow the user to reorder tabs in the tab group using the **Edit** button on the **More** tab. |
| autoTabTitle | Boolean | false | android | If set to `true` it will automatically set the actionbar title to the current tabs window title. |
| bottomAccessoryView | Ti.UI.View | — | ios | View shown as a bottom accessory attached to the tab group. |
| minimizeBehavior | Number | — | ios | Defines the minimize behavior for the tab group, if it is supported. |
| enabled | Number | true | both | Enables or disables the menu in a BottomNavigation. If disabled you can't change to a different tab. |
| paddingLeft | Number \| String | — | android | Left padding of bottom navigation |
| paddingRight | Number \| String | — | android | Right padding of bottom navigation |
| paddingBottom | Number \| String | — | android | Bottom padding of bottom navigation |
| titleColor | String \| Ti.UI.Color | — | both | Defines the color of the title of tab when it's inactive. |
| activeTitleColor | String \| Ti.UI.Color | — | both | Defines the color of the title of tab when it's active. |
| editButtonTitle | String | — | ios | Title for the edit button on the **More** tab. |
| forceBottomPosition | Boolean | false | ios | Force tab bar to bottom position. |
| lazyLoadingEnabled | Boolean | false | ios | Creation-only: open each tab root only when selected if enabled. |
| swipeable | Boolean | true | android | Boolean value indicating if tab navigation can be done by swipes, in addition to tab clicks. |
| smoothScrollOnTabClick | Boolean | true | android | Boolean value indicating if changing pages by tab clicks is animated. |
| tabs | Array<Titanium.UI.Tab> | — | both | Tabs managed by the tab group. |
| shiftMode | Number | 1 | android | Determines whether the [TABS_STYLE_BOTTOM_NAVIGATION](https://titaniumsdk.com/docs/sdk/14.0/Titanium.UI.Android) uses shiftMode. |
| style | Number | — | android | Property defining which style for the TabGroup to be used. |
| tabsBackgroundColor | String \| Ti.UI.Color | — | both | Default background color for inactive tabs, as a color name or hex triplet. |
| tabMode | Number | — | android | Property defining which tabMode is used for the TabGroup. |
| tabsTintColor | String \| Ti.UI.Color | — | ios | The tintColor to apply to the tabs. |
| tabsTranslucent | Boolean | true | ios | A Boolean value that indicates whether the tab group is translucent. |
| flags | Number | — | android | Additional flags to set on the TabGroup. |
| activeTintColor | String | — | both | The activeTintColor to apply to tabs. |
| tabsBackgroundImage | String | — | ios | Default background image for tabs. |
| unselectedItemTintColor | String \| Ti.UI.Color | — | ios | Unselected items in this tab group will be tinted with this color. Setting this value to null indicates that the tab group should use its default value instead. |
| activeTabIconTint | String \| Ti.UI.Color | — | ios | Color applied to active tabs icons, as a color name or hex triplet, where the tab's activeIcon was not defined. |
| tabsBackgroundSelectedColor | String | — | android | Default background selected color for tabs, as a color name or hex triplet. |
| activeTabBackgroundImage | String | — | ios | Default background image for the active tab. |
| tabBarVisible | Boolean | true | both | Programmatically shows / hides the bottom tab group of the tab group. |
| interactiveDismissModeEnabled | Boolean | false | ios | A boolean indicating whether or not child windows of this tab group should have the ability to be swipe-to-closed over the full width of it's window or not. |
| experimental | Boolean | false | android | Only used for a BottomNavigation setup. If set to `true` it will use an optimized BottomNavigation setup with fixes for Material 3 layouts and new properties: `indicatorColor` and `iconFamily`. The new BottomNavigation will only load the active Activity and doesn't support `swipeable`. |


### Methods (10)
| Method | Returns | Platform | Description |
|--------|---------|----------|-------------|
| close(params) | Promise<any> | both | Closes the tab group and removes it from the UI. |
| hideTabBar(—) | void | both | Hides the tab group with animation. |
| open(params) | Promise<any> | both | Opens the tab group and makes it visible. |
| showTabBar(—) | void | both | Shows the tab group with animation. |
| addTab(tab) | void | both | Adds a tab to the tab group. |
| disableTabNavigation(params) | void | android | Disable (or re-enable) tab navigation. If tab navigation is disabled, the tabs are hidden and the last selected tab window is shown. |
| getActiveTab(—) | Ti.UI.Tab | both | Gets the currently-active tab. |
| removeTab(tab) | void | ios | Removes a tab from the tab group. |
| setActiveTab(indexOrObject) | void | both | Selects the currently active tab in a tab group. |
| getTabs(—) | Array<Titanium.UI.Tab> | both | Gets all tabs that are managed by the tab group. |

### Events (10)
| Event | Platform | Description |
|-------|----------|-------------|
| focus | both | Fired when this tab group gains focus. On Android, fired when a tab in this tab group gains focus. |
| androidback | android | Fired when the back button is pressed by the user. |
| androidcamera | android | Fired when the Camera button is released. |
| androidfocus | android | Fired when the Camera button is half-pressed then released. |
| androidsearch | android | Fired when the Search button is released. |
| androidvoldown | android | Fired when the volume down button is released. |
| androidvolup | android | Fired when the volume up button is released. |
| blur | both | Fired when this tab group loses focus. On Android, fired when a tab in this tab group loses focus. |
| close | both | Fired when the tab group is closed. |
| open | both | Fired when the tab group is opened. |

### Related Types

#### closeWindowParams
> Dictionary of options for the <Titanium.UI.Window.close> method.

| Property | Type | Platform | Description |
|----------|------|----------|-------------|
| animated | Boolean | both | Determines whether to use an animated effect when the window is closed. Defaults to `true` on Android, `false` on iOS. |
| animationDuration | Number | ios | duration of the animation in milliseconds |
| animationStyle | Number | ios | Transition type to use during a transition animation. |
| activityEnterAnimation | Number | android | Animation resource to use for the incoming activity. |
| activityExitAnimation | Number | android | Animation resource to use for the outgoing activity. |

#### disableTabOptions
> Dictionary of options for the <Titanium.UI.TabGroup.disableTabNavigation> method.

| Property | Type | Platform | Description |
|----------|------|----------|-------------|
| animated | Boolean | both | Determines whether to use an animated effect to hide/show the navigation bar. |
| enabled | Boolean | both | Show or hide the navigation bar. |

#### openWindowParams
> Dictionary of options for the <Titanium.UI.Window.open> method.

| Property | Type | Platform | Description |
|----------|------|----------|-------------|
| animated | Boolean | both | Determines whether to use an animated effect when the window is shown. |
| bottom | Number \| String | both | Window's bottom position, in platform-specific units. |
| fullscreen | Boolean | both | Determines if the window is fullscreen. |
| height | Number \| String | both | Window's height, in platform-specific units. |
| left | Number \| String | both | Window's left position, in platform-specific units. |
| modal | Boolean | both | Determines whether to open the window modal in front of other windows. |
| forceModal | Boolean | ios | Indicates whether the window enforces modal behaviour. |
| modalStyle | Number | ios | Presentation style of this modal window. |
| modalTransitionStyle | Number | ios | Transition style of this modal window. |
| navBarHidden | Boolean | both | For modal windows, hides the nav bar (`true`) or shows the nav bar (`false`). |
| right | Number \| String | both | Window's right position, in platform-specific units. |
| top | Number \| String | both | Window's top position, in platform-specific units. |
| transition | Number | ios | Transition style of this non-modal window. |
| width | Number \| String | both | Window's width, in platform-specific units. |
| activityEnterAnimation | Number | android | Animation resource to run on the activity being opened. |
| activityExitAnimation | Number | android | Animation resource to run on the activity that is being put in background as a window is being opened above it. |

Also referenced by this API, documented elsewhere: `Dictionary`, [Font](api-ui-lists.md#font), [shadowDict](#shadowdict), [titleAttributesParams](#titleattributesparams).

---

## Ti.UI.Tab
> [Titanium.UI.Tab](https://titaniumsdk.com/docs/sdk/14.0/Titanium.UI.Tab) · [14.0.1 JSON](https://github.com/tidev/titaniumsdk.com/blob/ba46bba44b3c9037849bdba3d1134d30cb22be3d/registry/sdk/_pool/98f842282a9e628c.json)

> A tab instance for a [TabGroup](https://titaniumsdk.com/docs/sdk/14.0/Titanium.UI.TabGroup).
> Extends Ti.UI.View
> Platforms: both

A `TabGroup` tab instance. Each tab includes a button and one or more windows, which holds the "contents" of the tab. Users can select a tab by clicking on the tab button.

Use the <Titanium.UI.createTab> method or **`<Tab>`** Alloy element to create a tab.

Use [TabGroup.setActiveTab](https://titaniumsdk.com/docs/sdk/14.0/Titanium.UI.TabGroup) to switch between tabs in a tab group.

The behavior of tabs and tab groups follows the platform's native navigation style, which varies significantly between platforms.

### iOS Platform Implementation Notes

On iOS, the tab maintains a stack of windows. Windows on top of the stack can partially or totally obscure windows lower in the stack.  Calling

14.0 overview, setup, examples and version restrictions: [official Titanium.UI.Tab API](https://titaniumsdk.com/docs/sdk/14.0/Titanium.UI.Tab).

### Properties (unique: 20/58)
| Property | Type | Default | Platform | Description |
|----------|------|---------|----------|-------------|
| backgroundColor | String \| Ti.UI.Color | — | android | Sets the color of the tab when it is inactive. |
| backgroundFocusedColor | String | — | android | Sets the color of the tab when it is focused. |
| tintColor | String | — | both | Defines the color of the tab icon. |
| active | Boolean | — | ios | `true` if this tab is active, `false` if it is not. |
| activeIcon | String | — | ios | Icon URL for this tab when active. |
| badge | String | — | both | Badge value for this tab. `null` indicates no badge. |
| badgeColor | String \| Ti.UI.Color | — | both | If this item displays a badge, this color will be used for the badge's background. If set to null, the default background color will be used instead. |
| badgeBackgroundColor | String \| Ti.UI.Color | — | both | If this item displays a badge, this color will be used for the badge's background. If set to null, the default background color will be used instead. |
| badgeTextColor | String \| Ti.UI.Color | — | android | Set the text color of the badge. |
| icon | String | — | both | Icon URL for this tab. |
| iconFamily | String | — | android | Specifies the font family or specific font to use. |
| iconInsets | TabIconInsets | All insets are zero. | ios | The icon inset or outset for each edge. |
| iconIsMask | Boolean | true | ios | Defines if the icon property of the tab must be used as a mask. |
| activeIconIsMask | Boolean | true | ios | Defines if the active icon property of the tab must be used as a mask. |
| activeTintColor | String | — | both | Defines the color of the tab icon when it is active. |
| title | String | — | both | Title for this tab. |
| titleid | String | — | both | Key identifying a string from the locale file to use for the tab title. Only one of `title` or `titleid` should be specified. |
| titleColor | String \| Ti.UI.Color | — | both | Defines the color of the title of tab when it's inactive. |
| activeTitleColor | String \| Ti.UI.Color | — | both | Defines the color of the title of tab when it's active. |
| window | Ti.UI.Window | — | both | Root-level tab window. All tabs must have at least one root-level tab window. |


### Methods (4)
| Method | Returns | Platform | Description |
|--------|---------|----------|-------------|
| open(window, options) | void | both | Opens a new window. |
| close(window, options) | void | both | Closes the top-level window for this tab. |
| setWindow(window) | void | both | Sets the root window that appears in the tab. |
| popToRootWindow(options) | void | both | Closes all windows that are currently opened inside the tab. |

### Events (3)
| Event | Platform | Description |
|-------|----------|-------------|
| click | android | Fired when this tab is clicked in the tab group. |
| unselected | both | Fired when the tab is no longer selected. |
| selected | both | Fired when the tab is selected. |

### Related Types

#### AnimatedOptions
> A JavaScript object holding an `animated` property. Used for many UI methods as a means of specifying some transition should be animated.

| Property | Type | Description |
|----------|------|-------------|
| animated | Boolean | If `true`, animate a transition for the method/value change. Note that for most uses cases the default is assumed to be `false`. The exceptions tend to be [Titanium.UI.Window](https://titaniumsdk.com/docs/sdk/14.0/Titanium.UI.Window) methods. |

#### TabIconInsets
> Dictionary to specify edge insets for <Titanium.UI.Tab.iconInsets>. Difference from typical <Padding> is that `right` and `bottom` are ignored and calculated internally from `top`/`left` values.

| Property | Type | Description |
|----------|------|-------------|
| left | Number | Left inset. |
| top | Number | Top inset. |

#### openWindowParams
> Dictionary of options for the <Titanium.UI.Window.open> method.

| Property | Type | Description |
|----------|------|-------------|
| animated | Boolean | Determines whether to use an animated effect when the window is shown. |
| bottom | Number \| String | Window's bottom position, in platform-specific units. |
| fullscreen | Boolean | Determines if the window is fullscreen. |
| height | Number \| String | Window's height, in platform-specific units. |
| left | Number \| String | Window's left position, in platform-specific units. |
| modal | Boolean | Determines whether to open the window modal in front of other windows. |
| forceModal | Boolean | Indicates whether the window enforces modal behaviour. |
| modalStyle | Number | Presentation style of this modal window. |
| modalTransitionStyle | Number | Transition style of this modal window. |
| navBarHidden | Boolean | For modal windows, hides the nav bar (`true`) or shows the nav bar (`false`). |
| right | Number \| String | Window's right position, in platform-specific units. |
| top | Number \| String | Window's top position, in platform-specific units. |
| transition | Number | Transition style of this non-modal window. |
| width | Number \| String | Window's width, in platform-specific units. |
| activityEnterAnimation | Number | Animation resource to run on the activity being opened. |
| activityExitAnimation | Number | Animation resource to run on the activity that is being put in background as a window is being opened above it. |

---

## Ti.UI.AlertDialog
> [Titanium.UI.AlertDialog](https://titaniumsdk.com/docs/sdk/14.0/Titanium.UI.AlertDialog) · [14.0.1 JSON](https://github.com/tidev/titaniumsdk.com/blob/ba46bba44b3c9037849bdba3d1134d30cb22be3d/registry/sdk/_pool/e24eca96c2ebfc39.json)

> An alert dialog is a modal view that includes an optional title, a message and buttons, positioned in the middle of the display.
> Extends Ti.UI.View
> Platforms: both

| Android | iOS |
| ------- | --- |
| [Android API reference](https://titaniumsdk.com/docs/sdk/14.0/Titanium.UI.AlertDialog) | [iOS API reference](https://titaniumsdk.com/docs/sdk/14.0/Titanium.UI.AlertDialog) |

An alert dialog is created using <Titanium.UI.createAlertDialog> or **`<AlertDialog>`** Alloy element.

Although this dialog always appears in the middle of the display (not touching the edges), other aspects of its aesthetics and the way the user interacts with it are different for each platform, as described below.

### Android

On Android, the default alert dialog displays text information, via a title and message, without any buttons. As the user can use the system hardware `back` button to dismiss it, a button is optional.

14.0 overview, setup, examples and version restrictions: [official Titanium.UI.AlertDialog API](https://titaniumsdk.com/docs/sdk/14.0/Titanium.UI.AlertDialog).

Without `window`, an alert uses the foreground/key scene. Assign a specific Window before `show()` to present the alert in that window's scene even when another scene is foreground, including simultaneously visible iPadOS scenes. This property is declared for iPhone/iPad, not Mac Catalyst.

### Properties (unique: 37/62)
| Property | Type | Default | Platform | Description |
|----------|------|---------|----------|-------------|
| tintColor | String \| Ti.UI.Color | — | ios | The tint-color of the dialog. |
| androidView | Ti.UI.View | — | android | View to load inside the message area, to create a custom layout. |
| buttonNames | Array<String> | No buttons (Android), Single "OK" button (iOS) | both | Name of each button to create. |
| cancel | Number | undefined (Android), -1 (iOS) | both | Index to define the cancel button. |
| buttonClickRequired | Boolean | false on Android | android | Setting this to true requires the end-user to click a dialog button to close the dialog. |
| canceledOnTouchOutside | Boolean | true on Android | android | When this is set to `true`, the dialog is canceled when touched outside the window's bounds. |
| destructive | Number | -1 | ios | Index to define the destructive button. |
| hintText | String | — | ios | Hint text of the text field inside the dialog. |
| hinttextid | String | — | ios | Key identifying a string from the locale file to use for the [hintText](https://titaniumsdk.com/docs/sdk/14.0/Titanium.UI.AlertDialog) property. |
| keyboardType | Number | <Titanium.UI.KEYBOARD_TYPE_DEFAULT> | ios | Keyboard type to display when this text field inside the dialog is focused. |
| keyboardAppearance | Number | <Titanium.UI.KEYBOARD_APPEARANCE_DEFAULT> | ios | Keyboard appearance to be displayed when the text field inside the dialog is focused. |
| loginPlaceholder | String | — | ios | Placeholder of the login text field inside the dialog. |
| loginHintText | String | — | ios | Hint text of the login text field inside the dialog. |
| loginhinttextid | String | — | ios | Key identifying a string from the locale file to use for the [loginHintText](https://titaniumsdk.com/docs/sdk/14.0/Titanium.UI.AlertDialog) property. |
| loginReturnKeyType | Number | <Titanium.UI.RETURNKEY_NEXT> | both | Specifies the text to display on the keyboard `Return` key when this field is focused. |
| loginValue | String | — | ios | Value of the login text field inside the dialog. |
| loginKeyboardType | Number | <Titanium.UI.KEYBOARD_DEFAULT> | both | Keyboard type to display when this text field inside the dialog is focused. |
| message | String | — | both | Dialog message. |
| messageid | String | — | both | Key identifying a string in the locale file to use for the message text. |
| ok | String | — | both | Text for the `OK` button. |
| okid | String | — | ios | Key identifying a string in the locale file to use for the `ok` text. |
| passwordPlaceholder | String | — | ios | Placeholder of the password text field inside the dialog. |
| passwordHintText | String | — | ios | Hint text of the password text field inside the dialog. |
| passwordhinttextid | String | — | ios | Key identifying a string from the locale file to use for the [passwordHintText](https://titaniumsdk.com/docs/sdk/14.0/Titanium.UI.AlertDialog) property. |
| passwordReturnKeyType | Number | <Titanium.UI.RETURNKEY_DONE> | both | Specifies the text to display on the keyboard `Return` key when this field is focused. |
| passwordValue | String | — | ios | Value of the password text field inside the dialog. |
| passwordKeyboardType | Number | <Titanium.UI.KEYBOARD_DEFAULT> | both | Keyboard type to display when this text field inside the dialog is focused. |
| placeholder | String | — | ios | Placeholder of the text field inside the dialog. |
| persistent | Boolean | false on iOS, true on Android | both | Boolean value indicating if the alert dialog should only be cancelled by user gesture or by hide method. |
| preferred | Number | -1 | ios | Index to define the preferred button. |
| returnKeyType | Number | <Titanium.UI.RETURNKEY_DEFAULT> | ios | Specifies the text to display on the keyboard `Return` key when this field is focused. |
| style | Number | <Titanium.UI.iOS.AlertDialogStyle.DEFAULT> | ios | The style for the alert dialog. |
| severity | Number | <Titanium.UI.iOS.ALERT_SEVERITY_DEFAULT> | ios | Indicates the severity of the alert in apps built with Mac Catalyst. |
| title | String | — | both | Title of the dialog. |
| titleid | String | — | both | Key identifying a string in the locale file to use for the title text. |
| value | String | — | ios | Value of the text field inside the dialog. |
| window | Ti.UI.Window | — | ios | Present in this Window's scene; iPhone/iPad, SDK 14.0.0+, iOS 13+. |


The Android implementation can forward an options argument. The 14.0.1 API contract specifies no options, so use the no-argument calls below for portable behavior.

### Methods (2)
| Method | Returns | Platform | Description |
|--------|---------|----------|-------------|
| hide(—) | void | both | Hides this dialog. |
| show(—) | void | both | Shows this dialog. |

### Events (1)
| Event | Platform | Description |
|-------|----------|-------------|
| click | both | Fired when a button in the dialog is clicked. |

### Related Types

#### AnimatedOptions
> A JavaScript object holding an `animated` property. Used for many UI methods as a means of specifying some transition should be animated.

| Property | Type | Description |
|----------|------|-------------|
| animated | Boolean | If `true`, animate a transition for the method/value change. Note that for most uses cases the default is assumed to be `false`. The exceptions tend to be [Titanium.UI.Window](https://titaniumsdk.com/docs/sdk/14.0/Titanium.UI.Window) methods. |

---

## Ti.UI.OptionDialog
> [Titanium.UI.OptionDialog](https://titaniumsdk.com/docs/sdk/14.0/Titanium.UI.OptionDialog) · [14.0.1 JSON](https://github.com/tidev/titaniumsdk.com/blob/ba46bba44b3c9037849bdba3d1134d30cb22be3d/registry/sdk/_pool/9242bcd0b5e45dc4.json)

> An option dialog is a modal view that includes a message and one or more option items positioned in the middle of the display on Android and at the bottom edge on iOS. On Android, buttons may be added below the options.
> Extends Ti.UI.View
> Platforms: both

| Android | iPhone | iPad |
| ------- | ------ | ---- |
| [Android API reference](https://titaniumsdk.com/docs/sdk/14.0/Titanium.UI.OptionDialog) | [iPhone API reference](https://titaniumsdk.com/docs/sdk/14.0/Titanium.UI.OptionDialog) | [iPad API reference](https://titaniumsdk.com/docs/sdk/14.0/Titanium.UI.OptionDialog) |

An option dialog is created using <Titanium.UI.createOptionDialog> or Alloy `<OptionDialog>` element. See Examples below for usage.

This dialog is presented differently on each platform, as described below.

### Android

On Android, the dialog is shown in the middle of the display (not touching the edges), with the option items represented in a picker. The previously-selected, or default, item can be set on creation.


14.0 overview, setup, examples and version restrictions: [official Titanium.UI.OptionDialog API](https://titaniumsdk.com/docs/sdk/14.0/Titanium.UI.OptionDialog).

### Properties (unique: 10/36)
| Property | Type | Default | Platform | Description |
|----------|------|---------|----------|-------------|
| androidView | Ti.UI.View | — | android | View to load inside the message area, to create a custom layout. |
| buttonNames | Array<String> | — | android | List of button names. |
| cancel | Number | undefined (Android), -1 (iOS) | both | Index to define the cancel option. |
| destructive | Number | -1 | ios | Index to define the destructive option, indicated by a visual cue when rendered. |
| options | Array<String> | — | both | List of option names to display in the dialog. |
| opaquebackground | Boolean | false | ios | Boolean value indicating if the option dialog should have an opaque background. |
| persistent | Boolean | true | both | Boolean value indicating if the option dialog should only be cancelled by user gesture or by hide method. |
| selectedIndex | Number | — | android | Defines the default selected option. Since `8.1.0`, if not defined or -1 it will show a normal list instead of radio buttons. |
| title | String | — | both | Title of the dialog. |
| titleid | String | — | both | Key identifying a string in the locale file to use for the title text. |


### Methods (2)
| Method | Returns | Platform | Description |
|--------|---------|----------|-------------|
| hide(params) | void | both | Hides this dialog. |
| show(params) | void | both | Shows this dialog. |

### Events (1)
| Event | Platform | Description |
|-------|----------|-------------|
| click | both | Fired when an option of this dialog is clicked or, under certain circumstances, when this dialog is dismissed. |

### Related Types

#### hideParams
> Dictionary of options for the <Titanium.UI.OptionDialog.hide> method.

| Property | Type | Description |
|----------|------|-------------|
| animated | Boolean | Determines whether to animate the dialog as it is dismissed. |

#### OptionDialogShowParams
> Optional dictionary for `OptionDialog.show(params?)`, declared for iPad/macOS.

| Property | Type | Description |
|----------|------|-------------|
| animated | Boolean | Optional: animate the dialog as it is shown. |
| view | Ti.UI.View | Required view to which to attach the dialog. |
| rect | Dimension | Optional arrow anchor; x/y `0` selects the top-left of `view`, with width/height `1`. |

---

## Ti.UI.Notification
> [Titanium.UI.Notification](https://titaniumsdk.com/docs/sdk/14.0/Titanium.UI.Notification) · [14.0.1 JSON](https://github.com/tidev/titaniumsdk.com/blob/ba46bba44b3c9037849bdba3d1134d30cb22be3d/registry/sdk/_pool/adf153275c4d2684.json)

> A toast notification.
> Extends Ti.Proxy
> Platforms: android

| Android | iOS |
| ------- | --- |
| [Android API reference](https://titaniumsdk.com/docs/sdk/14.0/Titanium.UI.Notification) |  |

A toast notification is an unobtrusive, pop-up notification that does not block the UI. Use the <Titanium.UI.createNotification> method or **`<Notification>`** Alloy element to create a Toast notification.

On Android, by default, a toast notification appears centered on the bottom half of the screen. On Windows Phone, by default, a toast notification appears over the status bar on the top part of the screen.

### Properties (unique: 7/10)
| Property | Type | Default | Platform | Description |
|----------|------|---------|----------|-------------|
| message | String | — | android | Notification text to display. |
| duration | Number | <Titanium.UI.NOTIFICATION_DURATION_SHORT> | android | Determines how long the notification stays on screen. |
| gravity | Number | — | android | Determines the location at which the notification should appear on the screen. |
| xOffset | Number | 0 | android | X offset from the default position, in pixels. |
| yOffset | Number | 0 | android | Y offset from the default position, in pixels. |
| horizontalMargin | Number | 0 | android | Horizontal placement of the notification, *as a fraction of the screen width*. |
| verticalMargin | Number | 0 | android | Vertical placement of the notification, *as a fraction of the screen height*. |


### Methods (1)
| Method | Returns | Platform | Description |
|--------|---------|----------|-------------|
| show(—) | void | android | Show the notification. |


---

