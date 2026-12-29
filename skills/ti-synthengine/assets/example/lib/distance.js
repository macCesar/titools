// Call after synth.start(). One owner per sustained sound, including failed releases.
exports.createEmitter = function(synth) {
  var note = null
  var sound = synth.createSound({
    sound: { waveType: synth.getContract().waveTypes.TRIANGLE, attack: 20, release: 80, volume: 0 },
    playback: { type: 'held', frequencies: [330] }
  })

  function bind(source, listener) {
    return !!note && synth.bindDistance(note, {
      source: source, listener: listener, minDistance: 20, maxDistance: 100, curve: 'linear'
    })
  }

  function stop() {
    if (!note) return true
    if (!note.noteOff()) return false
    note = null
    return true
  }

  return {
    start: function(source, listener) {
      if (note || !synth.getContract().capabilities.distanceAttenuation) return false
      note = sound.noteOn()
      if (!note) return false
      var ready = false
      try {
        // Keep the attack silent until the native distance multiplier is active.
        ready = bind(source, listener) && note.update({ volume: 0.2 })
        return ready
      } finally {
        if (!ready) stop()
      }
    },
    bind: bind,
    unbind: function() { return !!note && synth.unbindDistance(note) },
    stop: stop
  }
}
