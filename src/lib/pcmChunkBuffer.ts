export class PCMChunkBuffer {
  private readonly chunkSize: number;
  private buffer: Uint8Array;
  private length: number;

  constructor(chunkSize: number) {
    this.chunkSize = chunkSize;
    this.buffer = new Uint8Array(chunkSize * 4);
    this.length = 0;
  }

  reset(): void {
    this.length = 0;
  }

  push(input: Uint8Array): Uint8Array[] {
    if (input.length === 0) return [];

    this.ensureCapacity(this.length + input.length);
    this.buffer.set(input, this.length);
    this.length += input.length;

    const chunks: Uint8Array[] = [];
    while (this.length >= this.chunkSize) {
      chunks.push(this.buffer.slice(0, this.chunkSize));
      this.buffer.copyWithin(0, this.chunkSize, this.length);
      this.length -= this.chunkSize;
    }

    return chunks;
  }

  flush(padWithSilence = false): Uint8Array[] {
    if (this.length === 0) return [];
    if (!padWithSilence) {
      this.reset();
      return [];
    }

    const chunk = new Uint8Array(this.chunkSize);
    chunk.set(this.buffer.subarray(0, this.length));
    this.reset();
    return [chunk];
  }

  private ensureCapacity(required: number): void {
    if (required <= this.buffer.length) return;

    let nextCapacity = this.buffer.length;
    while (nextCapacity < required) {
      nextCapacity *= 2;
    }

    const nextBuffer = new Uint8Array(nextCapacity);
    nextBuffer.set(this.buffer.subarray(0, this.length));
    this.buffer = nextBuffer;
  }
}
