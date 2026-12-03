class LanternMicrophone extends AudioWorkletProcessor {
  constructor() {
    super()
    this.samples = new Float32Array(1024)
    this.size = 0
    this.port.onmessage = () => { this.size = 0 }
  }

  process(inputs) {
    const channel = inputs[0]?.[0]
    if (!channel) return true
    let offset = 0
    while (offset < channel.length) {
      const length = Math.min(channel.length - offset, this.samples.length - this.size)
      this.samples.set(channel.subarray(offset, offset + length), this.size)
      this.size += length
      offset += length
      if (this.size === this.samples.length) {
        this.port.postMessage(this.samples, [this.samples.buffer])
        this.samples = new Float32Array(1024)
        this.size = 0
      }
    }
    return true
  }
}

registerProcessor('lantern-microphone', LanternMicrophone)
