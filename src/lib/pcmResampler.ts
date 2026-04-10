/**
 * PCM16 Resampler - Converts 24kHz PCM16 to 16kHz PCM16
 * Used to fix pitch issues when sending OpenAI Realtime audio to Simli
 */

export class PCM16Resampler {
  private readonly inputRate: number;
  private readonly outputRate: number;
  private readonly sourceStep: number;
  private sampleBuffer: number[] = [];
  private readPosition: number = 0;
  private pendingByte: number | null = null;

  constructor(inputRate: number = 24000, outputRate: number = 16000) {
    this.inputRate = inputRate;
    this.outputRate = outputRate;
    this.sourceStep = inputRate / outputRate;
  }

  /**
   * Reset state (call on interruption/buffer clear)
   */
  reset(): void {
    this.sampleBuffer = [];
    this.readPosition = 0;
    this.pendingByte = null;
  }

  private decodePCM16(inputBytes: Uint8Array): number[] {
    if (inputBytes.length === 0) return [];

    let bytes = inputBytes;

    if (this.pendingByte !== null) {
      const merged = new Uint8Array(inputBytes.length + 1);
      merged[0] = this.pendingByte;
      merged.set(inputBytes, 1);
      bytes = merged;
      this.pendingByte = null;
    }

    if (bytes.length % 2 === 1) {
      this.pendingByte = bytes[bytes.length - 1];
      bytes = bytes.subarray(0, bytes.length - 1);
    }

    if (bytes.length === 0) return [];

    const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    const samples = new Array<number>(bytes.byteLength / 2);

    for (let i = 0; i < samples.length; i++) {
      samples[i] = view.getInt16(i * 2, true);
    }

    return samples;
  }

  /**
   * Convert PCM16 bytes from inputRate to outputRate using linear interpolation
   */
  process(inputBytes: Uint8Array): Uint8Array {
    const decodedSamples = this.decodePCM16(inputBytes);

    if (decodedSamples.length > 0) {
      this.sampleBuffer.push(...decodedSamples);
    }

    if (this.sampleBuffer.length < 2) {
      return new Uint8Array(0);
    }

    const outputSamples: number[] = [];

    while (this.readPosition + 1 < this.sampleBuffer.length) {
      const inputIndex = Math.floor(this.readPosition);
      const fraction = this.readPosition - inputIndex;
      const currentSample = this.sampleBuffer[inputIndex] ?? 0;
      const nextSample = this.sampleBuffer[inputIndex + 1] ?? currentSample;
      const interpolatedSample =
        currentSample + (nextSample - currentSample) * fraction;

      outputSamples.push(
        Math.max(-32768, Math.min(32767, Math.round(interpolatedSample))),
      );
      this.readPosition += this.sourceStep;
    }

    const dropCount = Math.floor(this.readPosition);
    if (dropCount > 0) {
      this.sampleBuffer = this.sampleBuffer.slice(dropCount);
      this.readPosition -= dropCount;
    }

    const pcm = new Int16Array(outputSamples);
    return new Uint8Array(pcm.buffer);
  }
}
