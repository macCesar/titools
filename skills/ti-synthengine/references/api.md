> Source snapshot: official TiSynthEngine documentation at commit `a58b89253a9b0e6172c72b4dd83c169f23b01e59` (2026-12-28). Published module 2.1.0. Upstream `documentation/api.md` SHA-256: `8b7e9e5f05eac84bb4966bd04d800b478842df20259226809c8a886c7fbcb7f0`.

# API reference

Module id: `ti.synthengine`

Module version: `2.1.0`. Read the [Sound object reference](sound-api.md) for reusable definitions, playback controls and property units. This page documents the global controls and direct native parameters behind those interpretations.

Android and iOS expose the same public methods and waveform values. Pattern controls emit `end`; direct native sequences emit `sequenceend`. Option objects are strict: an unknown key is rejected with `unsupported_option`. Reported metadata and rejection diagnostics have platform differences; this reference does not promise sample-identical rendering between Android and iOS.

<!-- TOC-START -->
## Contents

- [Sound interface](#sound-interface)
- [Native attack variation](#native-attack-variation)
- [Return values](#return-values)
- [`getDefaults()`](#getdefaults)
- [Limits](#limits)
- [`start(options)`](#startoptions)
- [`noteOn(options)`](#noteonoptions)
- [`noteOff(options)`](#noteoffoptions)
- [`updateNote(options)`](#updatenoteoptions)
- [`updateVoice(options)` (deprecated)](#updatevoiceoptions-deprecated)
- [`playTone(options)`](#playtoneoptions)
- [`repeatTone(options)`](#repeattoneoptions)
- [Finite-tone repetition](#finite-tone-repetition)
- [Native sequence transport](#native-sequence-transport)
- [`setMasterProcessing(options)`](#setmasterprocessingoptions)
- [Additional voice modulation](#additional-voice-modulation)
- [`playChord(options)`](#playchordoptions)
- [Expressive controls](#expressive-controls)
- [`setVolume(options)`](#setvolumeoptions)
- [`stopAll()`](#stopall)
- [`shutdown()`](#shutdown)
- [`sequenceend` event](#sequenceend-event)
- [Strict validation](#strict-validation)
- [Native distance attenuation](#native-distance-attenuation)
- [Binaural front-plane positioning](#binaural-front-plane-positioning)
- [`getStats()`](#getstats)
- [`enableStats()` and `disableStats()`](#enablestats-and-disablestats)
- [`setStatsEnabled(enabled)` (deprecated)](#setstatsenabledenabled-deprecated)
- [`resetStats()`](#resetstats)
- [Routing and voice priority](#routing-and-voice-priority)

<!-- TOC-END -->

## Sound interface

| Method | Result |
| --- | --- |
| `getContract()` | Installed module version, capabilities, units and structural property allowlists |
| `createSound({ name?, sound?, playback? })` | A reusable validated Sound; no audio starts |
| `Sound.play(changes?)` | Finite acceptance or an independent note/repetition/pattern control |
| `Sound.noteOn(changes?)` | One held-note control, or `false` on operational rejection |
| `Sound.set({ sound?, playback? })` | Atomic stored revision for future executions |
| `Sound.getPreset()` | Detached authored definition |
| Note `update(changes)`, `noteOff()` | Edit or release that held note |
| `bindDistance(noteOrNotes, options)` | Apply [native distance attenuation](#native-distance-attenuation) to held notes |
| `unbindDistance(noteOrNotes)` | Remove the selected distance multipliers |
| Repetition `update(changes)`, `stop()` | Edit future finite attacks or cancel repetition |
| Pattern `update(changes)`, `stop()`, `getState()` | Edit, stop or inspect that pattern |
| Pattern `addEventListener('end', fn)`, `removeEventListener('end', fn)` | Subscribe to that pattern's completion or stopping |
| `setProcessing(options)` | Shared effects with delay `time` and reverb `decay` in milliseconds |
| `setVolume(number)`, `setTempo(number)` | Global gain and beats per minute |

Sound definitions split synthesis into `sound` and execution defaults into `playback`. `play()` and `noteOn()` accept flat temporary overrides. Invalid configurations throw before publication; operational playback rejection returns `false`. Finite events end naturally without individual controls. Shutdown invalidates controls while definitions remain reusable.

The [Sound reference](sound-api.md) supplies all properties, defaults, units and interpretation restrictions. The direct native methods below remain supported and document the validators and rendering parameters behind each interpretation. Use the [upgrade guide](upgrade-2.0.0.md) for method mappings.

## Native attack variation

The optional `variation` dictionary is accepted by `playTone`, `repeatTone`, `playChord`, `noteOn`, sequence `voice` and step `overrides`. Both platforms advertise `capabilities.variation: true` and `variationSchemaVersion: 1`; consumers must require both before sending the dictionary. See [native variation](native-variation.md) for fields, source restrictions, seeds and examples. Native `amount` is linear; Studio divides its displayed percentage by 100. `updateNote` rejects the dictionary. An override replaces the whole inherited dictionary, and an amount-zero dictionary still validates its ranges.

## Return values

`start`, `playTone`, `playChord`, `noteOn`, `noteOff`, `updateNote`, `updateVoice`, `updateTone`, `stopTone`, `setVolume`, `setTempo`, `updateSequence`, `stopSequence` and `setMasterProcessing` return a Boolean. `repeatTone` returns a positive tone identifier, or 0 when rejected. Its required `intervalMs` is an integer from 1 to 60,000 ms. `playSequence` returns a positive sequence identifier, or 0 when rejected. `true` means the request was accepted. `false` means validation failed, the engine was unavailable, or the native command queue was full.

`enableStats`, `disableStats` and the deprecated `setStatsEnabled` also return Boolean acceptance. `stopAll`, `resetStats` and `shutdown` do not return a value. `getDefaults` returns the contract object described below. `getStats` returns a new statistics snapshot. `getSequenceState` returns the applied sequence state or `null`.

## `getDefaults()`

Returns the installed contract without starting the audio stream.

```javascript
var contract = synth.getDefaults()
```

The shared result in TiSynth 2.1.0 has this shape; Android adds the platform metadata described below. `version` identifies the installed module, with no independent API version:

```javascript
{
  version: '2.1.0',
  capabilities: { variation: true, toneRepetition: true, distanceAttenuation: true, spatialTracking: true },
  variationSchemaVersion: 1,
  defaults: {
    maxVoices: 8,
    maxSequences: 1,
    timeUnit: 'beats',
    gate: 0.8,
    loop: false,
    bus: 'effects',
    priority: 0,
    mixingProfile: 'conservative',
    audioSession: 'playback',
    frequency: 440,
    duration: 500,
    attack: 50,
    release: 50,
    volume: 1,
    waveType: 0,
    pan: 0,
    panEnd: 0,
    frequencyEnd: 0,
    lfoFreq: 0,
    lfoDepth: 0,
    noiseRate: 0,
    noiseRateEnd: 0,
    lowPassHz: 0,
    pulseWidth: 0.5,
    pulseWidthEnd: 0,
    waveTable: [],
    bitDepth: 0,
    panSpread: 0,
    bpm: 120,
    swing: 0,
    stepDuration: 0.25,
    decay: 0,
    sustain: 1,
    filterType: 'none',
    filterHz: 1000,
    filterHzEnd: 0,
    filterQ: 0.7071,
    fmRatio: 1,
    fmDepth: 0,
    detune: 0
  },
  limits: { /* ranges listed below */ },
  mixingProfiles: ['conservative', 'raw', 'balanced', 'speakerSafe'],
  audioSessions: ['playback', 'ambient'],
  buses: ['music', 'effects', 'ui', 'ambience'],
  filterTypes: ['none', 'lowpass', 'highpass', 'bandpass'],
  waveTypes: {
    SINE: 0,
    SQUARE: 1,
    SAWTOOTH: 2,
    TRIANGLE: 3,
    NOISE: 4,
    WAVETABLE: 5
  }
}
```

`fmDepthEnd`, `detunes`, `spatialX` and `spatialY` have no reported default: their presence changes how the call is interpreted. Supplying a spatial coordinate enables binaural; the other coordinate then defaults to 0 internally. The maximum frequency is `sampleRate * 0.45`. Before the stream opens, the reported fallback is 19,845 Hz. Read the object again after `start()` if the precise device limit matters.

Both platforms report `capabilities.variation: true` and `variationSchemaVersion: 1`. Android also reports `nativeSequence`, `masterProcessing` and `modulations` capability flags and `limits.stepDurationMs`. iOS omits those three flags and `limits.stepDurationMs` while implementing the corresponding methods and millisecond sequences. Detect a required core method with `typeof synth.playSequence === 'function'` (and the other methods your feature needs); require the capability/schema pair specifically for variation. Both platforms report `limits.maxSequences`, `limits.priority` and `limits.effectSend`. `limits.stepDuration` is in beats on both platforms; millisecond sequences accept `4000 / sampleRate` through 60,000 even when `limits.stepDurationMs` is absent.

## Limits

All ranges include their endpoints. `getDefaults().limits` uses `{ min, max }` objects. Sweep targets and array elements share the corresponding base range: `panEnd`/`pans[]` use `pan`, `frequencyEnd` accepts 0 through the frequency maximum, but only targets of at least 1 Hz enable a sweep (values below 1 disable it), `noiseRateEnd` uses `noiseRate`, `filterHzEnd` uses `filterHz` plus disabled value 0, `fmDepthEnd` uses `fmDepth`, and `detunes[]` uses `detune`. The sample-count key is `waveTableSamples`; there is no `limits.waveTable` object.

| Field                       |             Minimum |             Maximum | Unit or rule                                                              |
| --------------------------- | ------------------: | ------------------: | ------------------------------------------------------------------------- |
| `maxToneRepetitions`        |                   1 |                  32 | fixed independent repetition capacity                                     |
| `intervalMs`                |                   1 |              60,000 | integer milliseconds between finite-tone attacks                          |
| `maxSequences`              |                   1 |                   4 | preallocated sequence capacity                                            |
| `priority`                  |                   0 |                   3 | integer admission priority                                                |
| `effectSend`                |                   0 |                   1 | explicit processed share                                                  |
| `maxVoices`                 |                   1 |                  32 | integer voices                                                            |
| `frequency`                 |                   1 | `sampleRate * 0.45` | Hz                                                                        |
| `duration`                  |                   1 |              60,000 | integer ms, including timed-event duration                                |
| `attack`                    |                   0 |               2,000 | integer ms; must be less than duration                                    |
| `release`                   |                   0 |               4,000 | integer ms; must fit after attack                                         |
| `volume`                    |                   0 |                   2 | event or master multiplier                                                |
| `waveType`                  |                   0 |                   5 | integer waveform value                                                    |
| `sequenceSteps`             |                   1 |                 512 | object steps                                                              |
| `pan`, `panEnd`, `pans[]`   |                  -1 |                   1 | left to right                                                             |
| `spatialX`, `spatialY`      |                  -1 |                   1 | initial binaural direction; omitted unless enabled                        |
| `panSpread`                 |                   0 |                   1 | chord stereo width                                                        |
| `frequencyEnd`              |                   0 | `sampleRate * 0.45` | Hz; values below 1 disable the sweep                                      |
| `lfoFreq`                   |                   0 |              20,000 | Hz; 0 disables vibrato                                                    |
| `lfoDepth`                  |                   0 |              20,000 | Hz                                                                        |
| `noiseRate`, `noiseRateEnd` |                   0 | `sampleRate * 0.45` | Hz; 0 selects white noise or disables the sweep                           |
| `lowPassHz`                 |                   0 | `sampleRate * 0.45` | Hz; 0 disables the filter                                                 |
| `pulseWidth`                |                0.05 |                0.95 | fraction of a square-wave cycle                                           |
| `pulseWidthEnd`             |           0 or 0.05 |                0.95 | 0 disables the sweep                                                      |
| `waveTable`                 |           2 samples |          64 samples | each value must be from -1 to 1; count range is `limits.waveTableSamples` |
| `bitDepth`                  |              0 or 2 |                  16 | integer bits; 0 disables quantization                                     |
| `bpm`                       |                  20 |                 300 | beats per minute                                                          |
| `swing`                     |               -0.75 |                0.75 | alternating timing offset                                                 |
| `stepDuration`              |   `20 / sampleRate` |                 300 | beats; returned by both platforms                                         |
| `stepDurationMs`            | `4000 / sampleRate` |              60,000 | ms; returned by Android only, accepted in ms sequences on both            |
| `decay`                     |                   0 |               4,000 | integer ms; `attack` plus `decay` must fit in the event                   |
| `sustain`                   |                   0 |                   1 | level held after the decay                                                |
| `filterHz`                  |                  20 | `sampleRate * 0.45` | Hz                                                                        |
| `filterHzEnd`               |             0 or 20 | `sampleRate * 0.45` | Hz; 0 disables the sweep                                                  |
| `filterQ`                   |                 0.5 |                  10 | resonance                                                                 |
| `fmRatio`                   |                 0.1 |                  16 | modulator frequency divided by carrier frequency                          |
| `fmDepth`, `fmDepthEnd`     |                   0 |                  10 | modulation index in radians                                               |
| `detune`, `detunes[]`       |               -1200 |                1200 | cents                                                                     |

## `start(options)`

Starts the native stream. Calling it again while the engine is running returns `true` without rebuilding the stream.

| Key             | Type    | Default        | Description                                                                                                                              |
| --------------- | ------- | -------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| `maxSequences`  | integer | `1`            | Preallocated simultaneous sequence capacity, from 1 to 4.                                                                                |
| `maxVoices`     | integer | `8`            | Size of the voice pool, from 1 to 32.                                                                                                    |
| `mixingProfile` | string  | `conservative` | `conservative`, `balanced`, `speakerSafe` or `raw`. Matching is case-insensitive.                                                        |
| `audioSession`  | string  | `playback`     | iOS session category: `playback` or `ambient`. Matching is case-insensitive. Android validates the value and does not change its output. |

Options are validated even when the engine is already running; a second call with invalid options still returns `false`.

The profile, voice capacity and audio session stay fixed for the session. Call `shutdown()` before starting again with different values.

On iOS, `playback` ignores the silent switch and interrupts other apps' audio. `ambient` is muted by the silent switch and mixes with other apps' audio. The module applies the category again when it resumes after a route change.

## `noteOn(options)`

Starts a sustained native voice. Check `typeof synth.noteOn === 'function'`, `noteOff` and `updateNote` before enabling their controls. Read the installed module version from `getDefaults().version`. The note has no duration limit and needs no JavaScript timer to remain held.

| Field                                   | Rule                                                                                                                               |
| --------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| `voiceId`                               | Required positive integer, 1-2,147,483,647, supplied by the app.                                                                   |
| `frequency`, `note`                     | Optional mutually exclusive pitch; default 440 Hz, same ranges as playTone.                                                        |
| `attack`, `decay`, `sustain`, `release` | ADSR configuration for this attack; release begins only on noteOff. Same individual ranges as playTone, without a duration budget. |
| `volume`                                | Initial voice level, 0-2; default 1.                                                                                               |
| `waveType`                              | One of the six waveTypes; fixed for this attack.                                                                                   |
| `pan`                                   | Initial stereo position, −1…1. Conflicts with spatial coordinates.                                                                 |
| `lfoFreq`, `lfoDepth`                   | Initial vibrato, 0-20,000 Hz; default 0.                                                                                           |
| `noiseRate`, `lowPassHz`                | Initial noise clock / one-pole cutoff, 0 through the frequency maximum; default 0.                                                 |
| `pulseWidth`                            | Initial square-wave duty cycle, 0.05-0.95; default 0.5.                                                                            |
| `waveTable`                             | Fixed table of 2-64 samples in −1…1; required for WAVETABLE.                                                                       |
| `bitDepth`                              | Fixed amplitude quantization, 0 or integer 2-16; default 0.                                                                        |
| `filterType`                            | Fixed none/lowpass/highpass/bandpass; default none.                                                                                |
| `filterHz`, `filterQ`                   | Initial cutoff and Q; a non-none filter type is required.                                                                          |
| `fmRatio`, `fmDepth`                    | Initial sine FM; same rules and ranges as playTone.                                                                                |
| `detune`                                | Initial pitch offset in cents, −1200…1200; default 0.                                                                              |
| `spatialX`, `spatialY`                  | Initial binaural position in −1…1; omitted for stereo.                                                                             |
| `modulations`                           | Up to two native LFOs; see Additional voice modulation.                                                                            |
| `bus`                                   | Category: music, effects (default), ui or ambience.                                                                                |
| `effectSend`                            | Optional explicit processed share 0-1, replacing category selection.                                                               |
| `priority`                              | Integer admission priority 0-3, default 0.                                                                                         |
| `variation`                             | Optional attack-only ranges; see Native attack variation.                                                                          |

No `duration` or temporal `*End` targets are accepted. Source, table, filter type and envelope configuration require a new attack; compatible position controls can be updated. Other initial defaults and cross-field validation rules match `playTone`.

Sustained voices apply a minimum 3 ms attack and release edge to prevent a hard gate when the requested time is 0-2 ms. Longer ADSR times are unchanged. Timed tones retain their duration-budget envelope behavior; sequence notes release from their current envelope level at their gate/length deadline.

The app supplies IDs and should never reuse one during its session. Reusing an active ID explicitly replaces that attack, snapshots a 6 ms fade tail and uses at least 6 ms attack for the replacement. Within priority-eligible candidates in a full pool, release voices are replaced first, then the oldest attack. Timed-only events retain their existing replacement policy and sound. A former ID cannot control its replacement.

Repeating a public sustained note can inherit the oscillator phase and pre-envelope filter history of the newest compatible note still releasing at the same pitch. This prevents a fresh phase reset from cancelling its release tail. Each note keeps its own ID, envelope, gain and release. Compatibility requires stable matching oscillator, vibrato and filter settings; changing parameters or the two optional LFOs retain independent starts. Simultaneously held unisons, native transport notes and timed calls retain their existing phase policy.

## `noteOff(options)`

| Field     | Rule                                        |
| --------- | ------------------------------------------- |
| `voiceId` | Required positive integer, 1-2,147,483,647. |

Begins release from the current level, including during attack or decay. Repeated release requests never restart or lengthen a release. An ended or stolen ID is a no-op. `true` reports validation and queue publication, not proof of an audible voice. On `false` from a full queue, an instrument should retry twice at 16 ms intervals, then shut down and report failure if release still cannot be published.

## `updateNote(options)`

| Field                    | Rule                                                                             |
| ------------------------ | -------------------------------------------------------------------------------- |
| `voiceId`                | Required positive integer, 1-2,147,483,647.                                      |
| `frequency`, `note`      | Mutually exclusive target pitch. Same frequency/note ranges as playTone.         |
| `volume`                 | Target voice level, 0-2.                                                         |
| `filterHz`, `filterQ`    | Target cutoff/Q; only for a voice that started with a resonant filter.           |
| `lfoFreq`, `lfoDepth`    | Target vibrato rate/deviation, 0-20,000 Hz.                                      |
| `pulseWidth`             | Target duty cycle, 0.05-0.95; only for a square voice.                           |
| `fmRatio`, `fmDepth`     | Target FM ratio 0.1-16 / depth 0-10; only for a sine voice.                      |
| `modulations`            | Replace up to two native LFOs; empty array disables them while preserving phase. |
| `noiseRate`, `lowPassHz` | Live noise clock/one-pole cutoff; 0 means white noise/bypass.                    |
| `pan`                    | Target stereo position for a voice started without spatial coordinates.          |
| `spatialX`, `spatialY`   | Target position for a spatial held voice; omitted coordinate stays unchanged.    |
| `effectSend`             | Explicit processed share, 0-1, overriding category selection.                    |

Supply at least one change. An incompatible change rejects the entire request when the ID is known; unknown/ended IDs accept publication as a no-op. The callback also checks source compatibility before applying a command. Changed continuous parameters ramp linearly from their current values over 10 ms. A new target redirects the ramp without restarting oscillator phase or the envelope. Unchanged parameters keep their current ramps. These edits also work during release.

Pitch updates are absolute: an initial `detune` is already included in the note's starting frequency. To edit tuning later, compute the desired effective frequency in the app and send `frequency`. There is no `detune` update field. Filter type, ADSR, quantization and wavetable require a new attack. Noise clock, low-pass cutoff, send and compatible stereo/spatial position support live 10 ms updates.

```javascript
if (typeof synth.noteOn !== 'function' || typeof synth.noteOff !== 'function' ||
    typeof synth.updateNote !== 'function') throw new Error('Sustained voices unavailable')
if (!synth.noteOn({ voiceId: 1, note: 'C4', attack: 8, decay: 180, sustain: 0.6,
  release: 300, filterType: 'lowpass', filterHz: 1200, volume: 0.25 })) {
  throw new Error('Note rejected')
}
synth.updateNote({ voiceId: 1, filterHz: 3600 })
synth.noteOff({ voiceId: 1 })
```

Use `stopAll()` for panic: it stops every sequence, cancels finite-tone repetitions, fades sounding voices and invalidates effect histories. Owner close should call `shutdown()` after cancelling app-owned UI/retry timers.


## `updateVoice(options)` (deprecated)

Compatibility alias of [`updateNote(options)`](#updatenoteoptions), with identical validation, partial updates, 10 ms transitions, `voiceId` ownership and ended/stolen-ID behavior. Use `updateNote` in new code. The alias remains available without repeated runtime warnings or a scheduled removal date.

## `playTone(options)`

`playTone` always plays one finite pitch and returns Boolean acceptance. Its closed options reject `intervalMs` with `false`. Use `repeatTone` for native repetition.

Plays one pitch. It uses 440 Hz when neither pitch field is present. Note names accept C through B or DO, RE, MI, FA, SOL, LA, SI and TI, followed by optional `#` or lowercase `b` and one octave digit from 0 to 9. Letters are case-insensitive, the omitted octave is 4, and A4 is 440 Hz. A valid named pitch is limited to the active frequency ceiling when rendered; an out-of-range numeric `frequency` is rejected.

| Key             | Type       |       Default | Description                                                                                |
| --------------- | ---------- | ------------: | ------------------------------------------------------------------------------------------ |
| `frequency`     | number     |         `440` | Starting frequency in Hz. Cannot be combined with `note`.                                  |
| `note`          | string     |          none | Note name. Cannot be combined with `frequency`.                                            |
| `duration`      | integer    |         `500` | Total event length in ms.                                                                  |
| `attack`        | integer    |          `50` | Fade-in time in ms.                                                                        |
| `release`       | integer    |          `50` | Fade-out time in ms.                                                                       |
| `volume`        | number     |           `1` | Event level multiplier.                                                                    |
| `waveType`      | integer    |        `SINE` | One of the six waveform values.                                                            |
| `pan`           | number     |           `0` | Starting stereo position.                                                                  |
| `panEnd`        | number     | same as `pan` | Ending stereo position; omission keeps the position fixed.                                 |
| `frequencyEnd`  | number     |           `0` | Ending frequency; values below 1 keep the starting pitch.                                  |
| `lfoFreq`       | number     |           `0` | Vibrato rate in Hz.                                                                        |
| `lfoDepth`      | number     |           `0` | Vibrato depth in Hz.                                                                       |
| `noiseRate`     | number     |           `0` | Noise update rate; 0 produces a fresh value per sample.                                    |
| `noiseRateEnd`  | number     |           `0` | Ending noise update rate; 0 disables the sweep.                                            |
| `lowPassHz`     | number     |           `0` | Per-voice low-pass cutoff; 0 bypasses it.                                                  |
| `pulseWidth`    | number     |         `0.5` | Duty cycle for `SQUARE`.                                                                   |
| `pulseWidthEnd` | number     |           `0` | Ending duty cycle; 0 disables the sweep.                                                   |
| `waveTable`     | number[]   |          none | Required for `WAVETABLE`; 2 to 64 normalized samples.                                      |
| `bitDepth`      | integer    |           `0` | Amplitude quantization from 2 to 16 bits; 0 disables it.                                   |
| `decay`         | integer    |           `0` | Milliseconds to fall from full level to `sustain` after the attack.                        |
| `sustain`       | number     |           `1` | Level held after the decay, from 0 to 1.                                                   |
| `filterType`    | string     |        `none` | `none`, `lowpass`, `highpass` or `bandpass`. Case-insensitive.                             |
| `filterHz`      | number     |        `1000` | Cutoff, or center for `bandpass`, in Hz.                                                   |
| `filterHzEnd`   | number     |           `0` | Ending cutoff; 0 disables the sweep.                                                       |
| `filterQ`       | number     |      `0.7071` | Resonance, from 0.5 to 10.                                                                 |
| `fmRatio`       | number     |           `1` | Modulator frequency as a multiple of the carrier.                                          |
| `fmDepth`       | number     |           `0` | Modulation index; 0 leaves FM off unless `fmDepthEnd` is set.                              |
| `fmDepthEnd`    | number     |          none | Ending index. Omit it for no sweep; 0 is a valid target.                                   |
| `detune`        | number     |           `0` | Pitch offset in cents, applied to `frequency` and `frequencyEnd`.                          |
| `spatialX`      | number     |       omitted | Fixed left/right binaural direction; see [positioning](#binaural-front-plane-positioning). |
| `spatialY`      | number     |       omitted | Fixed below/above binaural direction.                                                      |
| `bus`           | string     |     `effects` | Category: music, effects, ui or ambience.                                                  |
| `effectSend`    | number     |       omitted | Explicit processed share 0-1; replaces category selection.                                 |
| `priority`      | integer    |           `0` | Admission priority 0-3; higher voices are protected.                                       |
| `variation`     | dictionary |       omitted | Optional attack-only ranges; see Native attack variation.                                  |

Omitted attack/release values are shortened to fit an event smaller than the default envelope. Explicit values must satisfy the documented envelope rules. `getDefaults()` reports the baseline defaults, not these per-event adjustments.

In the native implementation, the iOS timed tone/chord command builder
initially rounds accepted zero attack/release values to one sample, before
trimming them to the event duration budget. Android retains zero samples.
Validator acceptance does not imply identical zero-edge rendering. Held notes
have the separately documented 3 ms minimum.

The controls from `decay` to `detune` are described in [Expressive controls](#expressive-controls), including the rules that tie them together.

## `repeatTone(options)`

Returns a positive `toneId`, or 0 on rejection. Requires integer `intervalMs` from 1 to 60,000 ms; missing or invalid intervals return 0. All remaining options use the same finite-tone contract as `playTone`, with the same admission, envelope, sweeps, gain and routes. Repetition uses neither sustained nor sequence voices.

Always supply exact integer milliseconds. The current Apple validator tolerates extremely near-integer values: for example, `1.0000000001` is accepted and converted to `1`, while Android rejects it. This is a native validation discrepancy, not an additional supported interval format; do not rely on that tolerance.

| Key               | Type     | Rule                                              |
| ----------------- | -------- | ------------------------------------------------- |
| `intervalMs`      | integer  | Required; 1-60,000 ms                             |
| Other tone fields | as above | Same fields and validation as `playTone(options)` |

## Finite-tone repetition

Both platforms advertise `capabilities.toneRepetition: true`, `limits.maxToneRepetitions: { min: 1, max: 32 }` and `limits.intervalMs: { min: 1, max: 60000 }`. These 32 repetition slots are independent of the four sequence slots; attacks still share the configured voice pool. Reserve for overlaps, active voices and release tails if the application promises no stealing. Native priority policy remains in force. A positive `toneId` accepts the repeating recipe; it does not guarantee admission of every future attack.

The first attack occurs at the first render opportunity. Later attacks use the audio sample clock, retain fractional samples across intervals and blocks, and do not follow `setTempo`. If voice capacity rejects an attack, it is dropped without catch-up and without consuming a variation selection. Every admitted attack finishes its original duration even after `stopTone`.

```javascript
var toneId = synth.repeatTone({ frequency: 1380, frequencyEnd: 340,
  duration: 105, attack: 2, release: 40, waveType: synth.getDefaults().waveTypes.SQUARE,
  volume: 0.1, intervalMs: 150 })
if (!toneId) throw new Error('Repeating tone rejected')
// Edits enter at the next scheduled attack, without adding an immediate attack.
if (!synth.updateTone({ toneId: toneId, intervalMs: 120, volume: 0.08 })) {
  throw new Error('Tone edit rejected')
}
// On release/cancel/preset change/owner close:
if (!synth.stopTone({ toneId: toneId })) throw new Error('Tone stop rejected')
```

Independent JavaScript calls remain supported and always keep their Boolean return through `playTone`. A game can fire in response to events or deliberately schedule a fixed count of standalone calls, for example:

```javascript
var recipe = { frequency: 880, duration: 100, attack: 2, release: 30, volume: 0.1 }
function fireStandalone() {
  if (!synth.playTone(recipe)) Ti.API.warn('Independent tone rejected')
}
fireStandalone()
setTimeout(fireStandalone, 200)
setTimeout(fireStandalone, 400)
```

Those three calls use JavaScript timing and independent attack selection. For an ongoing native repetition, call `repeatTone` with `intervalMs` once and use its tone ID. Owner teardown must cancel any application timers it creates.

### `updateTone({ toneId, ...changes })`

Returns Boolean acceptance. Requires a known positive repetition identifier and at least one change. Accepts partial finite-tone options, including `intervalMs`, and merges them with the latest accepted recipe before validating the entire result. Supplying `note` replaces an earlier `frequency`; supplying `frequency` replaces an earlier `note`. Supplying both is invalid. Invalid edits leave the last accepted recipe intact.

An accepted edit affects the next scheduled attack without moving its deadline. The new interval sets the gap after that attack. Active attacks keep their original configuration. A supplied `variation` dictionary replaces the whole previous dictionary; `{ amount: 0 }` disables future variation. Each repetition keeps its own seed and admitted-attack counter. Edits preserve the stream unless the seed changes, which restarts it. Unknown or retired IDs reject edits.

### `stopTone({ toneId })`

Returns Boolean acceptance. Accepts only a known positive repetition identifier. Cancels future attacks at the next render block, including before the first attack, while admitted finite voices finish completely. Stop publication is independent of the ordinary command queue and remains available when that queue is full. Unknown or retired IDs return `false`. There is no `toneend` event. Identifiers are never reused during the module lifetime, including shutdown/start. `stopAll`, shutdown and destruction invalidate all repetitions and their pending edits.

## Native sequence transport

`start({ maxSequences: 1 })` preallocates capacity for 1-4 independent sequences; the default is 1. All sequences, timed sounds and held notes share one renderer and the same pool of at most 32 voices. No sequence or category reserves voices.

### `setTempo({ bpm })`

Returns Boolean acceptance. BPM is 20-300, initially 120. The change applies at the next audio block and preserves musical position. It controls beat-based sequences and explicitly synchronized delays/LFOs. Millisecond sequences and free-running effects retain their timing.

### `playSequence(options)`

Returns a positive `sequenceId` on accepted atomic publication, or 0 on rejection. Identifiers never repeat during the module's lifetime, including across shutdown/start. Publication acceptance precedes application by the callback. Capacity exhaustion, unavailable banks or invalid options reject the complete operation.

| Root field                      | Rule                                                                                                                                                                                    |
| ------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `steps`                         | Required array of 1-512 step objects.                                                                                                                                                   |
| `timeUnit`                      | `beats` (default) or `ms`, fixed for this sequence. One beat is a quarter note.                                                                                                         |
| `stepDuration`                  | Default 0.25 beats or 100 ms; maximum 300 beats or 60,000 ms. Minimum is four output samples at the highest tempo and maximum swing: `20 / sampleRate` beats or `4000 / sampleRate` ms. |
| `gate`                          | 0.01-1, default 0.8; fraction of the effective interval before note release begins.                                                                                                     |
| `loop`                          | Boolean, default false.                                                                                                                                                                 |
| `swing`                         | −0.75…0.75, default 0. For intervals A/B, shifts `swing * min(A, B)` from the second interval to the first, preserving the pair's total length. Applies at the next pair.               |
| `mode`                          | `normal` (default), `up`, `down` or `updown`. Arpeggios traverse sounding steps in pitch order; rests participate only in normal mode.                                                  |
| `tuning`                        | A4 frequency, 220-880 Hz, default 440.                                                                                                                                                  |
| `detune`                        | MIDI pitch offset in cents, −1200…1200, default 0.                                                                                                                                      |
| `voice`                         | Inherited sound settings, listed below.                                                                                                                                                 |
| `bus`, `effectSend`, `priority` | Inherited routing/admission settings; may also appear in `voice` or on each step.                                                                                                       |

Each step contains exactly one representation: `notes` (1-32 MIDI integers, 12-119), `frequencies` (1-32 frequencies in Hz), or `rest: true`. Duplicate pitches produce unison voices. Optional `duration` changes the interval until the next attack; `length` explicitly sets note duration until release begins and replaces gate for that step. Both use the sequence's time unit (at most 300 beats or 60,000 ms). Note length is positive, at least 0.000001; intervals use the four-sample scheduling minimum. Notes can overlap later attacks. Step `gate` overrides root gate. `overrides` merges shaping over root `voice`.

The `voice` and `overrides` dictionaries accept `attack`, `decay`, `sustain`, `release`, `volume`, `waveType`, `pan`, `panEnd`, `frequencyEnd`, `lfoFreq`, `lfoDepth`, `noiseRate`, `noiseRateEnd`, `lowPassHz`, `pulseWidth`, `pulseWidthEnd`, `waveTable`, `bitDepth`, `filterType`, `filterHz`, `filterHzEnd`, `filterQ`, `fmRatio`, `fmDepth`, `fmDepthEnd`, `spatialX`, `spatialY`, `modulations`, `bus`, `effectSend`, `priority` and `variation`. A step variation replaces the entire inherited dictionary. Individual tone parameter ranges and source/filter compatibility rules apply. ADSR remains in milliseconds and has no step-duration budget. Sweeps traverse the note's length and hold their destination throughout release. Chord compensation is fixed at attack; later notes never rescale existing voices.

### `updateSequence({ sequenceId, ...changes })`

Returns Boolean publication acceptance. A positive known identifier is required. Root/voice edits merge with the last accepted configuration; `steps` replaces the entire array. Structural edits enter at the next step and swing at the next pair. Shortening a traversal adjusts its cursor. The time unit cannot change. An update cannot resume a retired sequence. Each sequence has three preallocated banks; retry rejected publications outside the callback.

### `stopSequence({ sequenceId })`

Returns Boolean acceptance. Cancels future attacks and releases only that sequence's voices at the next block, independently of public command-queue capacity. Effect tails can finish. An unknown or retired identifier returns false.

### `getSequenceState({ sequenceId })`

Returns `{ sequenceId, playing, step, beat, position, bpm, revision }`, or null for an unknown/retired identifier. `step` is the original zero-based index (−1 before the first attack). Position is measured in the sequence's units; `revision` is the applied configuration. Polling serves presentation and does not drive timing.

```javascript
synth.setTempo({ bpm: 120 })
var musicId = synth.playSequence({ loop: true, bus: 'music',
  voice: { volume: 0.2 },
  steps: [{ notes: [60, 64, 67] }, { rest: true }, { frequencies: [440], length: 0.5 }]
})
if (musicId === 0) throw new Error('Sequence publication rejected')
synth.updateSequence({ sequenceId: musicId, swing: 0.12 })
synth.setTempo({ bpm: 137 })
var state = synth.getSequenceState({ sequenceId: musicId })
synth.stopSequence({ sequenceId: musicId })
```

## `setMasterProcessing(options)`

Selected audio follows fixed input gain → chorus → ping-pong delay → reverb → master volume → optional saturation. Dry audio receives the same global input/master gains, then recombines before one final sample-peak protector with no retained samples. Independent notes never trigger voice-count normalization. The limiter remains the final protection.

This method requires a running engine and returns Boolean acceptance. It merges partial updates into the last accepted processing configuration, validates the complete result and publishes it atomically. Continuous controls ramp over 10 ms. Unknown fields, numeric booleans and non-finite values reject the whole edit. Check that the method exists before calling it.

| Section      | Fields and initial values                                                                                                                                                                                                     |
| ------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Root         | `applyTo`: array of `music`, `effects`, `ui`, `ambience` initially; empty selects none.                                                                                                                                       |
| Root         | `inputGain`: 0-4, initially 1.                                                                                                                                                                                                |
| `chorus`     | `enabled`: false; `rate`: 0.05-5 Hz, initially 0.8; `depth`: 0-1, initially 0.4; `mix`: 0-1, initially 0.25. Stereo interpolated delay with offset modulation phases.                                                         |
| `delay`      | `enabled`: false; `timeMs`: 20-2000, initially 250; `sync`: off; `feedback`: 0-0.85, initially 0.3; `mix`: 0-1, initially 0.25. Ping-pong feedback and crossfade between changed read positions, up to four seconds reserved. |
| `reverb`     | `enabled`: false; `decay`: 0.2-8 seconds, initially 1.5; `damping`: 0-1, initially 0.5; `mix`: 0-1, initially 0.2. Stereo damped comb/allpass Schroeder network.                                                              |
| `saturation` | `enabled`: false; `drive`: 1-4, initially 1; `mix`: 0-1, initially 1. Creative soft waveshaping that changes timbre.                                                                                                          |

Delay sync accepts `off`, `quarter`, `eighth`, `sixteenth`, `quarterTriplet`, `eighthTriplet` or `sixteenthTriplet`. Sync follows the native transport BPM, initially 120. Disabling an effect gradually closes its input and drains its tail, then restores exact bypass. Tails are bounded to 30 seconds with a final fade. `stopAll()` performs panic: it fades voices, stops the transport and invalidates effect histories in bounded work. `shutdown()` stops the stream and frees buffers outside the callback.

Processing uses one shared chain for the selected categories. `applyTo` is an array drawn from `music`, `effects`, `ui` and `ambience`; default all four. Each event or held voice uses `bus: 'effects'` by default. Optional `effectSend: 0…1` overrides category selection for that voice. Input gain and master volume remain global. Selected audio receives chorus, delay, reverb and optional saturation, then recombines with dry audio before one final limiter. Send changes ramp over 10 ms.

Defaults keep all effects and saturation disabled, input gain at unity, and route audio through the unprocessed path. Enabling saturation is an explicit sound-design choice. Output protection is still required with dense voices and effect feedback.

## Additional voice modulation

`noteOn` and `updateNote` accept `modulations`, an array of up to two LFO objects. An empty array disables them. Omission on update preserves the previous configuration. Each object accepts only these fields:

| Field    | Rule                                                                                                                                                                                                                     |
| -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `wave`   | `sine` (default) or `triangle`.                                                                                                                                                                                          |
| `target` | Required: `filterHz`, `pulseWidth` or `fmDepth`. Requires an active resonant filter, square source or sine source respectively. An explicit FM ratio with zero base depth is permitted when an FM-target LFO is enabled. |
| `rate`   | 0-20 Hz, default 1. Zero permits a stationary free-running phase.                                                                                                                                                        |
| `depth`  | 0-1, default 0; scales up to four cutoff octaves, 0.45 PWM offset or ten FM-index units. Two contributions sum with safe clamping.                                                                                       |
| `sync`   | Same musical values as delay; default off. Synced rates follow native tempo (up to 30 Hz at 300 BPM in sixteenth-note triplets).                                                                                         |

Edits preserve oscillator/LFO phases. Continuous modulation contributions ramp over 10 ms; cutoff stays within 20 Hz and the frequency maximum, PWM within 0.05-0.95, FM index within 0-10. Sequence voices can inherit initial modulations, and steps can override them. These two slots coexist with the independent `lfoFreq`/`lfoDepth` pitch vibrato. Timed tones and chords reject them.

## `playChord(options)`

Starts 1 to 32 pitches as one atomic event. Exactly one pitch array is required.

| Key           | Type       |              Default | Description                                                    |
| ------------- | ---------- | -------------------: | -------------------------------------------------------------- |
| `frequencies` | number[]   | required alternative | Frequencies in Hz.                                             |
| `notes`       | string[]   | required alternative | Note names.                                                    |
| `duration`    | integer    |                `500` | Total chord length in ms.                                      |
| `attack`      | integer    |                 `50` | Fade-in time in ms.                                            |
| `release`     | integer    |                 `50` | Fade-out time in ms.                                           |
| `volume`      | number     |                  `1` | Chord event level.                                             |
| `waveType`    | integer    |               `SINE` | Waveform for every voice.                                      |
| `panSpread`   | number     |                  `0` | Even stereo spread from 0 to 1.                                |
| `pans`        | number[]   |                 none | Per-note pan positions; overrides spread for supplied entries. |
| `noiseRate`   | number     |                  `0` | Fixed update rate for noise voices.                            |
| `lowPassHz`   | number     |                  `0` | Fixed low-pass cutoff for every voice.                         |
| `pulseWidth`  | number     |                `0.5` | Fixed square-wave duty cycle.                                  |
| `waveTable`   | number[]   |                 none | Required when `waveType` is `WAVETABLE`.                       |
| `bitDepth`    | integer    |                  `0` | Fixed amplitude quantization; 0 disables it.                   |
| `decay`       | integer    |                  `0` | Fixed decay time shared by every voice.                        |
| `sustain`     | number     |                  `1` | Fixed sustain level shared by every voice.                     |
| `filterType`  | string     |               `none` | Fixed filter type for every voice.                             |
| `filterHz`    | number     |               `1000` | Fixed cutoff or center in Hz.                                  |
| `filterQ`     | number     |             `0.7071` | Fixed resonance.                                               |
| `fmRatio`     | number     |                  `1` | Fixed modulator ratio.                                         |
| `fmDepth`     | number     |                  `0` | Fixed modulation index; sine voices only.                      |
| `detunes`     | number[]   |                 none | Per-note offsets in cents, matched to the pitch array.         |
| `spatialX`    | number     |              omitted | Shared fixed left/right binaural direction.                    |
| `spatialY`    | number     |              omitted | Shared fixed below/above binaural direction.                   |
| `bus`         | string     |            `effects` | Category: music, effects, ui or ambience.                      |
| `effectSend`  | number     |              omitted | Explicit processed share 0-1; replaces category selection.     |
| `priority`    | integer    |                  `0` | Admission priority 0-3; higher voices are protected.           |
| `variation`   | dictionary |              omitted | Optional attack-only ranges; see Native attack variation.      |

`pans` and `detunes` cannot contain more entries than the pitch array, and missing detune entries count as 0. Missing `pans` entries use the position computed from `panSpread`, or 0 when no spread is set. `playChord` does not accept sweep, vibrato or `detune` fields.



## Expressive controls

These options are optional; omitting them leaves the note unchanged. They apply to `playTone`, to `playChord` as fixed values, and to sequence `voice`/step `overrides`.

### Decay and sustain

After the attack, the level falls from full scale to `sustain` over `decay` milliseconds, then holds there until the release begins. With `decay: 0` and `sustain: 1` the envelope is the plain attack, full level and release.

```text
level
1.0    /\
      /  \
     /    \________  sustain
    /              \
   /                \
  +------------------------> time
   attack decay hold release
```

The release scales whatever level the note has reached, so a release that begins during the decay stays continuous. `duration` still covers the whole event.

### Resonant filter

`filterType` inserts a 12 dB per octave state-variable filter after the one-pole `lowPassHz` filter:

| `filterType` | Passes                        | `filterHz` means |
| ------------ | ----------------------------- | ---------------- |
| `none`       | Everything; the default.      | Not allowed.     |
| `lowpass`    | Frequencies below the cutoff. | Cutoff.          |
| `highpass`   | Frequencies above the cutoff. | Cutoff.          |
| `bandpass`   | A band around the center.     | Center.          |

`filterQ` sets the resonance. The default 0.7071 is flat. Higher values add a peak at the cutoff: `lowpass` and `highpass` boost it by about `filterQ`, so Q 10 is roughly 20 dB. `bandpass` keeps unity gain at its center for every Q and only gets narrower.

`filterHzEnd` moves the cutoff over the whole event. The sweep is exponential: equal musical distance per unit of time, so 200 Hz to 3,200 Hz crosses 800 Hz at the midpoint. `filterHz` and `filterHzEnd` are held between 20 Hz and `sampleRate * 0.45`.

### Frequency modulation

A positive `fmDepth`, or any `fmDepthEnd`, turns a `SINE` voice into a two-operator phase-modulated voice:

```text
output = sin(2 * pi * phase + fmDepth * sin(2 * pi * modulatorPhase))
```

`fmRatio` sets the modulator frequency as a multiple of the carrier's current frequency, so pitch sweeps and vibrato keep the ratio. `fmDepth` is the modulation index in radians. Index 0 is a plain sine; each increase adds sidebands at the carrier frequency plus and minus multiples of the modulator frequency. `fmDepthEnd` moves the index linearly over the event. Unlike the other `*End` keys, 0 is a real target, so omit the key for no sweep.

FM works only on `SINE`. Another waveform is rejected with `fm_requires_sine`.

### Detune

`detune` shifts the pitch by cents: the frequency is multiplied by `2 ^ (cents / 1200)`, so 100 cents is one semitone. It applies to `note`, `frequency` and `frequencyEnd`. In a chord, `detunes` supplies one offset per pitch instead. The shifted pitch must stay between 1 Hz and the frequency ceiling, otherwise the call is rejected with `out_of_range` on `detune` or `detunes`.

### Rules across keys

The rules below apply to final sounding values. Sequence overrides inherit from root voice; ADSR stays in milliseconds without a note-length budget.

| Reason                             | Rejected when                                                                  |
| ---------------------------------- | ------------------------------------------------------------------------------ |
| `sustain_without_decay`            | `sustain` is below 1 and `decay` is 0.                                         |
| `decay_exceeds_remaining_duration` | `attack` plus `decay` is longer than the event.                                |
| `filter_type_required`             | `filterHz`, `filterHzEnd` or `filterQ` is set and `filterType` is `none`.      |
| `fm_requires_sine`                 | `fmDepth` is above 0, or `fmDepthEnd` is set, on a waveform other than `SINE`. |
| `fm_depth_required`                | `fmRatio` is set while FM is off.                                              |

For the decay rule, `attack` is the explicit value or the 50 ms default, held below `duration`. Set a short `attack` explicitly when the decay is long.

## `setVolume(options)`

Changes the master level with a short smoothing ramp.

| Key      | Type   | Default |  Range |
| -------- | ------ | ------: | -----: |
| `volume` | number |     `1` | 0 to 2 |

## `stopAll()`

Fades active voices over roughly 20 ms to avoid clicks, stops future native sequence events and invalidates effect histories as panic. Panic fade tails route dry immediately, so they cannot refill the invalidated histories. Processing configuration remains available for future attacks. Disabling an effect instead drains its existing tail.

## `shutdown()`

Cancels all sequence scheduling, stops the stream and releases voice/effect resources outside the audio callback. Call it when the owner closes, after cancelling app-owned timers/retries. It emits no completion event.

## `sequenceend` event

Each accepted sequence emits `{ sequenceId, reason: 'completed' | 'stopped' }` when its traversal completes or an explicit stop applies. Delivery happens asynchronously outside the audio callback; queued events retain their identifier when internal slots are reused. Completion marks the end of scheduling: releases and effect tails may remain audible. Filter by the identifier before chaining UI actions; concatenate steps in one sequence when the next note must start sample accurately.

```javascript
function onSequenceEnd (event) {
  if (event.sequenceId === musicId && event.reason === 'completed') showScore()
}
synth.addEventListener('sequenceend', onSequenceEnd)
// During owner cleanup:
synth.removeEventListener('sequenceend', onSequenceEnd)
```

## Strict validation

Rejected Boolean calls return `false`; `playSequence` returns `0`. Where structured validation diagnostics are emitted, they follow this format:

```text
event=validation_warning method=playTone key=duraton reason=unsupported_option action=rejected value=200
```

Common reasons include:

| Reason                                   | Meaning                                                                                             |
| ---------------------------------------- | --------------------------------------------------------------------------------------------------- |
| `unsupported_option`                     | The option name is not part of that method or step.                                                 |
| `not_object`                             | A sequence step or options dictionary is not an object.                                             |
| `non_numeric_or_non_finite`              | A numeric field is the wrong type, `NaN` or infinite.                                               |
| `not_integer`                            | An integer field contains a fractional number.                                                      |
| `out_of_range`                           | A number falls outside the documented range.                                                        |
| `missing_required`                       | A required pitch array or `WAVETABLE` sample array is missing.                                      |
| `not_string`, `not_array`, `not_boolean` | A field has the wrong container or primitive type.                                                  |
| `invalid_note`                           | A note name cannot be parsed.                                                                       |
| `unsupported_note_value`                 | A note value is not one of the ten supported values.                                                |
| `unsupported_value`                      | `mixingProfile`, `audioSession` or `filterType` is not one of the listed strings.                   |
| `invalid_sample_count`                   | `waveTable` has fewer than 2 or more than 64 samples.                                               |
| `missing_pitch_or_rest`                  | A sounding event has no pitch and is not a rest.                                                    |
| `conflicting_pitch_fields`               | A call or step provides more than one pitch source.                                                 |
| `conflicting_spatial_fields`             | Spatial coordinates are combined with stereo pan fields, including inherited sequence voice values. |
| `invalid_voice_count`                    | A chord has fewer than 1 or more than 32 pitches.                                                   |
| `invalid_step_count`                     | The step array has fewer than 1 or more than 512 entries.                                           |
| `too_many_values`                        | `pans` or `detunes` is longer than the chord.                                                       |
| `attack_greater_or_equal_duration`       | An explicit attack leaves no time for the event.                                                    |
| `release_exceeds_remaining_duration`     | An explicit release does not fit after attack.                                                      |
| `decay_exceeds_remaining_duration`       | `attack` plus `decay` does not fit in the event.                                                    |
| `sustain_without_decay`                  | `sustain` is below 1 while `decay` is 0.                                                            |
| `filter_type_required`                   | A filter key is set while `filterType` is `none`.                                                   |
| `fm_requires_sine`                       | FM is active on a waveform other than `SINE`.                                                       |
| `fm_depth_required`                      | `fmRatio` is set while FM is off.                                                                   |

Explicit values are not clamped. Read `getDefaults().limits` when accepting user input and decide in the app whether to reject or constrain it.

Some transport and control rejection paths do not emit a structured warning. Check acceptance directly; absence of a log entry does not prove success.

## Native distance attenuation

Android and iOS 2.1.0 expose `getContract().capabilities.distanceAttenuation` and `getDefaults().capabilities.distanceAttenuation`. Check the capability before using `bindDistance` or `unbindDistance`. The original 2.0.0 packages lack these two methods.

### Bind a source

`synth.bindDistance(noteOrNotes, options)` returns a boolean. Pass one live Note from `Sound.noteOn()` or held `Sound.play()`, or a nonempty array of distinct Notes from the same engine. A group shares one measurement and keeps each layer's own pitch, envelope, base volume and routing. Rebinding replaces the previous endpoints and range for the selected notes only.

| Option | Type | Meaning |
| --- | --- | --- |
| `source` | DistancePoint | Required position of the sound |
| `listener` | DistancePoint | Required listening position |
| `minDistance` | number | Nonnegative full-volume radius, default `0` |
| `maxDistance` | number | Required silence radius, strictly greater than `minDistance` |
| `curve` | string | `'quadratic'` by default, or `'linear'` |

Use finite numbers and the same coordinate space for both points and radii. Plain `{ x, y }` objects are copied once. Editing the JavaScript object later requires rebinding. Supported native XY proxies such as `ti.game` sprites are retained and sampled about every 30 ms while bound. Android reads public numeric `getX()` and `getY()` methods. iOS reads `x` and `y` methods returning `NSNumber`. Getters must be inexpensive, synchronous and safe on the main thread. A temporarily nonfinite native position silences the binding until it recovers.

For Euclidean distance `d`, the linear factor is `clamp((maxDistance - d) / (maxDistance - minDistance), 0, 1)`. The quadratic curve squares that factor. The result multiplies the note's latest volume, never the previously attenuated result. Volume changes use the normal 10 ms ramp. At half range, a base volume of `0.4` becomes `0.2` with a linear curve and `0.1` with a quadratic curve. A silent note still occupies a voice.

Distance does not set `pan`, `spatialX`, `spatialY`, pitch, listener orientation, occlusion or Doppler. It works with stereo and binaural notes. Finite attacks, repeating controls, patterns, numeric voice IDs and preset definitions cannot be bound. Use the position at attack time for one-shot effects.

### Native spatial tracking

Check `synth.getContract().capabilities.spatialTracking` before calling `bindSpatial(noteOrNotes, options)`. It uses the same held notes, distance options, gain curve, return values and lifetime as `bindDistance`. One native poll samples both endpoints and the listener heading about every 30 ms. There is no JavaScript update loop.

```javascript
// engineNote is a live held Note. Both sprites use world coordinates.
if (synth.getContract().capabilities.spatialTracking) {
  const accepted = synth.bindSpatial(engineNote, {
    source: rivalSprite, listener: playerSprite,
    minDistance: 20, maxDistance: 800, headingOffset: 0
  })
  if (!accepted) Ti.API.warn('Could not bind the rival engine')
}
```

World X increases right and Y increases down. The listener's optional `rotation` is in clockwise degrees from up. Android reads numeric `getRotation()` and iOS reads `rotation` returning an NSNumber. Missing rotation means zero. Plain listener objects capture rotation once. The optional finite `headingOffset` adds degrees to the heading. Use 90 for artwork facing right at zero rotation.

The controller normalizes the source displacement and projects it onto the listener's right and forward axes. Coincident points produce two zeros. A source directly right moves to the center when the listener turns 90 degrees clockwise, with unchanged gain.

- Stereo notes receive the right component as `pan`.
- Start a note with `spatialX: 0, spatialY: 0` to use binaural processing. The right and forward components drive `spatialX` and `spatialY`. Forward maps to above and backward to below in the existing front plane. This does not simulate rear localization or Doppler.
- Groups can mix both modes. Keep manual direction edits for after unbinding. Volume and pitch remain independently editable while tracking.

Each note has one binding. Calling either bind method replaces it. `unbindSpatial(noteOrNotes)` and `unbindDistance(noteOrNotes)` both stop tracking, leave the last direction in place and restore the latest base volume. Switching to distance alone also leaves direction in place.

### Remove a binding

`synth.unbindDistance(noteOrNotes)` restores the latest base volume without restarting the envelope. It is safe to call again for a live note. A successful `noteOff()` stops tracking that note and releases it from its current level. Voice retirement, `stopAll()` and `shutdown()` also end tracking. Removing a sprite from a scene does not release its audio. Release its notes or unbind them before discarding the object.

Both methods return `true` when the native controller accepts the request. The gain reaches the renderer asynchronously. A full audio queue causes the controller to retry the latest target. Released controls, stale generations, unavailable voices or unsupported native endpoints return `false`. A failed group validation leaves existing bindings intact. Invalid options, malformed points, duplicate notes or the wrong control type throw `TypeError`. See [integration](guide.md#follow-a-source-in-world-coordinates) and [examples](examples.md#follow-a-moving-source).

## Binaural front-plane positioning

`playTone`, `playChord`, `noteOn` and sequence voice/overrides accept `spatialX` and `spatialY`, finite numbers from -1 to 1. Supplying either enables headphone binaural processing for that event; the omitted coordinate is 0. Timed events keep a fixed position; spatial held voices support smooth updates. `spatialX: -1` is left, `1` is right, `spatialY: -1` is below, and `1` is above. The center is in front of the listener. The grid spans approximately 60 degrees horizontally and 40 degrees vertically, with interpolated diagonals. A chord shares one position across its voices; each voice is filtered separately.

Spatial coordinates cannot be combined with `pan`, `panEnd`, `pans` or `panSpread`, including conflicting fields inherited by a sequence step. Such calls return `false` with `conflicting_spatial_fields`. Omitting both spatial coordinates keeps the stereo renderer. The coordinate limits in `getDefaults().limits` can be used to detect support without starting the engine.

```javascript
var accepted = synth.playTone({
  frequency: 90, waveType: WAVE.NOISE,
  duration: 500, attack: 2, release: 200, volume: 0.3,
  spatialX: 0.6, spatialY: 0.8
})
if (!accepted) Ti.API.warn('Spatial explosion rejected')
```

There is no `binaural` Boolean option or percentage parameter on the native API. JavaScript chooses which coordinates to send for each event; `spatialX: 0, spatialY: 0` still enables binaural at the front center. To turn it off, omit both keys. The [integration guide](guide.md#integrate-binaural-in-a-2d-app) shows a switch, amplitude sliders and screen-coordinate conversion without changing synthesis recipes.

Listen with stereo headphones. Height perception depends on the listener, headphones and sound spectrum. A low sine tone is a weak test of elevation. The model uses a front plane and two output channels, without rear sources, room reflections or head tracking. Submit updated coordinates for directional changes. [Distance attenuation](#native-distance-attenuation) controls the level separately.

## `getStats()`

Use `typeof synth.getStats === 'function'` to check that the expected module is installed before enabling a diagnostics panel.

This method returns a new snapshot without resetting counters and is available before start and after shutdown. Occupancy comes from the last completed render block; queued commands are read at query time. The query adds no audio-thread allocation, locks or waiting.

| Field                      | Meaning                                                                                                                     |
| -------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| `activeVoices`             | Occupied primary slots, including binaural FIR draining.                                                                    |
| `maxVoices`                | Configured primary-slot capacity (default 8 before start).                                                                  |
| `peakActiveVoices`         | Highest primary occupancy since reset/start, including peaks between queries.                                               |
| `tailVoices`               | External fade tails from replacement or `stopAll`, excluding primary FIR drain.                                             |
| `spatialVoices`            | Spatial primary slots, including FIR draining; excludes external tails.                                                     |
| `voiceStealCount`          | Primary replacements while all slots are occupied.                                                                          |
| `rejectedRequestCount`     | Counted API rejections, including sequence-publication rejection; not a complete rejected-call tally on every native path.  |
| `rejectedRequestsByReason` | `{ validation, engineStopped, queueFull }`; sum equals the recorded rejection total.                                        |
| `priorityDropCount`        | Events/chords dropped because eligible voices could not accommodate them.                                                   |
| `rejectedPublicationCount` | Rejected sequence publications due to capacity or bank pressure.                                                            |
| `pendingCommands`          | Published entries awaiting the renderer; chord notes count separately, future scheduler steps are excluded.                 |
| `sampleRate`               | Current native rate, or the last rate after shutdown; 44100 before start.                                                   |
| `callbackFrames`           | Frames processed in the most recent callback; 0 before start/after shutdown.                                                |
| `renderLoad`               | Last callback elapsed seconds / (`callbackFrames / sampleRate`); may exceed 1.                                              |
| `peakRenderLoad`           | Maximum callback load since diagnostics were enabled or statistics reset; accumulates across signal windows.                |
| `outputPeakDbFS`           | `{ left, right }` peaks of final float output in the latest completed approximately 200 ms window.                          |
| `outputRmsDbFS`            | `{ left, right }` RMS of that same window.                                                                                  |
| `preLimiterPeakDb`         | Maximum native peak before the limiter since reset, in dBFS; diagnostics required.                                          |
| `maxLimiterReductionDb`    | Maximum native limiter attenuation since reset, in dB; diagnostics required. A brief intervention persists across UI polls. |
| `limiterReductionDb`       | Maximum limiter attenuation in that window, as a positive dB magnitude.                                                     |
| `underrunCount`            | Android Oboe accumulated backend xruns since reset/start when supported; otherwise `null`.                                  |
| `bufferFrames`             | Android Oboe output buffer size; otherwise `null`. This is distinct from `callbackFrames`.                                  |
| `estimatedOutputLatencyMs` | Android timestamp-based stream-to-DAC estimate, when valid; otherwise `null` (always `null` on this iOS backend).           |

In the native implementation, iOS early rejections in tempo/sequence operations and a
stopped `setMasterProcessing` call can bypass rejection counters. Incompatible
held spatial-mode or modulation updates also have uncounted iOS returns.
Android counts more of these cases, but an unknown/retired `stopSequence` return
can also be uncounted. The reason sum equals the recorded total, not every
rejected request. These counters are diagnostics; the API return is authoritative.

`renderLoad`, `peakRenderLoad`, `outputPeakDbFS`, `outputRmsDbFS`, `preLimiterPeakDb`, `maxLimiterReductionDb` and `limiterReductionDb` are `null` until enabled and measured, and after shutdown. Android backend metrics (`underrunCount`, `bufferFrames` and `estimatedOutputLatencyMs`) are best-effort readings independent of this diagnostic switch. Signal windows use the final output after master volume, limiter and clamping, with a silence floor of -120 dBFS. A query does not start or consume a window. iOS does not expose a trustworthy underrun count or hardware output buffer size through this source-node backend, so those fields are `null`. Android preserves supported xrun totals across stream recovery and resets the baseline with `resetStats()`. If a route makes xrun coverage unavailable, the count stays `null` until reset/start restores a measurable window. The latency estimate excludes command/scheduler delay and any external DAC/HDMI latency unknown to Android. Timestamp errors, unsupported backends and negative estimates return `null`. It is queried off the audio callback. A zero underrun count does not prove clean sound. Render load includes elapsed callback work, not total app CPU.

Render load is a fraction: multiply by 100 for a percentage. For example, `0.012` is 1.2% of the block budget, while `1.0` is 100%. An open stream still renders silent blocks, including output/limiter work and enabled signal measurements, so no active voices does not imply zero load. Callback elapsed time varies with scheduling and system activity; displayed decimal places do not establish measurement accuracy. Compare the same configuration on the same device. Percentages from a simulator and a phone do not provide a direct performance comparison.

## `enableStats()` and `disableStats()`

Both return Boolean acceptance. `enableStats()` enables optional timing and signal measurements; `disableStats()` disables them. Default `false`. Enabling starts a new diagnostic window, without restarting audio. Calling `enableStats()` again also starts a fresh window. Disabling hides timing and signal fields immediately. Basic counters remain available in either mode. The setting persists across shutdown/start, while a new engine starts with fresh counters.

## `setStatsEnabled(enabled)` (deprecated)

Compatibility alias for the same statistics logic. Requires a Boolean and returns Boolean acceptance. Use `enableStats()` or `disableStats()` in new code. It remains available without repeated runtime deprecation warnings or a scheduled removal date.

## `resetStats()`

Returns nothing. Resets accumulated counters and maxima without stopping sounds, clearing queued commands or enabling diagnostics. Primary occupancy becomes the initial maximum. Render-owned changes take effect at the next callback boundary; queries immediately hide stale measurements and report reset accumulated values. A new successful start after shutdown also resets statistics. Shutdown clears occupancy and commands while retaining accumulated basic totals and maxima.

```javascript
// Optional diagnostics; poll at 5 Hz and stop the timer with the owner.
if (synth.enableStats()) {
  var statsTimer = setInterval(function () {
    Ti.API.info(JSON.stringify(synth.getStats()))
  }, 200)
  // Later: clearInterval(statsTimer); synth.disableStats()
}
```

## Routing and voice priority

`playTone`, `playChord`, `noteOn` and sequence voices accept `bus`, `effectSend` and `priority`. Categories are `music`, `effects` (default), `ui` and `ambience`. An omitted send follows `setMasterProcessing({ applyTo })`; an explicit 0-1 send replaces that selection. Priority is integer 0-3, default 0. When the pool fills, the lowest eligible priority is replaced first; a lower-priority event cannot steal a higher-priority voice. Existing release/age tie-breakers remain. Chords are admitted or dropped completely; no voices are reserved. `getStats().priorityDropCount` counts these drops; `rejectedPublicationCount` counts unavailable sequence capacity/banks separately from output diagnostics.

`updateNote` also accepts `noiseRate`, `lowPassHz`, `pan`, `spatialX`, `spatialY` and `effectSend`, with 10 ms transitions. Noise rate 0 means white noise; low-pass 0 means bypass. Noise phase, oscillator phase and spatial history survive compatible edits. Pan updates require a stereo voice; coordinates require a voice started with spatial coordinates. An omitted coordinate retains its previous value. The source/filter type still requires a new attack. Updates are generation-scoped so queued old commands cannot change a later attack sharing the public voice ID.
