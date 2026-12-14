# Ti.Media API Reference

<!-- TOC-START -->
## Contents

- [Ti.Media](#timedia)
- [Ti.Media.Android](#timediaandroid)
- [Ti.Media.AudioPlayer](#timediaaudioplayer)
- [Ti.Media.AudioRecorder](#timediaaudiorecorder)
- [Ti.Media.Item](#timediaitem)
- [Ti.Media.MusicPlayer](#timediamusicplayer)
- [Ti.Media.Sound](#timediasound)
- [Ti.Media.SystemAlert](#timediasystemalert)
- [Ti.Media.VideoPlayer](#timediavideoplayer)

<!-- TOC-END -->

## Ti.Media
> [Titanium.Media](https://titaniumsdk.com/docs/sdk/14.0/Titanium.Media) · [14.0.1 JSON](https://github.com/tidev/titaniumsdk.com/blob/ba46bba44b3c9037849bdba3d1134d30cb22be3d/registry/sdk/_pool/2f74b72b2629b97a.json)

> The top-level Media module.
> Extends Ti.Module
> Platforms: both
> Type: module

The Media module is used to access the device's media-related functionality, such as using the device's camera and photo gallery, playing media files, or recording audio or video. For examples of using the Media APIs, refer to the [Working with Media APIs guide](https://titaniumsdk.com/docs/build/media) in addition to the other media submodule API documentation. **Note**: Some third party Android camera apps may choose to ignore video recording quality settings. If you wish to specifically set the video quality, don't assume `EXTRA_VIDEO_QUALITY` intent will be respected by the camera app and use Titanium's built-in camera window which can be used to assign the `overlay` property when calling the `showCamera()` method.

### Properties (unique: 28/184)
| Property | Type | Default | Platform | Description |
|----------|------|---------|----------|-------------|
| QUALITY_640x480 | Number | — | both | Media type constant for medium-quality video recording. |
| QUALITY_IFRAME_1280x720 | Number | — | both | Media type constant for medium-quality video recording. |
| QUALITY_IFRAME_960x540 | Number | — | ios | Media type constant for medium-quality video recording. |
| appMusicPlayer | Ti.Media.MusicPlayer | — | ios | An instance of [Titanium.Media.MusicPlayer](https://titaniumsdk.com/docs/sdk/14.0/Titanium.Media.MusicPlayer) representing the app-specific music player. |
| audioPlaying | Boolean | — | ios | Returns `true` if the device is playing audio. |
| audioSessionCategory | String | — | ios | A constant for the audio session category to be used. |
| availableCameras | Array<Number> | — | both | Array indicating which cameras are available, `CAMERA_FRONT`, `CAMERA_REAR` or both. |
| aspectRatio | Number | Titanium.Media.ASPECT_RATIO_4_3 | android | Aspect ratio of the image. |
| scalingMode | Number | Titanium.Media.IMAGE_SCALING_ASPECT_FILL | android | Scaling mode of the preview image. |
| verticalAlign | Number | Titanium.Media.VERTICAL_ALIGN_CENTER | android | Vertical align of the preview image for aspect fit. |
| useCameraX | Boolean | false | android | To use the new CameraX classes for "camera with overlay" set `useCameraX` to `true` |
| availableCameraMediaTypes | Array<String> | — | ios | Array of media type constants supported for the camera. |
| availablePhotoGalleryMediaTypes | Array<String> | — | ios | Array of media type constants supported for saving to the device's camera roll or saved images album. |
| availablePhotoMediaTypes | Array<String> | — | ios | Array of media type constants supported for the photo library. |
| averageMicrophonePower | Number | — | ios | Current average microphone level in dB or -1 if microphone monitoring is disabled. |
| cameraFlashMode | Number | <Titanium.Media.CAMERA_FLASH_AUTO> on iOS, <Titanium.Media.CAMERA_FLASH_OFF> on Android | both | Determines how the flash is fired when using the device's camera. |
| canRecord | Boolean | — | both | `true` if the device has a recording input device available. |
| currentRoute | RouteDescription | — | ios | Returns a description of the current route, consisting of zero or more input ports and zero or more output ports. |
| isCameraSupported | Boolean | — | both | `true` if the device has camera support. |
| cameraAuthorization | Number | — | ios | Returns the authorization status for the camera. |
| cameraOutputSizes | Object | — | android | Returns an object of possible `targetImageWidth` and `targetImageHeight` values. The output contains a `cameraType` (front or back) and object of width/height values. You have to set `targetImageWidth` and `targetImageHeight` if you want to change the camera image output size. Note: depending on your phone and camera the values won't be used or can be different. |
| maxZoomLevel | Number | — | android | Returns the max zoom level of the camera. |
| minZoomLevel | Number | — | android | Returns the min zoom level of the camera. |
| peakMicrophonePower | Number | — | ios | Current microphone level peak power in dB or -1 if microphone monitoring is disabled. |
| systemMusicPlayer | Ti.Media.MusicPlayer | — | ios | An instance of [Titanium.Media.MusicPlayer](https://titaniumsdk.com/docs/sdk/14.0/Titanium.Media.MusicPlayer) representing the system-wide music player. |
| volume | Number | — | ios | Current volume of the playback device. |
| torch | Boolean | — | android | Enable or disable the camera torch. |
| zoomLevel | Number | — | android | Sets the zoom level of the camera. |

### Constants (153)
- **ASPECT_RATIO_16_\***: ASPECT_RATIO_16_9
- **ASPECT_RATIO_4_\***: ASPECT_RATIO_4_3
- **AUDIO_FILEFORMAT_\***: AUDIO_FILEFORMAT_3GP2, AUDIO_FILEFORMAT_3GPP, AUDIO_FILEFORMAT_AAC, AUDIO_FILEFORMAT_AIFF, AUDIO_FILEFORMAT_AMR, AUDIO_FILEFORMAT_CAF, AUDIO_FILEFORMAT_MP3, AUDIO_FILEFORMAT_MP4, AUDIO_FILEFORMAT_MP4A, AUDIO_FILEFORMAT_WAVE
- **AUDIO_FORMAT_\***: AUDIO_FORMAT_AAC, AUDIO_FORMAT_AAC_ELD, AUDIO_FORMAT_AMR_NB, AUDIO_FORMAT_AMR_WB, AUDIO_FORMAT_HE_AAC, AUDIO_FORMAT_ALAW, AUDIO_FORMAT_ILBC, AUDIO_FORMAT_IMA4, AUDIO_FORMAT_ULAW
- **AUDIO_FORMAT_APPLE_\***: AUDIO_FORMAT_APPLE_LOSSLESS
- **AUDIO_FORMAT_LINEAR_\***: AUDIO_FORMAT_LINEAR_PCM
- **AUDIO_SESSION_CATEGORY_\***: AUDIO_SESSION_CATEGORY_AMBIENT, AUDIO_SESSION_CATEGORY_PLAYBACK, AUDIO_SESSION_CATEGORY_RECORD
- **AUDIO_SESSION_CATEGORY_PLAY_AND_\***: AUDIO_SESSION_CATEGORY_PLAY_AND_RECORD
- **AUDIO_SESSION_CATEGORY_SOLO_\***: AUDIO_SESSION_CATEGORY_SOLO_AMBIENT
- **AUDIO_SESSION_OVERRIDE_ROUTE_\***: AUDIO_SESSION_OVERRIDE_ROUTE_NONE, AUDIO_SESSION_OVERRIDE_ROUTE_SPEAKER
- **AUDIO_SESSION_PORT_\***: AUDIO_SESSION_PORT_LINEIN, AUDIO_SESSION_PORT_BUILTINMIC, AUDIO_SESSION_PORT_HEADSETMIC, AUDIO_SESSION_PORT_LINEOUT, AUDIO_SESSION_PORT_HEADPHONES, AUDIO_SESSION_PORT_BLUETOOTHA2DP, AUDIO_SESSION_PORT_BUILTINRECEIVER, AUDIO_SESSION_PORT_BUILTINSPEAKER, AUDIO_SESSION_PORT_HDMI, AUDIO_SESSION_PORT_AIRPLAY, AUDIO_SESSION_PORT_BLUETOOTHHFP, AUDIO_SESSION_PORT_USBAUDIO, AUDIO_SESSION_PORT_BLUETOOTHLE, AUDIO_SESSION_PORT_CARAUDIO
- **AUDIO_STATE_\***: AUDIO_STATE_BUFFERING, AUDIO_STATE_INITIALIZED, AUDIO_STATE_PAUSED, AUDIO_STATE_PLAYING, AUDIO_STATE_STARTING, AUDIO_STATE_STOPPED, AUDIO_STATE_STOPPING
- **AUDIO_STATE_WAITING_FOR_\***: AUDIO_STATE_WAITING_FOR_DATA, AUDIO_STATE_WAITING_FOR_QUEUE
- **CAMERA_\***: CAMERA_FRONT, CAMERA_REAR
- **CAMERA_AUTHORIZATION_\***: CAMERA_AUTHORIZATION_AUTHORIZED, CAMERA_AUTHORIZATION_DENIED, CAMERA_AUTHORIZATION_RESTRICTED, CAMERA_AUTHORIZATION_UNKNOWN
- **CAMERA_FLASH_\***: CAMERA_FLASH_AUTO, CAMERA_FLASH_OFF, CAMERA_FLASH_ON
- **DEVICE_\***: DEVICE_BUSY
- **IMAGE_SCALING_\***: IMAGE_SCALING_AUTO, IMAGE_SCALING_NONE, IMAGE_SCALING_FILL
- **IMAGE_SCALING_ASPECT_\***: IMAGE_SCALING_ASPECT_FILL, IMAGE_SCALING_ASPECT_FIT
- **MEDIA_TYPE_\***: MEDIA_TYPE_PHOTO, MEDIA_TYPE_LIVEPHOTO, MEDIA_TYPE_VIDEO
- **MUSIC_MEDIA_GROUP_\***: MUSIC_MEDIA_GROUP_TITLE, MUSIC_MEDIA_GROUP_ALBUM, MUSIC_MEDIA_GROUP_ARTIST, MUSIC_MEDIA_GROUP_COMPOSER, MUSIC_MEDIA_GROUP_GENRE, MUSIC_MEDIA_GROUP_PLAYLIST
- **MUSIC_MEDIA_GROUP_ALBUM_\***: MUSIC_MEDIA_GROUP_ALBUM_ARTIST
- **MUSIC_MEDIA_GROUP_PODCAST_\***: MUSIC_MEDIA_GROUP_PODCAST_TITLE
- **MUSIC_MEDIA_TYPE_\***: MUSIC_MEDIA_TYPE_ALL, MUSIC_MEDIA_TYPE_AUDIOBOOK, MUSIC_MEDIA_TYPE_MUSIC, MUSIC_MEDIA_TYPE_PODCAST
- **MUSIC_MEDIA_TYPE_ANY_\***: MUSIC_MEDIA_TYPE_ANY_AUDIO
- **MUSIC_PLAYER_REPEAT_\***: MUSIC_PLAYER_REPEAT_ALL, MUSIC_PLAYER_REPEAT_DEFAULT, MUSIC_PLAYER_REPEAT_NONE, MUSIC_PLAYER_REPEAT_ONE
- **MUSIC_PLAYER_SHUFFLE_\***: MUSIC_PLAYER_SHUFFLE_ALBUMS, MUSIC_PLAYER_SHUFFLE_DEFAULT, MUSIC_PLAYER_SHUFFLE_NONE, MUSIC_PLAYER_SHUFFLE_SONGS
- **MUSIC_PLAYER_STATE_\***: MUSIC_PLAYER_STATE_INTERRUPTED, MUSIC_PLAYER_STATE_PAUSED, MUSIC_PLAYER_STATE_PLAYING, MUSIC_PLAYER_STATE_STOPPED
- **MUSIC_PLAYER_STATE_SEEK_\***: MUSIC_PLAYER_STATE_SEEK_BACKWARD, MUSIC_PLAYER_STATE_SEEK_FORWARD
- **NO_\***: NO_CAMERA, NO_VIDEO, NO_FOCUS
- **QUALITY_\***: QUALITY_SD, QUALITY_HD, QUALITY_FHD, QUALITY_UHD, QUALITY_HIGH, QUALITY_LOW, QUALITY_MEDIUM
- **UNKNOWN_\***: UNKNOWN_ERROR
- **VERTICAL_ALIGN_\***: VERTICAL_ALIGN_CENTER, VERTICAL_ALIGN_TOP, VERTICAL_ALIGN_BOTTOM
- **VIDEO_CONTROL_\***: VIDEO_CONTROL_DEFAULT, VIDEO_CONTROL_EMBEDDED, VIDEO_CONTROL_FULLSCREEN, VIDEO_CONTROL_HIDDEN, VIDEO_CONTROL_NONE
- **VIDEO_FINISH_REASON_PLAYBACK_\***: VIDEO_FINISH_REASON_PLAYBACK_ENDED, VIDEO_FINISH_REASON_PLAYBACK_ERROR
- **VIDEO_FINISH_REASON_USER_\***: VIDEO_FINISH_REASON_USER_EXITED
- **VIDEO_LOAD_STATE_\***: VIDEO_LOAD_STATE_FAILED, VIDEO_LOAD_STATE_PLAYABLE, VIDEO_LOAD_STATE_UNKNOWN
- **VIDEO_MEDIA_TYPE_\***: VIDEO_MEDIA_TYPE_AUDIO, VIDEO_MEDIA_TYPE_METADATA, VIDEO_MEDIA_TYPE_MUXED, VIDEO_MEDIA_TYPE_SUBTITLE, VIDEO_MEDIA_TYPE_TEXT, VIDEO_MEDIA_TYPE_TIMECODE, VIDEO_MEDIA_TYPE_VIDEO
- **VIDEO_MEDIA_TYPE_CLOSED_\***: VIDEO_MEDIA_TYPE_CLOSED_CAPTION
- **VIDEO_MEDIA_TYPE_DEPTH_\***: VIDEO_MEDIA_TYPE_DEPTH_DATA
- **VIDEO_MEDIA_TYPE_METADATA_\***: VIDEO_MEDIA_TYPE_METADATA_OBJECT
- **VIDEO_PLAYBACK_STATE_\***: VIDEO_PLAYBACK_STATE_INTERRUPTED, VIDEO_PLAYBACK_STATE_PAUSED, VIDEO_PLAYBACK_STATE_PLAYING, VIDEO_PLAYBACK_STATE_STOPPED
- **VIDEO_PLAYBACK_STATE_SEEKING_\***: VIDEO_PLAYBACK_STATE_SEEKING_BACKWARD, VIDEO_PLAYBACK_STATE_SEEKING_FORWARD
- **VIDEO_REPEAT_MODE_\***: VIDEO_REPEAT_MODE_NONE, VIDEO_REPEAT_MODE_ONE
- **VIDEO_SCALING_\***: VIDEO_SCALING_NONE, VIDEO_SCALING_RESIZE
- **VIDEO_SCALING_ASPECT_\***: VIDEO_SCALING_ASPECT_FILL, VIDEO_SCALING_ASPECT_FIT
- **VIDEO_SCALING_MODE_\***: VIDEO_SCALING_MODE_FILL
- **VIDEO_SCALING_RESIZE_\***: VIDEO_SCALING_RESIZE_ASPECT
- **VIDEO_SCALING_RESIZE_ASPECT_\***: VIDEO_SCALING_RESIZE_ASPECT_FILL
- **VIDEO_TIME_OPTION_\***: VIDEO_TIME_OPTION_EXACT
- **VIDEO_TIME_OPTION_CLOSEST_\***: VIDEO_TIME_OPTION_CLOSEST_SYNC
- **VIDEO_TIME_OPTION_NEAREST_\***: VIDEO_TIME_OPTION_NEAREST_KEYFRAME
- **VIDEO_TIME_OPTION_NEXT_\***: VIDEO_TIME_OPTION_NEXT_SYNC
- **VIDEO_TIME_OPTION_PREVIOUS_\***: VIDEO_TIME_OPTION_PREVIOUS_SYNC

`AUDIO_STATE_WAITING_FOR_QUEUE` is a read-only Number indicating that the player is waiting for the audio queue to fill before starting. Its API declaration specifies since 7.5.0.

### Methods (35)
| Method | Returns | Platform | Description |
|--------|---------|----------|-------------|
| beep(—) | void | ios | Plays a device beep notification. |
| hideCamera(—) | void | both | Hides the device camera UI. |
| hideMusicLibrary(—) | void | ios | Hides the music library. |
| isMediaTypeSupported(source, type) | Boolean | ios | Returns `true` if the source supports the specified media type. |
| openMusicLibrary(options) | void | ios | Shows the music library and allows the user to select one or more tracks. |
| openPhotoGallery(options) | void | both | Opens the photo gallery image picker. |
| previewImage(options) | void | android | Displays the given image. |
| saveToPhotoGallery(media, callbacks) | void | both | Saves media to the device's photo gallery / camera roll. |
| setOverrideAudioRoute(route) | void | ios | Overrides the default audio route when using the [Titanium.Media.AUDIO_SESSION_CATEGORY_PLAY_AND_RECORD](https://titaniumsdk.com/docs/sdk/14.0/Titanium.Media) session mode. |
| showCamera(options) | void | both | Shows the camera. |
| hasMusicLibraryPermissions(—) | Boolean | ios | Returns `true` if the app has music library access. |
| requestMusicLibraryPermissions(callback) | void | ios | Request permissions for the native music-library. |
| queryMusicLibrary(query) | Array<Titanium.Media.Item> | ios | Searches the music library for items matching the specified search predicates. |
| startMicrophoneMonitor(—) | void | ios | Starts monitoring the microphone sound level. |
| stopMicrophoneMonitor(—) | void | ios | Stops monitoring the microphone sound level. |
| takePicture(—) | void | both | Uses the device camera to capture a photo. |
| startVideoCapture(—) | void | both | Starts video capture using the camera specified. |
| stopVideoCapture(—) | void | both | Stops video capture using the camera specified. |
| pauseVideoCapture(—) | void | android | Pauses video capturing. |
| resumeVideoCapture(—) | void | android | Resumes video capturing. |
| switchCamera(camera) | void | both | Switches between front and rear-facing cameras. Make sure to set one of the below constants to determine the camera you want to switch to. |
| hasCameraPermissions(—) | Boolean | both | Returns `true` if the app has camera access. |
| requestCameraPermissions(callback) | Promise<RequestCameraAccessResult> | both | Requests for camera access. |
| hasPhotoGalleryPermissions(—) | Boolean | both | Returns `true` if the app has photo gallery permissions. |
| requestPhotoGalleryPermissions(callback) | Promise<RequestPhotoGalleryAccessResult> | both | Requests for photo gallery permissions. |
| takeScreenshot(callback) | void | both | Takes a screen shot of the visible UI on the device. |
| vibrate(pattern) | void | both | Makes the device vibrate. |
| hasAudioPermissions(—) | Boolean | ios | Returns `true` if the app has audio permissions. |
| hasAudioRecorderPermissions(—) | Boolean | both | Returns `true` if the app has audio permissions. |
| requestAudioRecorderPermissions(callback) | Promise<MediaAuthorizationResponse> | both | Request the user's permission for audio recording. |
| createAudioPlayer(parameters) | Ti.Media.AudioPlayer | both | Creates and returns an instance of <Titanium.Media.AudioPlayer>. |
| createAudioRecorder(parameters) | Ti.Media.AudioRecorder | both | Creates and returns an instance of <Titanium.Media.AudioRecorder>. |
| createSound(parameters) | Ti.Media.Sound | both | Creates and returns an instance of <Titanium.Media.Sound>. |
| createSystemAlert(parameters) | Ti.Media.SystemAlert | ios | Creates and returns an instance of <Titanium.Media.SystemAlert>. |
| createVideoPlayer(parameters) | Ti.Media.VideoPlayer | both | Creates and returns an instance of <Titanium.Media.VideoPlayer>. |

### Events (3)
| Event | Platform | Description |
|-------|----------|-------------|
| cameraready | android | Fires when the camera overlay is ready to take pictures. |
| routechange | ios | Fired when an audio line type change is detected. |
| volume | ios | Fired when the volume output changes. |

### Related Types

> **Warning:** `success` receives a different shape depending on `PhotoGalleryOptionsType.allowMultiple`. With a single selection it is a `CameraMediaItemType` and the blob is on `e.media`. With `allowMultiple: true` it is a `CameraMediaMultipleItemsType` with no top-level `e.media`: `e.images` and `e.videos` contain `CameraMediaItemType` entries, while `e.livePhotos` contains `Ti.UI.iOS.LivePhoto` objects.

#### CameraMediaItemType
> A media object from the camera or photo gallery.

| Property | Type | Platform | Description |
|----------|------|----------|-------------|
| success | Boolean | both | Indicates if the operation succeeded. Returns `true`. |
| error | String | both | Error message, if any returned. |
| code | Number | both | Error code. Returns 0. |
| media | Ti.Blob | both | The media object, as a [Blob](https://titaniumsdk.com/docs/sdk/14.0/Titanium.Blob). |
| path | String | android | The path of the image when returning data from the gallery. |
| mediaType | String | both | The type of media, either `MEDIA_TYPE_PHOTO`, `MEDIA_TYPE_LIVEPHOTO` or `MEDIA_TYPE_VIDEO` defined in [Titanium.Media](https://titaniumsdk.com/docs/sdk/14.0/Titanium.Media). |
| cropRect | Dimension | both | Simple object defining the user's selected crop rectangle, or `null` if the user has not edited the photo. `width`/`height` values are assumed to be in pixels. |
| previewRect | Size | android | Simple object defining the preview image size. This will be undefined when custom camera overlay is not used. Values are assumed to be in pixels. |
| livePhoto | Ti.UI.iOS.LivePhoto | both | The live photo object, as a [Titanium.UI.iOS.LivePhoto](https://titaniumsdk.com/docs/sdk/14.0/Titanium.UI.iOS.LivePhoto) and `undefined` if no live photo is selected. |

#### CameraMediaMultipleItemsType
> A media object from photo gallery when `PhotoGalleryOptionsType.allowMultiple` is `true`.

| Property | Type | Platform | Description |
|----------|------|----------|-------------|
| success | Boolean | both | Indicates if the operation succeeded. Returns `true`. |
| error | String | both | Error message, if any returned. |
| code | Number | both | Error code. Returns 0. |
| images | Array<CameraMediaItemType> | both | The list of selected images. |
| livePhotos | Array<Titanium.UI.iOS.LivePhoto> | ios | The list of selected live photo objects. |
| videos | Array<CameraMediaItemType> | both | The list of selected videos. |

#### CameraOpen
> Parameters of the open callback

| Property | Type | Platform | Description |
|----------|------|----------|-------------|
| width | Number | android | Width of the preview camera image |
| height | Number | android | Height of the preview camera image |

#### CameraOptionsType
> Simple object for specifying options to [showCamera](https://titaniumsdk.com/docs/sdk/14.0/Titanium.Media).

| Property | Type | Platform | Description |
|----------|------|----------|-------------|
| success | Callback<CameraMediaItemType> | both | Function to call when the camera is closed after a successful capture/selection. |
| open | Callback<CameraOpen> | android | Function to call when the camera is shown |
| error | Callback<FailureResponse> | both | Function to call upon receiving an error. |
| cancel | Callback<FailureResponse> | both | Function to call if the user presses the cancel button. |
| recording | Callback<CameraRecordingCallback> | android | Function to call during recording. Returns size and duration. |
| androidback | Callback<FailureResponse> | android | Function to call if the user presses the back button. |
| autohide | Boolean | both | Specifies if the camera should be hidden automatically after the media capture is completed. |
| animated | Boolean | ios | Specifies if the dialog should be animated upon showing and hiding. |
| saveToPhotoGallery | Boolean | both | Specifies if the media should be saved to the photo gallery upon successful capture. |
| galleryFolder | String | android | Folder beneath gallery `Pictures` for captured photos; since 14.0.0, Android API 29+. |
| allowEditing | Boolean | ios | Specifies if the media should be editable after capture/selection. |
| zoomEnabled | Boolean | android | Specifies if pinch to zoom is enabled or not. |
| targetImageWidth | Number | android | Maximum width of the saved image. Depending on your phone and your value this might not be exactly the value you specify. Check `Ti.Media.cameraOutputSizes` first. |
| targetImageHeight | Number | android | Maximum height of the saved image. Depending on your phone and your value this might not be exactly the value you specify. Check `Ti.Media.cameraOutputSizes` first. |
| mediaTypes | Array<String> | both | Array of media type constants to allow. Note: If you want to select live photos, iOS only allows you to select existing live photos from the gallery, capturing new live photos is not supported by iOS public API, yet. |
| videoMaximumDuration | Number | both | Maximum duration (in milliseconds) to allow video capture before completing. |
| videoQuality | Number | both | Constant to indicate the video quality during capture. |
| whichCamera | Number | android | Opens the camera with the specified camera direction. |
| showControls | Boolean | ios | Indicates if the built-in camera controls should be displayed. |
| overlay | Ti.UI.View | both | View to added as an overlay to the camera UI (on top). |
| transform | Ti.UI.Matrix2D | ios | Transformation matrix to apply to the camera or photogallery view. |
| inPopOver | Boolean | ios | Show the camera in a popover. |
| popoverView | Ti.UI.View | ios | View to position the camera or photo gallery popover on top of. |
| arrowDirection | Number | ios | Controls the type of arrow and position of the popover. |
| autorotate | Boolean | ios | Determines if the camera preview should rotate or not. |

`galleryFolder` applies only with `saveToPhotoGallery: true` (the latter defaults to false). By default photos are saved directly to `Pictures`; setting it saves photos to `Pictures/<galleryFolder>`. Videos always go to `Movies`. Nested folders such as `MyApp/Camera` work; leading/trailing slashes are removed and values containing `.` or `..` path segments are ignored. Before Android 10/API 29, the option is ignored and photos remain in `Pictures`.

#### CameraRecordingCallback
> Infos about the current video recording

| Property | Type | Platform | Description |
|----------|------|----------|-------------|
| duration | Number | both | Length in milliseconds |
| size | Number | both | Size of the video in bytes |

#### FailureResponse
> Properties used in any event or callback which needs to report a failure.

| Property | Type | Platform | Description |
|----------|------|----------|-------------|
| success | Boolean | both | Indicates if the operation succeeded. Returns `false`. |
| error | String | both | Error message, if any returned. |
| code | Number | both | Error code. Returns a non-zero value. |

#### MediaAuthorizationResponse
> Argument passed to the callback when a request finishes successfully or erroneously.

| Property | Type | Platform | Description |
|----------|------|----------|-------------|
| success | Boolean | both | Indicates if the operation succeeded. |
| error | String | both | Error message, if any returned. |
| code | Number | both | Error code. Returns 0 if `success` is `true`. |

#### MediaQueryInfoType
> A full query descriptor for a filtering predicate.

| Property | Type | Platform | Description |
|----------|------|----------|-------------|
| value | Number \| String \| Boolean | ios | The value for the given predicate. See the descriptions in <MediaQueryType> for information about which properties require which values. |
| exact | Boolean | ios | Whether or not the predicate is for an exact match. The default is `true`. |

#### MediaQueryType
> A specifier for a media library query. By default, filters perform an exact match.

| Property | Type | Platform | Description |
|----------|------|----------|-------------|
| grouping | Number | ios | A constant that specifies the ordering of the result array. |
| mediaType | MediaQueryInfoType \| Number | ios | The media type to filter on. |
| title | MediaQueryInfoType \| String | ios | The title to filter on. Value should be a String. |
| albumTitle | MediaQueryInfoType \| String | ios | The album title to filter on. Value should be a String. |
| artist | MediaQueryInfoType \| String | ios | The artist to filter on. Value should be a String. |
| albumArtist | MediaQueryInfoType \| String | ios | The album artist to filter on. Value should be a String. |
| genre | MediaQueryInfoType \| String | ios | The genre to filter on. Value should be a String. |
| composer | MediaQueryInfoType \| String | ios | The composer to filter on. Value should be a String. |
| isCompilation | MediaQueryInfoType \| Boolean | ios | Filter by whether or not the item is a compilation. The value should be a Boolean. |
| playCount | MediaQueryInfoType \| Number | ios | The play count to filter on. Value should be a Number. |
| persistentID | MediaQueryInfoType \| Number | ios | The persistent ID to filter on. Value should be a Number. |
| albumPersistentID | MediaQueryInfoType \| Number | ios | The album persistent ID to filter on. Value should be a Number. |
| albumArtistPersistentID | MediaQueryInfoType \| Number | ios | The album artist persistent ID to filter on. Value should be a Number. |
| genrePersistentID | MediaQueryInfoType \| Number | ios | The genre persistent ID to filter on. Value should be a Number. |
| composerPersistentID | MediaQueryInfoType \| Number | ios | The composer persistent ID to filter on. Value should be a Number. |
| isCloudItem | MediaQueryInfoType \| Boolean | ios | Filter by whether or not the item is a cloud item. Value should be a Boolean. |
| hasProtectedAsset | MediaQueryInfoType \| Boolean | ios | Filter by whether or not the item is a protected asset. Value should be a Boolean. |
| podcastTitle | MediaQueryInfoType \| String | ios | The podcast title to filter on. Value should be a String. |
| podcastPersistentID | MediaQueryInfoType \| Number | ios | The podcast persistent ID to filter on. Value should be a Number. |

#### MusicLibraryOptionsType
> Simple object for specifying options to [openMusicLibrary](https://titaniumsdk.com/docs/sdk/14.0/Titanium.Media).

| Property | Type | Platform | Description |
|----------|------|----------|-------------|
| success | Callback<MusicLibraryResponseType> | ios | Function to call when the music library selection is made. |
| error | Callback<FailureResponse> | ios | Function to call upon receiving an error. |
| cancel | Callback<FailureResponse> | ios | Function to call if the user presses the cancel button. |
| autohide | Boolean | ios | Specifies that the library should be hidden automatically after media selection is completed. |
| animated | Boolean | ios | Boolean if the dialog should be animated when showing and hiding. |
| mediaTypes | Number \| Array<Number> | ios | An array of media type constants defining selectable media. |
| allowMultipleSelections | Boolean | ios | Set to `true` to allow the user to select multiple items from the library. |

#### MusicLibraryResponseType
> Simple object passed to the [openMusicLibrary](https://titaniumsdk.com/docs/sdk/14.0/Titanium.Media) `success` callback function.

| Property | Type | Platform | Description |
|----------|------|----------|-------------|
| representative | Ti.Media.Item | both | A single representative of the selected items. |
| items | Array<Titanium.Media.Item> | both | A list of all the items chosen by the user. |
| types | Number | both | Media types in this collection, represented as the bitwise OR of the media type values for all media types represented in `items`. |

#### PhotoGalleryOptionsType
> Simple object for specifying options to [openPhotoGallery](https://titaniumsdk.com/docs/sdk/14.0/Titanium.Media).

| Property | Type | Platform | Description |
|----------|------|----------|-------------|
| success | Callback<CameraMediaItemType> \| Callback<CameraMediaMultipleItemsType> | both | Function to call when the photo gallery is closed after a successful selection. |
| error | Callback<FailureResponse> | both | Function to call upon receiving an error. |
| cancel | Callback<FailureResponse> | both | Function to call if the user presses the cancel button. |
| autohide | Boolean | ios | Specifies if the photo gallery should be hidden automatically after the media selection is completed. |
| animated | Boolean | ios | Specifies if the dialog should be animated upon showing and hiding. |
| allowEditing | Boolean | ios | Specifies if the media should be editable after capture/selection. |
| mediaTypes | Array<String> | both | Array of media type constants to allow. Live photos is only supported on the iOS platform, starting with iOS 9.1. If you want to allow live photos with [Titanium.Media.MEDIA_TYPE_LIVEPHOTO](https://titaniumsdk.com/docs/sdk/14.0/Titanium.Media), you also need to specify at least [Titanium.Media.MEDIA_TYPE_PHOTO](https://titaniumsdk.com/docs/sdk/14.0/Titanium.Media) as a fallback. If you do not allow live photos, they still can be selected, but will be represented as a normal static photo. |
| popoverView | Ti.UI.View | ios | View to position the photo gallery popover on top of. |
| arrowDirection | Number | ios | Controls the type of arrow and position of the popover. |
| allowMultiple | Boolean | both | Specifies if the user should be able to select multiple photos. |
| maxImages | Boolean | android | Specifies the number of images a user can select at maximum. |
| pathOnly | Boolean | android | Do not include the blob in the result |
| selectionLimit | Boolean | ios | Specifies number of media item that can be selected. |
| allowTranscoding | Boolean | ios | Specifies if the video should be transcoded (using highest quality preset) . If set to false no video transcoding will be performed. |

#### PreviewImageError
> The parameter passed to the `error` callback of <PreviewImageOptions>.

| Property | Type | Platform | Description |
|----------|------|----------|-------------|
| success | Boolean | android | Indicates if the operation succeeded. Returns `false`. |
| error | String | android | Error message, if any returned. |
| code | Number | android | Error code, if applicable. |
| message | String | android | Description of the error. |

#### PreviewImageOptions
> Options passed to <Titanium.Media.previewImage>.

| Property | Type | Platform | Description |
|----------|------|----------|-------------|
| image | Ti.Blob | android | The image to preview. Must be a blob based on a file, such as from [Titanium.Filesystem.File.read](https://titaniumsdk.com/docs/sdk/14.0/Titanium.Filesystem.File). |
| success | Callback<SuccessResponse> | android | Function to be called back if the preview succeeds. No info is passed. |
| error | Callback<PreviewImageError> | android | Function called back if the preview fails. Check the `message` property of passed back parameter. |

#### RouteDescription
> An Object describing the current audio route.

| Property | Type | Platform | Description |
|----------|------|----------|-------------|
| inputs | Array<String> | ios | An Array of current input ports for the session. See the `AUDIO_SESSION_PORT` constants. |
| outputs | Array<String> | ios | An Array of current output ports for the session. See the `AUDIO_SESSION_PORT` constants. |

#### ScreenshotResult
> The parameter passed to the <Titanium.Media.takeScreenshot> callback.

| Property | Type | Platform | Description |
|----------|------|----------|-------------|
| media | Ti.Blob | both | The screenshot image. |

#### SuccessResponse
> Properties used in any event or callback which needs to report a success.

| Property | Type | Platform | Description |
|----------|------|----------|-------------|
| success | Boolean | both | Indicates if the operation succeeded. Returns `true`. |
| error | String | both | Error message, if any returned. |
| code | Number | both | Error code. Returns 0. |

#### RequestCameraAccessResult
> Same shape as [MediaAuthorizationResponse](#mediaauthorizationresponse): `success`, `error`, `code`.

#### RequestMusicLibraryAccessResult
> Same shape as [MediaAuthorizationResponse](#mediaauthorizationresponse): `success`, `error`, `code`.

#### RequestPhotoGalleryAccessResult
> Same shape as [MediaAuthorizationResponse](#mediaauthorizationresponse): `success`, `error`, `code`.

Also referenced by this API, documented elsewhere: `Dictionary`.

## Ti.Media.Android
> [Titanium.Media.Android](https://titaniumsdk.com/docs/sdk/14.0/Titanium.Media.Android) · [14.0.1 JSON](https://github.com/tidev/titaniumsdk.com/blob/ba46bba44b3c9037849bdba3d1134d30cb22be3d/registry/sdk/_pool/0942ad37f0565e56.json)

> Android-specific media-related functionality.
> Extends Ti.Module
> Platforms: android
> Type: module

### Methods (2)
| Method | Returns | Platform | Description |
|--------|---------|----------|-------------|
| scanMediaFiles(paths, mimeTypes, callback) | void | android | Scans newly created or downloaded media files to make them available to other Android media providers, such as the Gallery. |
| setSystemWallpaper(image, scale) | void | android | Set the system homescreen wallpaper. |

## Ti.Media.AudioPlayer
> [Titanium.Media.AudioPlayer](https://titaniumsdk.com/docs/sdk/14.0/Titanium.Media.AudioPlayer) · [14.0.1 JSON](https://github.com/tidev/titaniumsdk.com/blob/ba46bba44b3c9037849bdba3d1134d30cb22be3d/registry/sdk/_pool/a18a86761a969f1f.json)

> An audio player object used for streaming audio to the device, and low-level control of the audio playback.
> Extends Ti.Proxy
> Platforms: both

On Android, when you are done playing a given audio file, you must call the [release](https://titaniumsdk.com/docs/sdk/14.0/Titanium.Media.AudioPlayer) method to stop buffering audio data and release associated system resources. Since 7.5.0, this method is available on iOS as well and will release all audio-player related resources. After this method has been called, the object should not be accessed anymore.

On iOS, you can control how the audio stream interacts with other system sounds by setting <Titanium.Media.audioSessionCategory>. Since Titanium 7.5.0, this API uses the [AVPlayer API](https://developer.apple.com/documentation/avfoundation/avplayer) for a more modern and performant audio playback.

Use the <Titanium.Media.createAudioPlayer> method to create an audio player.

### Properties (unique: 20/38)
| Property | Type | Default | Platform | Description |
|----------|------|---------|----------|-------------|
| allowBackground | Boolean | false | android | Boolean to indicate if audio should continue playing even if the associated Android [Activity](https://titaniumsdk.com/docs/sdk/14.0/Titanium.Android.Activity) is paused. |
| audioFocus | Boolean | false | android | Focuses on the current audio player and stops other audio playing. |
| audioSessionId | Number | — | android | Returns the audio session id. |
| audioType | Number | <Titanium.Media.AudioPlayer.AUDIO_TYPE_MEDIA> | android | Changes the audio-stream-type. |
| bitRate | Number | — | ios | Bit rate of the current playback stream. |
| duration | Number | — | both | Estimated duration in milliseconds of the file being played. |
| idle | Boolean | — | ios | Boolean indicating if the player is idle. |
| muted | Boolean | — | both | Indicates whether or not audio output of the player is muted. |
| externalPlaybackActive | Boolean | — | ios | Indicates whether the player is currently playing video in "external playback" mode. |
| allowsExternalPlayback | Boolean | true | ios | Indicates whether the player allows switching to "external playback" mode. |
| rate | Number | 0 | ios | Indicates the desired rate of playback; 0.0 means "paused", 1.0 indicates a desire to play at the natural rate of the current item. In addition, 2.0 would mean that the audio plays twice as fast. |
| paused | Boolean | — | both | Boolean indicating if audio playback is paused. |
| playing | Boolean | — | both | Boolean indicating if audio is currently playing. |
| progress | Number | — | ios | Current playback progress, in milliseconds. |
| state | Number | — | ios | Current state of playback, specified using one of the `STATE` constants defined on this object. |
| url | String | — | both | URL for the audio stream. |
| volume | Number | — | both | Volume of the audio, from 0.0 (muted) to 1.0 (loudest). |
| waiting | Boolean | — | ios | Boolean indicating if the playback is waiting for audio data from the network. |
| bufferSize | Number | — | ios | Size of the buffer used for streaming, in milliseconds. |
| time | Number | — | android | Current playback position of the audio. |

### Constants (15)
- **AUDIO_TYPE_\***: AUDIO_TYPE_ALARM, AUDIO_TYPE_SIGNALLING, AUDIO_TYPE_MEDIA, AUDIO_TYPE_NOTIFICATION, AUDIO_TYPE_RING, AUDIO_TYPE_VOICE
- **STATE_\***: STATE_BUFFERING, STATE_INITIALIZED, STATE_PAUSED, STATE_PLAYING, STATE_STARTING, STATE_STOPPED, STATE_STOPPING
- **STATE_WAITING_FOR_\***: STATE_WAITING_FOR_DATA, STATE_WAITING_FOR_QUEUE

### Methods (14)
| Method | Returns | Platform | Description |
|--------|---------|----------|-------------|
| getPaused(—) | Boolean | ios | Returns the value of the [paused](https://titaniumsdk.com/docs/sdk/14.0/Titanium.Media.AudioPlayer) property. |
| isPaused(—) | Boolean | android | Returns the value of the [paused](https://titaniumsdk.com/docs/sdk/14.0/Titanium.Media.AudioPlayer) property. |
| getPlaying(—) | Boolean | ios | Returns the value of the [playing](https://titaniumsdk.com/docs/sdk/14.0/Titanium.Media.AudioPlayer) property. |
| isPlaying(—) | Boolean | android | Returns the value of the [playing](https://titaniumsdk.com/docs/sdk/14.0/Titanium.Media.AudioPlayer) property. |
| pause(—) | void | both | Pauses audio playback. |
| play(—) | void | android | Starts or resumes audio playback. |
| setPaused(paused) | void | ios | Sets the value of the [paused](https://titaniumsdk.com/docs/sdk/14.0/Titanium.Media.AudioPlayer) property. |
| seekToTime(time) | void | ios | Moves the playback cursor and invokes the specified block when the seek operation has either been completed or been interrupted. |
| release(—) | void | both | Stops buffering audio data and releases audio resources. |
| getAudioSessionId(—) | Number | android | Returns the audio session id. |
| start(—) | void | both | Starts or resumes audio playback. |
| restart(—) | void | both | Restarts (stops and stars) audio playback. |
| stateDescription(state) | String | ios | Converts a [state](https://titaniumsdk.com/docs/sdk/14.0/Titanium.Media.AudioPlayer) value into a text description suitable for display. |
| stop(—) | void | both | Stops audio playback. |

### Events (6)
| Event | Platform | Description |
|-------|----------|-------------|
| change | both | Fired when the state of the playback changes. |
| complete | both | Fired when the audio has finished playing. |
| metadata | ios | Fired when the timed metadata was encountered most recently within the media as it plays. |
| error | both | Fired when there's an error. |
| progress | both | Fired once per second with the current progress during playback. |
| seek | ios | Fired once the [seekToTime](https://titaniumsdk.com/docs/sdk/14.0/Titanium.Media.AudioPlayer) method completes. |

## Ti.Media.AudioRecorder
> [Titanium.Media.AudioRecorder](https://titaniumsdk.com/docs/sdk/14.0/Titanium.Media.AudioRecorder) · [14.0.1 JSON](https://github.com/tidev/titaniumsdk.com/blob/ba46bba44b3c9037849bdba3d1134d30cb22be3d/registry/sdk/_pool/15be1f361636d0c8.json)

> An audio recorder object used for recording audio from the device microphone.
> Extends Ti.Proxy
> Platforms: both

Use the <Titanium.Media.createAudioRecorder> method to create an audio recorder.

Ensure to request the permissions for audio-recording before starting a new record-session. This can be done by using <Titanium.Media.hasAudioRecorderPermissions> to check whether audio-permissions are granted and <Titanium.Media.requestAudioRecorderPermissions> to request audio-permissions.

On Android, merge this permission into the existing `tiapp.xml` manifest before building. Request microphone access at runtime and start only after a grant. On iOS supply a meaningful `NSMicrophoneUsageDescription`.

```xml
<android xmlns:android="http://schemas.android.com/apk/res/android">
  <manifest>
    <uses-permission android:name="android.permission.RECORD_AUDIO" />
  </manifest>
</android>
```

The [14.0.1 native recorder](https://github.com/tidev/titanium-sdk/blob/14_0_1_GA/android/modules/media/src/java/ti/modules/titanium/media/AudioRecorderProxy.java#L60-L210), registry and release notes include Android format selection. [Tagged YAML](https://github.com/tidev/titanium-sdk/blob/14_0_1_GA/apidoc/Titanium/Media/AudioRecorder.yml#L54-L93) declares Android support since 14.1.0. Check the selected build and device.

Set both values **before** `start()`. Use the following constants under `Ti.Media` on Android.

- `AUDIO_FILEFORMAT_WAVE` always records `AUDIO_FORMAT_LINEAR_PCM` and ignores other compression choices.
- `AUDIO_FILEFORMAT_MP4`, `AUDIO_FILEFORMAT_3GPP` and `AUDIO_FILEFORMAT_AAC` use AAC when given linear PCM. Choices include `AUDIO_FORMAT_AAC`, `AUDIO_FORMAT_HE_AAC` and `AUDIO_FORMAT_AAC_ELD`.
- `AUDIO_FORMAT_AMR_NB` (mono 8 kHz) and `AUDIO_FORMAT_AMR_WB` (mono 16 kHz) are incompatible with the AAC file format.
- If the device rejects a format, check the log and `recording` after `start()`. If false, retry with the WAVE and linear PCM defaults. Handle a second failure without treating it as a saved recording. Stop an active recorder with `stop()` and retain the returned file as needed.

### Properties (unique: 5/8)
| Property | Type | Default | Platform | Description |
|----------|------|---------|----------|-------------|
| compression | Number | Ti.Media.AUDIO_FORMAT_LINEAR_PCM | both | Audio encoding. Android restrictions above. |
| format | Number | Android WAVE, Apple CAF | both | Audio file format. Android defaults to AUDIO_FILEFORMAT_WAVE, Apple to AUDIO_FILEFORMAT_CAF. |
| paused | Boolean | — | both | Indicates if the audio recorder is paused. |
| recording | Boolean | — | both | Indicates if the audio recorder is recording. |
| stopped | Boolean | — | both | Indicates if the audio recorder is stopped. |

### Methods (4)
| Method | Returns | Platform | Description |
|--------|---------|----------|-------------|
| pause(—) | void | both | Pauses the current audio recording. |
| resume(—) | void | both | Resumes a paused recording. |
| start(—) | void | both | Starts an audio recording. |
| stop(—) | Ti.Filesystem.File | both | Stops the current audio recording and returns the recorded audio file. |

## Ti.Media.Item
> [Titanium.Media.Item](https://titaniumsdk.com/docs/sdk/14.0/Titanium.Media.Item) · [14.0.1 JSON](https://github.com/tidev/titaniumsdk.com/blob/ba46bba44b3c9037849bdba3d1134d30cb22be3d/registry/sdk/_pool/fa1d49bf0743193c.json)

> A representation of a media item returned by [openMusicLibrary](https://titaniumsdk.com/docs/sdk/14.0/Titanium.Media) or [queryMusicLibrary](https://titaniumsdk.com/docs/sdk/14.0/Titanium.Media).
> Extends Ti.Proxy
> Platforms: ios

This is a read-only object that describes a single media item, not a playlist. Titanium does not support access to playlists.

`Item` objects cannot be created explicitly.  The [openMusicLibrary](https://titaniumsdk.com/docs/sdk/14.0/Titanium.Media) returns `Item` objects in its `success` callback function, while [queryMusicLibrary](https://titaniumsdk.com/docs/sdk/14.0/Titanium.Media) returns an array of `Item` objects.

### Properties (unique: 36/38)
| Property | Type | Default | Platform | Description |
|----------|------|---------|----------|-------------|
| albumArtist | String | — | ios | Artist credited for the album containing this item. |
| albumArtistPersistentID | Number | — | ios | The persistent identifier for an album artist. |
| albumPersistentID | Number | — | ios | The key for the persistent identifier for an album. |
| albumTitle | String | — | ios | Title of the album containing this item. |
| albumTrackCount | Number | — | ios | Number of tracks for the album containing this item. |
| albumTrackNumber | Number | — | ios | Track number for this item. |
| artist | String | — | ios | Artist credited for this item. |
| artwork | Ti.Blob | — | ios | Image for the item's artwork as a `Blob` object, or `null` if no artwork is available. |
| assetURL | String | — | ios | A URL pointing to the media item. |
| beatsPerMinute | Number | — | ios | The number of musical beats per minute for the media item. |
| bookmarkTime | String | — | ios | The user's place in the media item the most recent time it was played. |
| comments | String | — | ios | Textual information about the media item. |
| composer | String | — | ios | Composer of this item. |
| dateAdded | Date | — | ios | Date when the item was added to the music library. |
| discCount | Number | — | ios | Total number of discs for the album containing this item. |
| discNumber | Number | — | ios | Disc number for this item in the album. |
| genre | String | — | ios | Genre of this item. |
| genrePersistentID | Number | — | ios | The persistent identifier for a genre. |
| hasProtectedAsset | Boolean | — | ios | True if the item represents a protected asset. |
| isCloudItem | Boolean | — | ios | True if the media item is an iCloud item. |
| isCompilation | Boolean | — | ios | True if this item is part of a compilation album. |
| isExplicit | Boolean | — | ios | True if this item is marked as "Explicit". |
| lastPlayedDate | Date | — | ios | The most recent calendar date on which the user played the media item. |
| lyrics | String | — | ios | Lyrics for this item. |
| mediaType | Number | — | ios | The type of the media. |
| persistentID | String | — | ios | The key for the persistent identifier for the media item. |
| playCount | Number | — | ios | Number of times the item has been played. |
| playbackDuration | Number | — | ios | Length (in seconds) of this item. |
| playbackStoreID | Number | — | ios | Used to enqueue store tracks by their ID. |
| podcastTitle | String | — | ios | Title of a podcast item. |
| podcastPersistentID | Number | — | ios | The persistent identifier for an audio podcast. |
| rating | Number | — | ios | Rating for this item. |
| releaseDate | Date | — | ios | Date when this this item was released. |
| skipCount | Number | — | ios | Number of times this item has been skipped. |
| title | String | — | ios | Title of this item. |
| userGrouping | String | — | ios | Grouping information for the media item. |

## Ti.Media.MusicPlayer
> [Titanium.Media.MusicPlayer](https://titaniumsdk.com/docs/sdk/14.0/Titanium.Media.MusicPlayer) · [14.0.1 JSON](https://github.com/tidev/titaniumsdk.com/blob/ba46bba44b3c9037849bdba3d1134d30cb22be3d/registry/sdk/_pool/f3f292651bfc9b89.json)

> This object represents a music controller.
> Extends Ti.Proxy
> Platforms: ios

A `MusicPlayer` lets you manage and playback a queue of media [Item](https://titaniumsdk.com/docs/sdk/14.0/Titanium.Media.Item) objects.

To retrieve an instance of a MusicPlayer object, use either the

### Properties (unique: 5/7)
| Property | Type | Default | Platform | Description |
|----------|------|---------|----------|-------------|
| currentPlaybackTime | Number | — | ios | Current point in song playback, in seconds. |
| nowPlaying | Ti.Media.Item | — | ios | An `Item` object representing the currently playing media item. |
| playbackState | Number | — | ios | Playback state. |
| repeatMode | Number | — | ios | Repeat setting. |
| shuffleMode | Number | — | ios | Shuffle setting. |

### Methods (10)
| Method | Returns | Platform | Description |
|--------|---------|----------|-------------|
| pause(—) | void | ios | Pauses playback of the current media item. |
| play(—) | void | ios | Begins playback of the current media item. |
| seekBackward(—) | void | ios | Begins seeking backward in the currently playing media. |
| seekForward(—) | void | ios | Begins seeking forward in the currently playing media item. |
| setQueue(queue) | void | ios | Sets the media queue. |
| skipToBeginning(—) | void | ios | Skips to the beginning of the currently playing media item. |
| skipToNext(—) | void | ios | Skips to the next media item in the queue. |
| skipToPrevious(—) | void | ios | Skips to the previous media item in the queue. |
| stop(—) | void | ios | Stops playback of the current media queue. |
| stopSeeking(—) | void | ios | Ends a seek operation and returns to the previous playback state. See also: [seekForward](https://titaniumsdk.com/docs/sdk/14.0/Titanium.Media.MusicPlayer) and [seekBackward](https://titaniumsdk.com/docs/sdk/14.0/Titanium.Media.MusicPlayer). |

### Events (2)
| Event | Platform | Description |
|-------|----------|-------------|
| playingchange | ios | Fired when the currently playing media item changes. |
| statechange | ios | Fired when the music player's playback state changes. |

## Ti.Media.Sound
> [Titanium.Media.Sound](https://titaniumsdk.com/docs/sdk/14.0/Titanium.Media.Sound) · [14.0.1 JSON](https://github.com/tidev/titaniumsdk.com/blob/ba46bba44b3c9037849bdba3d1134d30cb22be3d/registry/sdk/_pool/8f4c261db31ec0c4.json)

> An object for playing basic audio resources.
> Extends Ti.Proxy
> Platforms: both

The `Sound` object loads the entire media resource in memory before playing.  If you need to support streaming, use the [AudioPlayer](https://titaniumsdk.com/docs/sdk/14.0/Titanium.Media.AudioPlayer) API.

You can control how the sound interacts with other system sounds by setting <Titanium.Media.audioSessionCategory>.

Use the <Titanium.Media.createSound> method to create a `Sound` object. You can play audio in any format supported by the target platform(s), as described in the following documents:

* [Android](https://developer.android.com/guide/topics/media/media-formats#core)
* [iOS](https://developer.apple.com/audio/)

### Properties (unique: 9/27)
| Property | Type | Default | Platform | Description |
|----------|------|---------|----------|-------------|
| allowBackground | Boolean | false | android | Determines whether the audio should continue playing even when its activity is paused. |
| audioType | Number | <Titanium.Media.AudioPlayer.AUDIO_TYPE_MEDIA> | android | Changes the audio-stream-type. |
| duration | Number | — | both | Duration of the audio resource. |
| looping | Boolean | false | both | Determines whether the audio should loop upon completion. |
| paused | Boolean | — | both | Indicates if the audio is paused. |
| playing | Boolean | — | both | Indicates if the audio is playing. |
| time | Number | — | both | Current playback position of the audio. |
| url | String | — | both | URL identifying the audio resource. |
| volume | Number | — | both | Volume of the audio from 0.0 (muted) to 1.0 (loudest). |

### Constants (15)
- **AUDIO_TYPE_\***: AUDIO_TYPE_ALARM, AUDIO_TYPE_SIGNALLING, AUDIO_TYPE_MEDIA, AUDIO_TYPE_NOTIFICATION, AUDIO_TYPE_RING, AUDIO_TYPE_VOICE
- **STATE_\***: STATE_BUFFERING, STATE_INITIALIZED, STATE_PAUSED, STATE_PLAYING, STATE_STARTING, STATE_STOPPED, STATE_STOPPING
- **STATE_WAITING_FOR_\***: STATE_WAITING_FOR_DATA, STATE_WAITING_FOR_QUEUE

### Methods (10)
| Method | Returns | Platform | Description |
|--------|---------|----------|-------------|
| isLooping(—) | Boolean | both | Returns the value of the [looping](https://titaniumsdk.com/docs/sdk/14.0/Titanium.Media.Sound) property. |
| isPaused(—) | Boolean | both | Returns the value of the [paused](https://titaniumsdk.com/docs/sdk/14.0/Titanium.Media.Sound) property. |
| isPlaying(—) | Boolean | both | Returns the value of the [playing](https://titaniumsdk.com/docs/sdk/14.0/Titanium.Media.Sound) property. |
| pause(—) | void | both | Pauses the audio. |
| play(—) | void | both | Starting playing the sound, or resume playing a paused sound. |
| release(—) | void | both | Releases all internal resources. |
| reset(—) | void | both | Resets the audio playback position to the beginning. |
| setLooping(looping) | void | both | Sets the value of the [looping](https://titaniumsdk.com/docs/sdk/14.0/Titanium.Media.Sound) property. |
| setPaused(paused) | void | ios | Sets the value of the [paused](https://titaniumsdk.com/docs/sdk/14.0/Titanium.Media.Sound) property. |
| stop(—) | void | both | Stops playing the audio and resets the playback position to the beginning of the clip. |

### Events (5)
| Event | Platform | Description |
|-------|----------|-------------|
| change | android | Fired when the state of the playback changes. |
| complete | both | Fired when the audio has finished playing. |
| error | both | Fired when an error occurs while playing the audio. |
| interrupted | ios | Fired when audio playback is interrupted by the device. |
| resume | ios | Fired when audio playback is resumed after an interruption. |

## Ti.Media.SystemAlert
> [Titanium.Media.SystemAlert](https://titaniumsdk.com/docs/sdk/14.0/Titanium.Media.SystemAlert) · [14.0.1 JSON](https://github.com/tidev/titaniumsdk.com/blob/ba46bba44b3c9037849bdba3d1134d30cb22be3d/registry/sdk/_pool/b89c3fb310eec48e.json)

> An object for playing system sounds.
> Extends Ti.Proxy
> Platforms: ios

You can use this module to provide audible system alerts.

You can use it to play short (30 seconds or shorter) sounds. The interface does not provide level, positioning, looping, or timing control, and does not support simultaneous playback: You can play only one sound at a time.

This module differs from the Sound module because it honors the ringtone volume, not the Music volume.

Use the <Titanium.Media.createSystemAlert> method to create a `SystemAlert` object.

Know more about [System Sound Services](https://developer.apple.com/reference/audiotoolbox/1657326-system_sound_services).

### Properties (unique: 1/3)
| Property | Type | Default | Platform | Description |
|----------|------|---------|----------|-------------|
| url | String | — | ios | URL identifying the audio resource. |

### Methods (1)
| Method | Returns | Platform | Description |
|--------|---------|----------|-------------|
| play(—) | void | ios | Start playing the system alert. |

## Ti.Media.VideoPlayer
> [Titanium.Media.VideoPlayer](https://titaniumsdk.com/docs/sdk/14.0/Titanium.Media.VideoPlayer) · [14.0.1 JSON](https://github.com/tidev/titaniumsdk.com/blob/ba46bba44b3c9037849bdba3d1134d30cb22be3d/registry/sdk/_pool/54707e81ac144bdc.json)

> A native control for playing videos.
> Extends Ti.UI.View
> Platforms: both

The video player is a native view that can be used to play videos, either stored locally or streamed from a web server. The player can occupy the full screen, or can be used as a view that can be added to other views.

Use the <Titanium.Media.createVideoPlayer> method to create a video player.

All platforms support specifying the video content as a URL, either to a local file or a remote stream. This is done by setting the [url](https://titaniumsdk.com/docs/sdk/14.0/Titanium.Media.VideoPlayer) property.

### iOS Implementation Notes

On iOS, video content can also be specified as a [Blob](https://titaniumsdk.com/docs/sdk/14.0/Titanium.Blob) or [File](https://titaniumsdk.com/docs/sdk/14.0/Titanium.Filesystem.File) object using the [media](https://titaniumsdk.com/docs/sdk/14.0/Titanium.Media.VideoPlayer) property.

14.0 overview, setup, examples and version restrictions: [official Titanium.Media.VideoPlayer API](https://titaniumsdk.com/docs/sdk/14.0/Titanium.Media.VideoPlayer).

### Properties (unique: 27/100)
| Property | Type | Default | Platform | Description |
|----------|------|---------|----------|-------------|
| allowsAirPlay | Boolean | — | ios | Whether or not the current movie can be played on a remote device. |
| autoplay | Boolean | true | both | Indicates if a movie should automatically start playback. |
| autoHide | Boolean | false | android | Indicates if player is hidden by default and shown when its ready. |
| backgroundView | Ti.UI.View | — | ios | Sets the background view for customization which is always displayed behind movie content. |
| currentPlaybackTime | Number | — | both | Current playback time of the current movie in milliseconds. |
| duration | Number | 0 | both | The duration of the current movie in milliseconds, or 0.0 if not known. |
| endPlaybackTime | Number | 0 | both | The end time of movie playback, in milliseconds. |
| fairPlayConfiguration | FairPlayConfiguration | — | ios | Handle DRM-encrypted video assets using the [Apple FairPlay Streaming API](https://developer.apple.com/streaming/fps/). |
| fullscreen | Boolean | false | android | Determines if the movie is presented in the entire screen (obscuring all other application content). |
| initialPlaybackTime | Number | 0 | both | The start time of movie playback, in milliseconds. |
| loadState | Number | — | both | Returns the network load state of the movie player. |
| media | Ti.Blob \| Ti.Filesystem.File \| String | — | ios | Media object to play, as either a `Ti.Filesystem.File`, a `Ti.Blob`, or an URL `String`. |
| mediaControlStyle | Number | System default video controls (<Titanium.Media.VIDEO_CONTROL_DEFAULT>). | android | The style of the playback controls. |
| mediaTypes | String | <Titanium.Media.VIDEO_MEDIA_TYPE_VIDEO> | ios | The type of media in the player's current item first track. |
| moviePlayerStatus | Number | — | ios | Returns the status of the movie player. |
| naturalSize | MovieSize | — | ios | Returns the natural size of the movie. |
| speed | Number | — | android | Playback speed of the video. |
| overlayView | Ti.UI.View | — | ios | Use the overlay view to add additional custom views between the video content and the controls. |
| pictureInPictureEnabled | Boolean | true | ios | Whether or not the receiver allows Picture in Picture playback. |
| playableDuration | Number | 0 | both | Currently playable duration of the movie, in milliseconds, for progressively downloaded network content, or 0.0 if not known. |
| playbackState | Number | — | both | Current playback state of the video player. |
| playing | Boolean | — | both | Boolean to indicate if the player has started playing. |
| repeatMode | Number | Titanium.Media.VIDEO_REPEAT_MODE_NONE | both | Determines how the movie player repeats when reaching the end of playback. |
| scalingMode | Number | <Titanium.Media.VIDEO_SCALING_RESIZE_ASPECT> on Android, <Titanium.Media.VIDEO_SCALING_RESIZE> on iOS | both | Determines how the content scales to fit the view. |
| showsControls | Boolean | true | both | Whether or not the receiver shows playback controls. Default is true. |
| url | String | — | both | URL of the media to play. |
| volume | Number | 1 | both | Volume of the audio portion of the video. |

### Methods (6)
| Method | Returns | Platform | Description |
|--------|---------|----------|-------------|
| cancelAllThumbnailImageRequests(—) | void | both | Cancels all pending asynchronous thumbnail requests. |
| pause(—) | void | both | Pauses playing the video. |
| play(—) | void | both | Starts playing the video. |
| release(—) | void | both | Releases the internal video resources immediately. |
| requestThumbnailImagesAtTimes(times, option, callback) | void | both | Asynchronously request thumbnail images for one or more points in time in the video. |
| stop(—) | void | both | Stops playing the video. |

### Events (16)
| Event | Platform | Description |
|-------|----------|-------------|
| click | android | Fired when the device detects a click against the view. |
| singletap | android | Fired when the device detects a single tap against the view. |
| touchcancel | android | Fired when a touch event is interrupted by the device. |
| touchend | android | Fired when a touch event is completed. |
| touchmove | android | Fired as soon as the device detects movement of a touch. |
| buffer | android | Video loading/buffering; payload `percentage: Number` reports buffered/loaded percentage. Since 14.0.0. |
| complete | both | Fired when movie playback ends or a user exits playback. |
| durationavailable | both | Fired when the video duration is available. |
| error | both | Fired when movie playback encounters an error. |
| load | both | Fired when the movie play loads. |
| loadstate | both | Fired when the network [loadState](https://titaniumsdk.com/docs/sdk/14.0/Titanium.Media.VideoPlayer) changes. |
| naturalsizeavailable | ios | Fired when the natural size of the current movie is determined. |
| playbackstate | both | Fired when the [playbackState](https://titaniumsdk.com/docs/sdk/14.0/Titanium.Media.VideoPlayer) changes. |
| playing | both | Fired when the currently playing movie changes. |
| preload | android | Fired when the movie has preloaded and is ready to play. |
| resize | ios | Fired when the movie player is resized. |

### Related Types

#### FairPlayConfiguration
> An object representing a FairPlay Streaming configuration.

| Property | Type | Description |
|----------|------|-------------|
| licenseURL | String | The FairPlay Streaming license URL to handle the server-side authentication flow. |
| certificate | Ti.Blob | The FairPlay Streaming public certificate to authenticate the content key request. |

#### MovieSize
> Simple object used to describe the size of a movie.

| Property | Type | Description |
|----------|------|-------------|
| width | Number | Width of the movie. |
| height | Number | Height of the movie. |

---

