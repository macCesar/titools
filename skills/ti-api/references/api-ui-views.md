# Ti.UI Core Views API Reference

<!-- TOC-START -->
## Contents

- [Ti.UI.View](#tiuiview)
- [Ti.UI.Label](#tiuilabel)
- [Ti.UI.Button](#tiuibutton)
- [Ti.UI.ImageView](#tiuiimageview)
- [Ti.UI.ScrollView](#tiuiscrollview)
- [Ti.UI.ScrollableView](#tiuiscrollableview)
- [Ti.UI.ActivityIndicator](#tiuiactivityindicator)
- [Ti.UI.ActivityIndicatorStyle](#tiuiactivityindicatorstyle)
- [Ti.UI.ProgressBar](#tiuiprogressbar)
- [Ti.UI.Slider](#tiuislider)
- [Ti.UI.Switch](#tiuiswitch)
- [Ti.UI.MaskedImage](#tiuimaskedimage)
- [Ti.UI.RefreshControl](#tiuirefreshcontrol)

<!-- TOC-END -->

## Ti.UI.View
> [Titanium.UI.View](https://titaniumsdk.com/docs/sdk/14.0/Titanium.UI.View) · [14.0.1 JSON](https://github.com/tidev/titaniumsdk.com/blob/ba46bba44b3c9037849bdba3d1134d30cb22be3d/registry/sdk/_pool/4b50091e90d27583.json)

> An empty drawing surface or container
> Extends Ti.Proxy
> Platforms: both

`borderDashPattern` uses the same units as `borderWidth`: `[4, 2]` draws a 4-unit dash and a 2-unit gap; `[2, 4]` with `borderWidth: 2` draws square dots. Set `null` or `[]` for a solid border. The default is not specified. Clear parallax effects with `view.clearMotionEffects()`; `horizontalMotionEffect`, `verticalMotionEffect` and their cleanup method belong to `Ti.UI.View`.

### Properties (unique: 70/73)
| Property | Type | Platform | Description |
|----------|------|----------|-------------|
| accessibilityHidden | Boolean | both | Whether the view should be "hidden" from (i.e., ignored by) the accessibility service. |
| accessibilityHint | String | both | Briefly describes what performing an action (such as a click) on the view will do. |
| accessibilityLabel | String | both | A succinct label identifying the view for the device's accessibility service. |
| accessibilityValue | String | both | A string describing the value (if any) of the view for the device's accessibility service. |
| accessibilityDisableLongPress | Boolean | android | Boolean value to remove the long press notification for the device's accessibility service. |
| anchorPoint | Point | both | Coordinate of the view about which to pivot an animation. |
| animatedCenter | Point | ios | Current position of the view during an animation. |
| backgroundColor | String \| Ti.UI.Color | both | Background color of the view, as a color name or hex triplet. |
| backgroundDisabledColor | String | android | Disabled background color of the view, as a color name or hex triplet. |
| backgroundDisabledImage | String | android | Disabled background image for the view, specified as a local file path or URL. |
| backgroundFocusedColor | String | android | Focused background color of the view, as a color name or hex triplet. |
| backgroundFocusedImage | String | android | Focused background image for the view, specified as a local file path or URL. |
| backgroundGradient | Gradient | both | A background gradient for the view. |
| backgroundImage | String | both | Background image for the view, specified as a local file path or URL. |
| backgroundRepeat | Boolean | both | Determines whether to tile a background across a view. |
| backgroundLeftCap | Number | ios | Size of the left end cap. |
| backgroundSelectedColor | String \| Ti.UI.Color | both | Selected background color of the view, as a color name or hex triplet. |
| backgroundSelectedImage | String | android | Selected background image URL for the view, specified as a local file path or URL. |
| backgroundTopCap | Number | ios | Size of the top end cap. |
| borderColor | String \| Ti.UI.Color | both | Border color of the view, as a color name or hex triplet. |
| borderDashPattern | Array<Number> | both | Alternating border dash and gap lengths; SDK 14.0.0+. |
| borderRadius | Number \| String \| Array<Number> \| Array<String> | both | Radius for the rounded corners of the view's border. |
| borderWidth | Number | both | Border width of the view. |
| bottom | Number \| String | both | View's bottom position, in platform-specific units. |
| center | Point | both | View's center position, in the parent view's coordinates. |
| children | Array<Titanium.UI.View> | both | Array of this view's child views. |
| clipMode | Number | ios | View's clipping behavior. |
| elevation | Number | android | Base elevation of the view relative to its parent in pixels. |
| filterTouchesWhenObscured | Boolean | android | Discards touch related events if another app's system overlay covers the view. |
| focusable | Boolean | android | Whether view should be focusable while navigating with the trackball. |
| height | Number \| String | both | View height, in platform-specific units. |
| hiddenBehavior | Number | android | Sets the behavior when hiding an object to release or keep the free space |
| horizontalMotionEffect | MinMaxOptions | ios | Adds a horizontal parallax effect to the view |
| id | String | both | View's identifier. |
| left | Number \| String | both | View's left position, in platform-specific units. |
| keepHardwareMode | Boolean | android | A value indicating the render mode of the View |
| layout | String | both | Specifies how the view positions its children. One of: 'composite', 'vertical', or 'horizontal'. |
| opacity | Number | both | Opacity of this view, from 0.0 (transparent) to 1.0 (opaque). Defaults to 1.0 (opaque). |
| overrideCurrentAnimation | Boolean | android | When on, animate call overrides current animation if applicable. |
| pullBackgroundColor | String \| Ti.UI.Color | ios | Background color of the wrapper view when this view is used as either [Titanium.UI.ListView.pullView](https://titaniumsdk.com/docs/sdk/14.0/Titanium.UI.ListView) or [Titanium.UI.TableView.headerPullView](https://titaniumsdk.com/docs/sdk/14.0/Titanium.UI.TableView). Defaults to `undefined`. Results in a light grey background color on the wrapper view. |
| previewContext | Ti.UI.iOS.PreviewContext | ios | The preview context used in the 3D-Touch feature "Peek and Pop". |
| right | Number \| String | both | View's right position, in platform-specific units. |
| rect | DimensionWithAbsolutes | both | The bounding box of the view relative to its parent, in system units. |
| rotation | Number | both | Clockwise 2D rotation of the view in degrees. |
| rotationX | Number | android | Clockwise rotation of the view in degrees (x-axis). |
| rotationY | Number | android | Clockwise rotation of the view in degrees (y-axis). |
| scaleX | Number | android | Scaling of the view in x-axis in pixels. |
| scaleY | Number | android | Scaling of the view in y-axis in pixels. |
| size | Dimension | both | The size of the view in system units. |
| softKeyboardOnFocus | Number | android | Determines keyboard behavior when this view is focused. Defaults to [Titanium.UI.Android.SOFT_KEYBOARD_DEFAULT_ON_FOCUS](https://titaniumsdk.com/docs/sdk/14.0/Titanium.UI.Android). |
| tintColor | String \| Ti.UI.Color | ios | The view's tintColor |
| tooltip | String | both | The default text to display in the control's tooltip. |
| top | Number \| String | both | The view's top position. |
| touchEnabled | Boolean | both | Determines whether view should receive touch events. |
| touchFeedback | Boolean | android | A material design visual construct that provides an instantaneous visual confirmation of touch point. |
| touchFeedbackColor | String | android | Optional touch feedback ripple color. This has no effect unless `touchFeedback` is true. |
| transform | Ti.UI.Matrix2D \| Ti.UI.Matrix3D | both | Transformation matrix to apply to the view. |
| translationX | Number | android | Horizontal location of the view relative to its left position in pixels. |
| translationY | Number | android | Vertical location of the view relative to its top position in pixels. |
| translationZ | Number | android | Depth of the view relative to its elevation in pixels. |
| transitionName | String | android | A name to identify this view in activity transition. |
| verticalMotionEffect | MinMaxOptions | ios | Adds a vertical parallax effect to the view |
| viewShadowRadius | Number \| String | ios | Determines the blur radius used to create the shadow. |
| viewShadowColor | String \| Ti.UI.Color | both | Determines the color of the shadow. |
| viewShadowOffset | Point | ios | Determines the offset for the shadow of the view. |
| visible | Boolean | both | Determines whether the view is visible. |
| width | Number \| String | both | View's width, in platform-specific units. |
| horizontalWrap | Boolean | both | Determines whether the layout has wrapping behavior. |
| zIndex | Number | both | Z-index stack order position, relative to other sibling views. |
| keepScreenOn | Boolean | android | Determines whether to keep the device screen on. |


### Methods (13)
| Method | Returns | Platform | Description |
|--------|---------|----------|-------------|
| add(view) | void | both | Adds a child to this view's hierarchy. |
| animate(animation, callback) | void | both | Animates this view. |
| clearMotionEffects(—) | void | ios | Removes all previously added motion effects. |
| hide(options) | void | both | Hides this view. |
| insertAt(params) | void | both | Inserts a view at the specified position in the [children](https://titaniumsdk.com/docs/sdk/14.0/Titanium.UI.View) array. |
| remove(view) | void | both | Removes a child view from this view's hierarchy. |
| removeAllChildren(—) | void | both | Removes all child views from this view's hierarchy. |
| replaceAt(params) | void | both | Replaces a view at the specified position in the [children](https://titaniumsdk.com/docs/sdk/14.0/Titanium.UI.View) array. |
| show(options) | void | both | Makes this view visible. |
| stopAnimation(—) | void | android | Stops a running animation. |
| toImage(callback, honorScaleFactor) | Ti.Blob | both | Returns an image of the rendered view, as a Blob. |
| convertPointToView(point, destinationView) | Point | both | Translates a point from this view's coordinate system to another view's coordinate system. |
| getViewById(id) | Ti.UI.View | both | Returns the matching view of a given view ID. |

### Events (17)
| Event | Platform | Description |
|-------|----------|-------------|
| click | both | Fired when the device detects a click against the view. |
| dblclick | both | Fired when the device detects a double click against the view. |
| doubletap | both | Fired when the device detects a double tap against the view. |
| focus | android | Fired when the view element gains focus. |
| keypressed | both | Fired when a hardware key is pressed in the view. |
| longclick | android | Fired when the device detects a long click. |
| longpress | both | Fired when the device detects a long press. |
| pinch | both | Fired when the device detects a pinch gesture. |
| postlayout | both | Fired when a layout cycle is finished. |
| rotate | both | Fired when the device detects a two finger rotation. |
| singletap | both | Fired when the device detects a single tap against the view. |
| swipe | both | Fired when the device detects a swipe gesture against the view. |
| touchcancel | both | Fired when a touch event is interrupted by the device. |
| touchend | both | Fired when a touch event is completed. |
| touchmove | both | Fired as soon as the device detects movement of a touch. |
| touchstart | both | Fired as soon as the device detects a touch gesture. |
| twofingertap | both | Fired when the device detects a two-finger tap against the view. |

---

## Ti.UI.Label
> [Titanium.UI.Label](https://titaniumsdk.com/docs/sdk/14.0/Titanium.UI.Label) · [14.0.1 JSON](https://github.com/tidev/titaniumsdk.com/blob/ba46bba44b3c9037849bdba3d1134d30cb22be3d/registry/sdk/_pool/d5dac0d484ba0c59.json)

> A text label, with an optional background image.
> Extends Ti.UI.View
> Platforms: both

`padding` is included in the label's dimensions: `Ti.UI.SIZE` fits text plus padding, while a fixed size leaves a smaller interior for text. For example, `padding: { left: 16, right: 16 }` adds 16 units on each side. On iOS, `backgroundPaddingLeft/Right/Top/Bottom` move only the background image; use `padding` to move text. See [Padding](api-ui-text-input.md#padding) for its four sides.

On Android, `linkColor` applies to both `autoLink` and `AttributedString` links. An attribute with `type: Ti.UI.ATTRIBUTE_LINK` can set `underline: false` to suppress its underline (Android, SDK 14.0.0+; default `true`). The `link` event also fires for `html` links on iOS starting with SDK 14.0.0; on Android, handling it overrides opening the URL in its default application.

### Properties (unique: 33/105)
| Property | Type | Platform | Description |
|----------|------|----------|-------------|
| attributedString | Ti.UI.AttributedString | both | Specify an attributed string for the label. |
| autoLink | Number | android | Automatically convert certain text items in the label to clickable links. |
| autoSize | Boolean | android | Automatically scales the label into its size. |
| backgroundPaddingBottom | Number | ios | Number of pixels to extend the background image past the label on the bottom. |
| backgroundPaddingLeft | Number | ios | Number of pixels to extend the background image past the label on the left. |
| backgroundPaddingRight | Number | ios | Number of pixels to extend the background image past the label on the right. |
| backgroundPaddingTop | Number | ios | Number of pixels to extend the background image past the label on the top. |
| color | String \| Ti.UI.Color | both | Color of the label text, as a color name or hex triplet. |
| linkColor | String \| Ti.UI.Color | android | Color of autoLink and attributed-string links; SDK 14.0.0+. |
| ellipsize | Number | both | Causes words in the text that are longer than the view is wide to be ellipsized instead of broken in the middle. |
| font | Font | both | Font to use for the label text. |
| highlightedColor | String \| Ti.UI.Color | both | Color of the label when in the highlighted state, as a color name or hex triplet. |
| html | String | both | Pass a HTML-based string and it will be formatted accordingly. |
| breakStrategy | Number | android | Break strategy (control over paragraph layout). Check [Android breakStrategy](https://developer.android.com/reference/android/widget/TextView#attr_android:breakStrategy) for more infos. |
| hyphenationFrequency | Number | android | Frequency of automatic hyphenation. Check [Android hyphenationFrequency](https://developer.android.com/reference/android/widget/TextView#attr_android:hyphenationFrequency) for more infos. |
| includeFontPadding | Boolean | android | Includes extra top and bottom padding to make room for accents that go above normal ascent and descent. |
| lines | Number | android | Makes the label be exactly this many lines tall. |
| lineCount | Number | both | Returns the amount of lines the content is actually using. Is equal or lower than `maxLines`. |
| letterSpacing | Number | android | Letter spacing of the [text](https://titaniumsdk.com/docs/sdk/14.0/Titanium.UI.Label) as a float value. |
| lineSpacing | LabelLineSpacing | android | Line spacing of the [text](https://titaniumsdk.com/docs/sdk/14.0/Titanium.UI.Label), as a dictionary with the properties `add` and `multiply`. |
| maxLines | Number | both | Makes the label at most this many lines tall. |
| minimumFontSize | Number | both | Minimum font size when the font is sized based on the contents. |
| padding | Padding | both | Text padding included in the label size; SDK 14.0.0+. |
| shadowColor | String \| Ti.UI.Color | both | Shadow color of the [text](https://titaniumsdk.com/docs/sdk/14.0/Titanium.UI.Label), as a color name or hex triplet. |
| shadowOffset | Point | both | Shadow offset of the [text](https://titaniumsdk.com/docs/sdk/14.0/Titanium.UI.Label), as a dictionary with the properties `x` and `y`. |
| shadowRadius | Number | android | Shadow radius of the [text](https://titaniumsdk.com/docs/sdk/14.0/Titanium.UI.Label). |
| text | String | both | Label text. |
| textTransform | String | both | Property that specifies how to capitalize the text. Can be `lowercase`, `uppercase` or `none` (default) |
| textAlign | String \| Number | both | Text alignment. |
| textid | String | both | Key identifying a string from the locale file to use for the label text. |
| visibleText | String | android | Returns the actual text seen on the screen. If the text is ellipsized it will be different to the normal `text`. |
| wordWrap | Boolean | android | Enable or disable word wrapping in the label. |
| verticalAlign | Number \| String | both | Vertical text alignment, specified using one of the vertical alignment constants from [Titanium.UI](https://titaniumsdk.com/docs/sdk/14.0/Titanium.UI). |



### Events (1)
| Event | Platform | Description |
|-------|----------|-------------|
| link | both | Fired when user interacts with a URL in the Label. |

---

## Ti.UI.Button
> [Titanium.UI.Button](https://titaniumsdk.com/docs/sdk/14.0/Titanium.UI.Button) · [14.0.1 JSON](https://github.com/tidev/titaniumsdk.com/blob/ba46bba44b3c9037849bdba3d1134d30cb22be3d/registry/sdk/_pool/ab403b370a24022e.json)

> A button widget that has four states: normal, disabled, focused and selected.
> Extends Ti.UI.View
> Platforms: both

These two properties apply only when the button is a toolbar item or a window's `leftNavButton`, `rightNavButton`, `leftNavButtons` or `rightNavButtons` item. `visibilityPriority` defaults to `Ti.UI.iOS.BAR_BUTTON_VISIBILITY_PRIORITY_STANDARD`; lower-priority items enter the overflow menu first. `axisBehavior` defaults to `Ti.UI.iOS.BAR_BUTTON_AXIS_BEHAVIOR_AUTOMATIC`; vertical bars require iPhone Duo and an app built with the iOS 27.1 SDK or later. See [bar-item constants](api-ui-ios-namespace.md#sdk-1400-constants) for every value. Both APIs are declared for iPhone/iPad, not Mac Catalyst.

### Properties (unique: 27/92)
| Property | Type | Platform | Description |
|----------|------|----------|-------------|
| backgroundDisabledImage | String | both | Background image for the button in its disabled state, specified as a local file path or URL. |
| backgroundFocusedImage | String | both | Background image for the button in its focused state, specified as a local file path or URL. |
| backgroundImage | String | both | Background image for the button in its normal state, specified as a local file path or URL. |
| backgroundSelectedColor | String \| Ti.UI.Color | both | Selected background color of the view, as a color name or hex triplet. |
| backgroundSelectedImage | String | both | Background image for the button in its selected state, specified as a local file path or URL. |
| tintColor | String | both | Color applied to button's image and title. |
| tooltip | String | both | The default text to display in the control's tooltip. |
| attributedString | Ti.UI.AttributedString | both | Specify an attributed string for the label. |
| axisBehavior | Number | ios | Bar-item axis preference; iPhone/iPad, iOS 27.1+, SDK 14.0.0+. |
| color | String \| Ti.UI.Color | both | Default button text color, as a color name or hex triplet. |
| disabledColor | String \| Ti.UI.Color | ios | Text color of the button in its disabled state, as a color name or hex triplet. |
| configuration | Ti.UI.iOS.ButtonConfiguration \| Object | ios | Button configuration for modern button styling. |
| enabled | Boolean | both | Set to `true` to enable the button, `false` to disable the button. |
| font | Font | both | Font to use for the button text. |
| image | String \| Number \| Ti.Blob | both | Image to display next to the button title. |
| imageIsMask | Boolean | both | Set true to tint the button image. Set false to show the image as-is. |
| selectedColor | String \| Ti.UI.Color | ios | Button text color used to indicate the selected state, as a color name or hex triplet. |
| shadowColor | String \| Ti.UI.Color | both | Shadow color of the [title](https://titaniumsdk.com/docs/sdk/14.0/Titanium.UI.Button), as a color name or hex triplet. |
| shadowOffset | Point | both | Shadow offset of the [title](https://titaniumsdk.com/docs/sdk/14.0/Titanium.UI.Button), as a dictionary with the properties `x` and `y`. |
| shadowRadius | Number | android | Shadow radius of the [title](https://titaniumsdk.com/docs/sdk/14.0/Titanium.UI.Button). |
| style | Number | both | The border and fill style the button will use. |
| systemButton | Number | ios | Specifies an iOS system button appearance, as defined in [Titanium.UI.iOS.SystemButton](https://titaniumsdk.com/docs/sdk/14.0/Titanium.UI.iOS.SystemButton). |
| textAlign | String \| Number | both | Text alignment, specified using one of the [Titanium.UI](https://titaniumsdk.com/docs/sdk/14.0/Titanium.UI) text alignment constants. |
| title | String | both | Button title. |
| titleid | String | both | Key identifying a string from the locale file to use for the button title. |
| verticalAlign | Number \| String | both | Vertical alignment for the text field, specified using one of the vertical alignment constants from [Titanium.UI](https://titaniumsdk.com/docs/sdk/14.0/Titanium.UI). |
| visibilityPriority | Number | ios | Bar-item overflow priority; iPhone/iPad, iOS 27.0+, SDK 14.0.0+. |



### Events (1)
| Event | Platform | Description |
|-------|----------|-------------|
| touchfiltered | android | Fired when the device detects a swipe gesture against the view. |

---

## Ti.UI.ImageView
> [Titanium.UI.ImageView](https://titaniumsdk.com/docs/sdk/14.0/Titanium.UI.ImageView) · [14.0.1 JSON](https://github.com/tidev/titaniumsdk.com/blob/ba46bba44b3c9037849bdba3d1134d30cb22be3d/registry/sdk/_pool/c4b02c20d977adaf.json)

> A view to display a single image or series of animated images.
> Extends Ti.UI.View
> Platforms: both

On Android, a drawable resource with the same basename as a plain image asset always takes precedence, including resources in `platform/android/res/drawable*` or `images/res-*`. For dark mode, supply both default and `-night` drawable variants; a plain asset is not a fallback for a missing default drawable.

### Properties (unique: 17/88)
| Property | Type | Platform | Description |
|----------|------|----------|-------------|
| tintColor | String \| Ti.UI.Color | both | The view's tintColor. Android does not support setting instances of [Titanium.UI.Color](https://titaniumsdk.com/docs/sdk/14.0/Titanium.UI.Color) |
| animating | Boolean | both | Indicates whether animation is running. |
| autorotate | Boolean | both | Indicates whether the image should be rotated based on EXIF orientation data. Before Titanium 10.1.0, this defaulted to `false` on Android. |
| decodeRetries | Number | android | Number of times to retry decoding the bitmap at a URL. |
| defaultImage | String | both | Local path to the default image to display while loading a remote image. |
| duration | Number | both | Amount of time in milliseconds to animate one cycle. |
| enableZoomControls | Boolean | android | Show zoom controls when the user touches the image view. |
| hires | Boolean | ios | Set to `true` to prevent scaling of 2x/3x-resolution remote images for retina displays. |
| image | String \| Ti.Blob \| Ti.Filesystem.File | both | Image to display. |
| imageTouchFeedback | Boolean | android | Enables a ripple effect when the foreground image is touched. |
| imageTouchFeedbackColor | String | android | Optional touch feedback ripple color. This has no effect unless `imageTouchFeedback` is true. |
| images | Array<String> \| Array<Titanium.Blob> \| Array<Titanium.Filesystem.File> | both | Array of images to animate, defined using local filesystem paths, `File` objects, remote URLs (Android only), or `Blob` objects containing image data. When using this property, an initial `start()` needs to be called upon the ImageView before any image will show in this imageview. Related properties/methods to look at: `start`, `stop`, `pause`, `reverse`, `resume` and `repeatCount` |
| paused | Boolean | both | Indicates whether the animation is paused. |
| preventDefaultImage | Boolean | ios | Prevent the default image from being displayed while loading a remote image. This property is ignored when the `defaultImage` property is set. |
| repeatCount | Number | both | Number of times to repeat the image animation. |
| reverse | Boolean | both | Run the animation in reverse. |
| scalingMode | Number | both | Determines how the image is scaled within the view. |


### Methods (6)
| Method | Returns | Platform | Description |
|--------|---------|----------|-------------|
| pause(—) | void | both | Pauses a running animation. Use `resume` method to continue. |
| resume(—) | void | both | Resumes an animation from a `pause` state. |
| start(—) | void | both | Starts the image animation. On Android, also resets `index` to the first image. |
| stop(—) | void | both | Stops a running animation. On iOS, also resets `index` to the first image. |
| toBlob(—) | Ti.Blob | both | Returns the image as a Blob object. |
| addSymbolEffect(symbolEffect, options, animated, callback) | void | ios | Adds a symbol effect to the image view with specified options, animation, and callback. |

### Events (6)
| Event | Platform | Description |
|-------|----------|-------------|
| change | both | Fired for each frame change during an animation. |
| load | both | Fired when either the initial image and/or all of the images in an animation are loaded. |
| start | both | Fired when the animation starts. |
| stop | both | Fired when the animation stops. |
| error | both | Fired when an image fails to load. |
| pause | both | Fired when the animation pauses. |

---

## Ti.UI.ScrollView
> [Titanium.UI.ScrollView](https://titaniumsdk.com/docs/sdk/14.0/Titanium.UI.ScrollView) · [14.0.1 JSON](https://github.com/tidev/titaniumsdk.com/blob/ba46bba44b3c9037849bdba3d1134d30cb22be3d/registry/sdk/_pool/cb05145d2a2d60b6.json)

> A view that contains a horizontally and/or vertically-scrollable region of content.
> Extends Ti.UI.View
> Platforms: both

`scrollToTop(options?)` and `scrollToBottom(options?)` accept an optional [AnimatedOptions](api-ui-windows-navigation.md#animatedoptions) dictionary on iOS since SDK 10.2.0. Both default to `{ animated: true }`; use `{ animated: false }` for an immediate move. The methods also exist on Android, where this options argument is not supported.

### Properties (unique: 21/94)
| Property | Type | Platform | Description |
|----------|------|----------|-------------|
| canCancelEvents | Boolean | both | Determines whether this scroll view can cancel subview touches in order to scroll instead. |
| contentHeight | Number \| String | both | Height of the scrollable region. |
| contentOffset | Point | both | X and Y coordinates to which to reposition the top-left point of the scrollable region. |
| contentWidth | Number \| String | both | Width of the scrollable region. |
| decelerationRate | Number | ios | The deceleration rate of the ScrollView. |
| edgeEffect | Dictionary | ios | Configures the edge effects displayed when the scroll view hits its bounds. |
| disableBounce | Boolean | ios | Determines whether scroll bounce of the scrollable region is enabled. |
| horizontalBounce | Boolean | ios | Determines whether horizontal scroll bounce of the scrollable region is enabled. |
| keyboardDismissMode | Number | ios | The manner in which the keyboard is dismissed when a drag begins in the scroll view. |
| maxZoomScale | Number | ios | Maximum scaling factor of the scrollable region and its content. |
| minZoomScale | Number | ios | Minimum scaling factor of the scrollable region and its content. |
| overScrollMode | Number | android | Determines the behavior when the user overscolls the view. |
| refreshControl | Ti.UI.RefreshControl | both | View positioned above the first row that is only revealed when the user drags the scroll view contents down. |
| scrollsToTop | Boolean | ios | Controls whether the scroll-to-top gesture is effective. |
| scrollIndicatorStyle | Number | ios | Style of the scrollbar. |
| scrollType | String | android | Limits the direction of the scrollable region, overriding the deduced setting. Set to `horizontal` or `vertical`. |
| scrollingEnabled | Boolean | both | Determines whether scrolling is enabled for the view. |
| showHorizontalScrollIndicator | Boolean | both | Determines whether the horizontal scroll indicator is visible. |
| showVerticalScrollIndicator | Boolean | both | Determines whether the vertical scroll indicator is visible. |
| verticalBounce | Boolean | ios | Determines whether vertical scroll bounce of the scrollable region is enabled. |
| zoomScale | Number | ios | Scaling factor of the scroll view's content. |


### Methods (5)
| Method | Returns | Platform | Description |
|--------|---------|----------|-------------|
| scrollTo(x, y, options) | void | both | Moves the specified coordinate of the scrollable region into the viewable area. |
| setContentOffset(contentOffsetXY, animated) | void | ios | Sets the value of the [contentOffset](https://titaniumsdk.com/docs/sdk/14.0/Titanium.UI.ScrollView) property. |
| setZoomScale(zoomScale, options) | void | ios | Sets the value of the [zoomScale](https://titaniumsdk.com/docs/sdk/14.0/Titanium.UI.ScrollView) property. |
| scrollToBottom(options) | void | both | Moves the end of the scrollable region into the viewable area. |
| scrollToTop(options) | void | both | Moves the top of the scrollable region into the viewable area. |

### Events (6)
| Event | Platform | Description |
|-------|----------|-------------|
| scale | ios | Fired when the zoom scale factor changes. |
| scroll | both | Fired when the scrollable region is scrolled. |
| dragStart | ios | Fired when the scrollable region starts being dragged. |
| dragEnd | ios | Fired when the scrollable region stops being dragged. |
| dragstart | both | Fired when the scrollable region starts being dragged. |
| dragend | both | Fired when the scrollable region stops being dragged. |

---

## Ti.UI.ScrollableView
> [Titanium.UI.ScrollableView](https://titaniumsdk.com/docs/sdk/14.0/Titanium.UI.ScrollableView) · [14.0.1 JSON](https://github.com/tidev/titaniumsdk.com/blob/ba46bba44b3c9037849bdba3d1134d30cb22be3d/registry/sdk/_pool/5f7d788f2df8e189.json)

> A view that encapsulates a horizontally-scrolling set of child views, known as pages, navigable using its built-in horizontal swipe gestures.
> Extends Ti.UI.View
> Platforms: both

`ScrollablePadding` extends [Padding](api-ui-text-input.md#padding), retaining `left`, `right`, `top` and `bottom`. Its Android-only `leftAdjust: Number` defaults to `0` (SDK 14.0.0+). It offsets the first current page horizontally in pixels, decreasing to `0` while scrolling toward the second page. It applies only with horizontal `scrollType` and requires `clipViews: false` to avoid clipping the moved page. For example, `{ left: 60, right: 60, leftAdjust: -44 }` places the first page 16 pixels from the left; other pages retain the normal left/right padding.

### Properties (unique: 20/92)
| Property | Type | Platform | Description |
|----------|------|----------|-------------|
| cacheSize | Number | both | Number of pages to cache (pre-render). |
| currentPage | Number | both | Index of the active page. |
| currentPageIndicatorColor | String \| Ti.UI.Color | ios | Color for the current page of the paging control, as a color name or hex triplet. |
| disableBounce | Boolean | ios | Determines whether page bouncing effect is disabled. |
| overScrollMode | Number | android | Determines the behavior when the user overscolls the view. |
| pagingControlColor | String \| Ti.UI.Color | ios | Color of the paging control, as a color name or hex triplet. |
| preferredIndicatorImage | String \| Ti.Blob | ios | The preferred image for indicators, defined using a local filesystem path, or a `Blob` object containing image data. |
| pagingControlHeight | Number | ios | Height of the paging control, in pixels. |
| pageIndicatorColor | String \| Ti.UI.Color | ios | Color of the paging control, as a color name or hex triplet. |
| scrollType | String | android | Direction of the ScrollableView (`horizontal` or `vertical`). |
| showPagingControl | Boolean | both | Determines whether the paging control is visible. |
| pagingControlTimeout | Number | android | Number of milliseconds to wait before hiding the paging control. |
| pagingControlAlpha | Number | ios | Alpha value of the paging control. |
| pagingControlOnTop | Boolean | ios | Determines whether the paging control is displayed at the top or bottom of the view. |
| overlayEnabled | Boolean | ios | Determines whether the paging control is added as an overlay to the view. |
| scrollingEnabled | Boolean | both | Determines whether scrolling is enabled for the view. |
| views | Array<Titanium.UI.View> | both | Sets the pages within this Scrollable View. |
| clipViews | Boolean | both | Determines whether the previous and next pages are clipped, so that they are not visible adjacent to the current page. |
| hitRect | Dimension | ios | Sets the region where this view responds to gestures. |
| padding | ScrollablePadding | android | The padding applied to the scrollable view. |


### Methods (7)
| Method | Returns | Platform | Description |
|--------|---------|----------|-------------|
| insertViewsAt(position, views) | void | both | Inserts views at the specified position in the [views](https://titaniumsdk.com/docs/sdk/14.0/Titanium.UI.ScrollableView) array. |
| addView(view) | void | both | Adds a new page to this Scrollable View. |
| moveNext(—) | void | both | Sets the current page to the next consecutive page in [Titanium.UI.ScrollableView.views](https://titaniumsdk.com/docs/sdk/14.0/Titanium.UI.ScrollableView). |
| movePrevious(—) | void | both | Sets the current page to the previous consecutive page in [Titanium.UI.ScrollableView.views](https://titaniumsdk.com/docs/sdk/14.0/Titanium.UI.ScrollableView). |
| removeView(view) | void | both | Removes an existing page from this Scrollable View. |
| scrollToView(view) | void | both | Scrolls to the specified page in [Titanium.UI.ScrollableView.views](https://titaniumsdk.com/docs/sdk/14.0/Titanium.UI.ScrollableView). |
| setIndicatorImageForPage(image, pageNo) | void | ios | Sets the indicator image for the specified page. |

### Events (10)
| Event | Platform | Description |
|-------|----------|-------------|
| dblclick | ios | Fired when the device detects a double click against the view. |
| doubletap | ios | Fired when the device detects a double tap against this page. |
| longpress | ios | Fired when the device detects a long press against this view. |
| singletap | ios | Fired when the device detects a single tap against this view. |
| touchcancel | ios | Fired when a touch gesture is interrupted by the device. |
| touchstart | ios | Fired as soon as the device detects a touch gesture against this view. |
| twofingertap | ios | Fired when the device detects a two-finger tap against the view. |
| scroll | both | Fired repeatedly as the view is being scrolled. |
| scrollend | both | Fired when the view has stopped moving completely. |
| dragend | android | Fired when the scrolling drag gesture on the view has been completed. |

### Related Types

#### ScrollablePadding
> Extends [Padding](api-ui-text-input.md#padding); used by Android `ScrollableView.padding`.

| Property | Type | Default | Platform | Description |
|----------|------|---------|----------|-------------|
| leftAdjust | Number | `0` | android | SDK 14.0.0+: first-page horizontal offset in pixels; see the clipping and scroll constraints above. |

---

## Ti.UI.ActivityIndicator
> [Titanium.UI.ActivityIndicator](https://titaniumsdk.com/docs/sdk/14.0/Titanium.UI.ActivityIndicator) · [14.0.1 JSON](https://github.com/tidev/titaniumsdk.com/blob/ba46bba44b3c9037849bdba3d1134d30cb22be3d/registry/sdk/_pool/ed64aca1fee3a22b.json)

> An activity indicator that lets the user know an action is taking place.
> Extends Ti.UI.View
> Platforms: both

### Properties (unique: 12/37)
| Property | Type | Platform | Description |
|----------|------|----------|-------------|
| bottom | Number \| String | both | Bottom position of the view. |
| height | String | both | Width of the view. Only accepts value of [Titanium.UI.SIZE](https://titaniumsdk.com/docs/sdk/14.0/Titanium.UI), which must be explicitly set in order to display the message and to position the view correctly. |
| left | Number \| String | both | Left position of the view. |
| right | Number \| String | both | Right position of the view. |
| top | Number \| String | both | Top position of the view. |
| width | String | both | Width of the view. Only accepts value of [Titanium.UI.SIZE](https://titaniumsdk.com/docs/sdk/14.0/Titanium.UI), which must be explicitly set in order to display the message and to position the view correctly. |
| color | String \| Ti.UI.Color | both | Color of the message text, as a color name or hex triplet. |
| font | Font | both | Font used for the message text. |
| indicatorColor | String \| Ti.UI.Color | both | Color of the animated indicator. |
| message | String | both | Message text. |
| messageid | String | both | Key identifying a string in the locale file to use for the message text. |
| style | Number | both | The style for the activity indicator. |


### Methods (2)
| Method | Returns | Platform | Description |
|--------|---------|----------|-------------|
| hide(—) | void | both | Hides the activity indicator and stops the animation. |
| show(—) | void | both | Shows the indicator and starts the animation. Add it to a parent first on iOS. This is optional on Android. |


---

## Ti.UI.ActivityIndicatorStyle
> [Titanium.UI.ActivityIndicatorStyle](https://titaniumsdk.com/docs/sdk/14.0/Titanium.UI.ActivityIndicatorStyle) · [14.0.1 JSON](https://github.com/tidev/titaniumsdk.com/blob/ba46bba44b3c9037849bdba3d1134d30cb22be3d/registry/sdk/_pool/dae2bfc5c8fc0782.json)

> A set of constants for the styles available for <Titanium.UI.ActivityIndicator> objects.
> Extends Ti.Module
> Platforms: both
> Type: module

### Constants (4)
- **BIG_\***: BIG_DARK
- **OTHER_\***: BIG, DARK, PLAIN




---

## Ti.UI.ProgressBar
> [Titanium.UI.ProgressBar](https://titaniumsdk.com/docs/sdk/14.0/Titanium.UI.ProgressBar) · [14.0.1 JSON](https://github.com/tidev/titaniumsdk.com/blob/ba46bba44b3c9037849bdba3d1134d30cb22be3d/registry/sdk/_pool/c5703676e87b40f2.json)

> A progress bar.
> Extends Ti.UI.View
> Platforms: both

### Properties (unique: 10/81)
| Property | Type | Platform | Description |
|----------|------|----------|-------------|
| tintColor | String \| Ti.UI.Color | both | The color shown for the portion of the progress bar that is filled. |
| animated | Boolean | both | Enables smooth progress change animation when changing the value. |
| color | String \| Ti.UI.Color | both | Color of the progress bar message, as a color name or hex triplet. |
| font | Font | ios | Font for the progress bar text. |
| max | Number | both | Maximum value of the progress bar. |
| message | String | both | Progress bar text. |
| trackTintColor | String \| Ti.UI.Color | both | The color shown for the portion of the progress bar that is not filled. |
| min | Number | both | Minimum value of the progress bar. |
| style | Number | ios | Style of the progress bar. |
| value | Number | both | Current value of the progress bar. |




---

## Ti.UI.Slider
> [Titanium.UI.Slider](https://titaniumsdk.com/docs/sdk/14.0/Titanium.UI.Slider) · [14.0.1 JSON](https://github.com/tidev/titaniumsdk.com/blob/ba46bba44b3c9037849bdba3d1134d30cb22be3d/registry/sdk/_pool/00a66c2e6a39abf7.json)

> A slider component with a draggable thumb.
> Extends Ti.UI.View
> Platforms: both

### Properties (unique: 25/95)
| Property | Type | Platform | Description |
|----------|------|----------|-------------|
| tintColor | String \| Ti.UI.Color | both | The color shown for the portion of the progress bar that is filled. |
| disabledLeftTrackImage | String | ios | Image URL of the slider left track when in the disabled state. |
| disabledRightTrackImage | String | ios | Image URL of the slider right track when in the disabled state. |
| disabledThumbImage | String | ios | Image URL of the slider thumb when in the disabled state. |
| enabled | Boolean | both | Boolean to indicate the enabled state of the slider. |
| highlightedLeftTrackImage | String | ios | Image URL of the slider left track when in the highlighted state. |
| highlightedRightTrackImage | String | ios | Image URL of the slider right track when in the highlighted state. |
| highlightedThumbImage | String | ios | Image URL of the slider thumb when in the highlighted state. |
| leftTrackImage | String | both | Image URL of the slider left track. |
| leftTrackLeftCap | Number | ios | Size of the left end cap for the leftTrackImage, disabledLeftTrackImage, highlightedLeftTrackImage and selectedLeftTrackImage properties. |
| leftTrackTopCap | Number | ios | Size of the top end cap for the leftTrackImage, disabledLeftTrackImage, highlightedLeftTrackImage and selectedLeftTrackImage properties. |
| max | Number | both | Maximum value of the slider. |
| maxRange | Number | android | Upper limit on the slider value that can be selected. |
| min | Number | both | Minimum value of the slider. |
| minRange | Number | android | Lower limit on the slider value that can be selected. |
| rightTrackImage | String | both | Image URL of the slider right track. |
| rightTrackLeftCap | Number | ios | Size of the left end cap for the rightTrackImage, disabledRightTrackImage, highlightedRightTrackImage and selectedRightTrackImage properties. |
| rightTrackTopCap | Number | ios | Size of the top end cap for the rightTrackImage, disabledRightTrackImage, highlightedRightTrackImage and selectedRightTrackImage properties. |
| selectedLeftTrackImage | String | ios | Image URL of the slider left track when in the selected state. |
| selectedRightTrackImage | String | ios | Image URL of the slider right track when in the selected state. |
| selectedThumbImage | String | ios | Image URL of the slider thumb when in the selected state. |
| splitTrack | Boolean | android | Separates the thumbImage from the slider track. |
| thumbImage | String \| Ti.Blob | both | Image for the slider thumb. |
| trackTintColor | String \| Ti.UI.Color | both | The color shown for the portion of the progress bar that is not filled. |
| value | Number | both | Current value of the slider. |


### Methods (1)
| Method | Returns | Platform | Description |
|--------|---------|----------|-------------|
| setValue(value, options) | void | ios | Sets the [value](https://titaniumsdk.com/docs/sdk/14.0/Titanium.UI.Slider) property. |

### Events (4)
| Event | Platform | Description |
|-------|----------|-------------|
| click | android | Fired when the device detects a click against the view. |
| change | both | Fired when the value of the slider changes. |
| start | both | Fired when the user starts tracking the slider. |
| stop | both | Fired when the user stops tracking the slider. |

---

## Ti.UI.Switch
> [Titanium.UI.Switch](https://titaniumsdk.com/docs/sdk/14.0/Titanium.UI.Switch) · [14.0.1 JSON](https://github.com/tidev/titaniumsdk.com/blob/ba46bba44b3c9037849bdba3d1134d30cb22be3d/registry/sdk/_pool/0b5953b7c32305dc.json)

> An on/off switch control.
> Extends Ti.UI.View
> Platforms: both

### Properties (unique: 16/87)
| Property | Type | Platform | Description |
|----------|------|----------|-------------|
| tintColor | String \| Ti.UI.Color | both | The color used to tint the outline of the switch when it is turned off. |
| animated | Boolean | ios | Determines if there is animation when the switch value changes. |
| color | String \| Ti.UI.Color | android | Color to use for switch text, as a color name or hex triplet. |
| enabled | Boolean | both | Determines whether the switch is enabled. |
| font | Font | android | Font to use for the switch text. |
| style | Number | both | Style of the switch. |
| textAlign | String \| Number | android | Horizontal text alignment of the switch title. |
| title | String | android | Text to display next to the switch, when the checkbox or slider style is in use. |
| titleOff | String | android | Text to display on the switch in its "off" state, when the toggle button style is in use. |
| titleOn | String | android | Text to display on the switch in its "on" state, when the toggle button style is in use. |
| onThumbColor | String \| Ti.UI.Color | android | — |
| thumbColor | String \| Ti.UI.Color | android | — |
| onTintColor | String \| Ti.UI.Color | both | The color used to tint the appearance of the switch when it is turned on. |
| thumbTintColor | String \| Ti.UI.Color | ios | The color used to tint the appearance of the thumb. |
| value | Boolean | both | Indicates whether the switch has been turned on or off by the user. May also be set programmatically. |
| verticalAlign | Number \| String | android | Vertical alignment for the text field. |



### Events (2)
| Event | Platform | Description |
|-------|----------|-------------|
| click | android | Fired when the device detects a click against the view. |
| change | both | Fired when the switch value changes. |

---

## Ti.UI.MaskedImage
> [Titanium.UI.MaskedImage](https://titaniumsdk.com/docs/sdk/14.0/Titanium.UI.MaskedImage) · [14.0.1 JSON](https://github.com/tidev/titaniumsdk.com/blob/ba46bba44b3c9037849bdba3d1134d30cb22be3d/registry/sdk/_pool/bdef692b49c37d6a.json)

> A control that displays an image composited with a background image or color.
> Extends Ti.UI.View
> Platforms: both

### Properties (unique: 4/76)
| Property | Type | Platform | Description |
|----------|------|----------|-------------|
| mask | String | both | Image drawn as the background image. |
| image | String | both | Image drawn as the Foreground image. |
| mode | Number | both | Blend mode to use to combine layers. |
| tint | String \| Ti.UI.Color | both | Color to combine with the image, as a color name or hex triplet. |




---

## Ti.UI.RefreshControl
> [Titanium.UI.RefreshControl](https://titaniumsdk.com/docs/sdk/14.0/Titanium.UI.RefreshControl) · [14.0.1 JSON](https://github.com/tidev/titaniumsdk.com/blob/ba46bba44b3c9037849bdba3d1134d30cb22be3d/registry/sdk/_pool/fc9fbdaf172c5b4b.json)

> The RefreshControl is a representation of the native iOS [UIRefreshControl](https://developer.apple.com/documentation/uikit/uirefreshcontrol) and Android [SwipeRefreshLayout](https://developer.android.com/reference/android/support/v4/widget/SwipeRefreshLayout.html).
> Extends Ti.Proxy
> Platforms: both

### Properties (unique: 4/7)
| Property | Type | Platform | Description |
|----------|------|----------|-------------|
| title | Ti.UI.AttributedString | ios | The attributed title of the control. |
| tintColor | String \| Ti.UI.Color | both | The tint color for the refresh control, as a color name or hex triplet. |
| offset | RefreshControlOffset | android | Offset of the refresh control view. |
| backgroundColor | String \| Ti.UI.Color | ios | The background color for the refresh control, as a color name or hex triplet. |


### Methods (2)
| Method | Returns | Platform | Description |
|--------|---------|----------|-------------|
| beginRefreshing(—) | void | both | Tells the control that a refresh operation was started programmatically. |
| endRefreshing(—) | void | both | Tells the control that a refresh operation has ended. |

### Events (2)
| Event | Platform | Description |
|-------|----------|-------------|
| refreshstart | both | Fired in response to a user initiated an action to refresh the contents of the table view, list view or scroll view. |
| refreshend | both | Fired in response to a user finished action to refresh the contents of the table view, list view or scroll view. |

---

