# SDK 14.0.1 release notes

Released December 2, 2026. See [compatibility](compatibility-matrix.md) for toolchain requirements and the [14.0.0](sdk-release-notes-14.0.0.md) and [13.4.1](sdk-release-notes-13.4.1.md) notes for earlier releases. The [official registry notes](https://github.com/tidev/titaniumsdk.com/blob/ba46bba44b3c9037849bdba3d1134d30cb22be3d/registry/sdk/14.0.1/release-notes.md) follow in full.

## About this release

Titanium SDK 14.0.1 is a patch release of the SDK, addressing high-priority issues from previous releases.

As of this GA release, the previous Titanium SDK patch release (14.0.0) is no longer supported.

To install this release, run:

```bash
ti sdk i 14.0.1.GA
```

## Community Credits

* Michael Gangolf
  * keep header/footerView in safeArea in TableView/ListView ([fed574e](https://github.com/tidev/titanium-sdk/commit/fed574e5c4c7b7dafb98c2f7b90996efc9b50f9b))
  * ignore undefined windowFlags and uiFlags ([954d3fc](https://github.com/tidev/titanium-sdk/commit/954d3fcb3090a3f33a26c23f5d7392b74dd076d9))
  * keep borderRadius below a software layer ([3248aac](https://github.com/tidev/titanium-sdk/commit/3248aac94a07de8bd6c21631675c036a5287ca3b))
  * audio format parity for AudioRecorder ([1e433ee](https://github.com/tidev/titanium-sdk/commit/1e433ee941bb5a8a21f3df2e93a2d9efadf591b1))
  * replace tidev URLs with titaniumsdk ([aebcd3d](https://github.com/tidev/titanium-sdk/commit/aebcd3d84ddd280288a30a093e2cf653fe0be0e8))
  * improve borderRadius, resorting and reflection code ([ed28bb2](https://github.com/tidev/titanium-sdk/commit/ed28bb28d5f025ed0add1c60ab120f5b8282d0f5))
  * new widget: Ti.UI.Android.RadioButtons ([ca7f098](https://github.com/tidev/titanium-sdk/commit/ca7f09857d7b7b3ddaf162c796869c71eb64012c))
  * touchEnabled for ListView ([cabd289](https://github.com/tidev/titanium-sdk/commit/cabd289acbbc1a744de588a5ce6ea4004a628fcf))
  * add font property to Ti.UI.ButtonBar ([851652b](https://github.com/tidev/titanium-sdk/commit/851652be6e0cb5a01ad9954157da18a2f3ab5ffe))
  * build with Xcode 27.2 ([1c38881](https://github.com/tidev/titanium-sdk/commit/1c38881bfe06cd06f0e1b96af59a1e1593ef02c0))
  * skip and cache color resource lookups in TiColorHelper ([11841bc](https://github.com/tidev/titanium-sdk/commit/11841bc317dd6d0c722a4a8a2bf5813191e7e3a9))
  * load ImageView resource images for the overridden light/dark mode ([79e0967](https://github.com/tidev/titanium-sdk/commit/79e0967b3b90c3b85601c2a687840953ac95cea3))
  * import platform commands as file URLs on Windows ([ea7856d](https://github.com/tidev/titanium-sdk/commit/ea7856dda63767e3508fb9434be20bbc592c164b))

* Hans Knöchel
  * describe the release flow in releasing-the-sdk.md ([ac9ce51](https://github.com/tidev/titanium-sdk/commit/ac9ce5168fd0935d4af12656ee54f304845eb81f))
  * fix unresolved apidoc references ([ce35f21](https://github.com/tidev/titanium-sdk/commit/ce35f21fb66b972f0ca5daab236a2f7e7aef2aa8))

* Matt Delmarter
  * size table and list rows inside the side safe area ([82493ba](https://github.com/tidev/titanium-sdk/commit/82493ba34ce829812f7b65b676a8c397f2d02dff))

* Prashant Saini
  * lay out ScrollView content within safe-area insets (left/right) ([6b1bec9](https://github.com/tidev/titanium-sdk/commit/6b1bec91865ccdeb240d613cfa64468924d5a85c))
  * fix safeAreaPadding values when ActionBar is present ([577283c](https://github.com/tidev/titanium-sdk/commit/577283c7b3dcf96c2e297e6329ea15ab03baf890))

* Josh Lambert
  * do not convert unused callback return values to Java ([dfb5847](https://github.com/tidev/titanium-sdk/commit/dfb584760855588748ce16385fb30e9d0b1252ea))
  * pass the device id to the integration test build ([5205906](https://github.com/tidev/titanium-sdk/commit/5205906f1dd29c8cc61dc131e00b8c802e7798a0))

* Marc Bender
  * codec.nativeByteOrder, 2DMatrix apiName, app.proximityDetection round-trip ([76e2975](https://github.com/tidev/titanium-sdk/commit/76e29756320167090a2fb9e22630e07955f02fde))

* Chris Barber
  * date the draft announcement like its release note ([00d3a5d](https://github.com/tidev/titanium-sdk/commit/00d3a5d9567c2e54396ef7cb601e80615ef58f83))
  * open the release PR before approval and finish the site after it ([0311bd8](https://github.com/tidev/titanium-sdk/commit/0311bd8e325cf8f6e8cc17acd95504b3a91a8b34))
  * Revise README for updated TiDev links and information ([7e14377](https://github.com/tidev/titanium-sdk/commit/7e14377c92716e98ded4257aff6c52449db6a057))

## Bug Fixes

### Android platform

* do not convert unused callback return values to Java ([dfb5847](https://github.com/tidev/titanium-sdk/commit/dfb584760855588748ce16385fb30e9d0b1252ea))
* fix safeAreaPadding values when ActionBar is present ([577283c](https://github.com/tidev/titanium-sdk/commit/577283c7b3dcf96c2e297e6329ea15ab03baf890))
* ignore undefined windowFlags and uiFlags ([954d3fc](https://github.com/tidev/titanium-sdk/commit/954d3fcb3090a3f33a26c23f5d7392b74dd076d9))
* keep borderRadius below a software layer ([3248aac](https://github.com/tidev/titanium-sdk/commit/3248aac94a07de8bd6c21631675c036a5287ca3b))
* load ImageView resource images for the overridden light/dark mode ([79e0967](https://github.com/tidev/titanium-sdk/commit/79e0967b3b90c3b85601c2a687840953ac95cea3))
* skip and cache color resource lookups in TiColorHelper ([11841bc](https://github.com/tidev/titanium-sdk/commit/11841bc317dd6d0c722a4a8a2bf5813191e7e3a9))
* touchEnabled for ListView ([cabd289](https://github.com/tidev/titanium-sdk/commit/cabd289acbbc1a744de588a5ce6ea4004a628fcf))

### Multiple platforms

* import platform commands as file URLs on Windows ([ea7856d](https://github.com/tidev/titanium-sdk/commit/ea7856dda63767e3508fb9434be20bbc592c164b))

### iOS platform

* codec.nativeByteOrder, 2DMatrix apiName, app.proximityDetection round-trip ([76e2975](https://github.com/tidev/titanium-sdk/commit/76e29756320167090a2fb9e22630e07955f02fde))
* keep header/footerView in safeArea in TableView/ListView ([fed574e](https://github.com/tidev/titanium-sdk/commit/fed574e5c4c7b7dafb98c2f7b90996efc9b50f9b))
* lay out ScrollView content within safe-area insets (left/right) ([6b1bec9](https://github.com/tidev/titanium-sdk/commit/6b1bec91865ccdeb240d613cfa64468924d5a85c))
* size table and list rows inside the side safe area ([82493ba](https://github.com/tidev/titanium-sdk/commit/82493ba34ce829812f7b65b676a8c397f2d02dff))

## Features

### Multiple platforms

* add font property to Ti.UI.ButtonBar ([851652b](https://github.com/tidev/titanium-sdk/commit/851652be6e0cb5a01ad9954157da18a2f3ab5ffe))

### Android platform

* audio format parity for AudioRecorder ([1e433ee](https://github.com/tidev/titanium-sdk/commit/1e433ee941bb5a8a21f3df2e93a2d9efadf591b1))
* improve borderRadius, resorting and reflection code ([ed28bb2](https://github.com/tidev/titanium-sdk/commit/ed28bb28d5f025ed0add1c60ab120f5b8282d0f5))
* new widget: Ti.UI.Android.RadioButtons ([ca7f098](https://github.com/tidev/titanium-sdk/commit/ca7f09857d7b7b3ddaf162c796869c71eb64012c))

## SDK Module Versions

| Module      | Android version | iOS Version |
| ----------- | --------------- | ----------- |
| facebook | 15.0.0 | 16.0.0 |
| ti.map | 5.7.0 | 7.3.1 |
| ti.webdialog | 2.5.0 | 3.0.2 |
| ti.playservices | 18.6.0 | n/a |
| ti.identity | 3.2.0 | 5.0.0 |
| urlSession | n/a | 4.0.1 |
| ti.coremotion | n/a | 4.0.1 |
| ti.applesignin | n/a | 3.1.2 |
| hyperloop | 8.0.1 | 8.0.1 |
