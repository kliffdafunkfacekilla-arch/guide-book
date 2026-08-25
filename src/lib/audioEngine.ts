// Procedural Web Audio API Soundscape Engine for Kaelen-Tor

export class AudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private isActive: boolean = false;
  private currentMood: string = '';

  // Nodes for specific synths
  private droneOsc1: OscillatorNode | null = null;
  private droneOsc2: OscillatorNode | null = null;
  private windFilter: BiquadFilterNode | null = null;
  private windGain: GainNode | null = null;
  private noiseSource: AudioBufferSourceNode | null = null;
  private timerId: number | null = null;
  private rainFilter: BiquadFilterNode | null = null;
  private rainGain: GainNode | null = null;

  constructor() {
    // Lazy loaded on user interaction
  }

  public init() {
    if (this.ctx) return;
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.08, this.ctx.currentTime); // Soft volume
      this.masterGain.connect(this.ctx.destination);
    } catch (e) {
      console.error("Web Audio API not supported:", e);
    }
  }

  public setVolume(vol: number) {
    if (!this.masterGain || !this.ctx) return;
    this.masterGain.gain.linearRampToValueAtTime(Math.max(0, Math.min(1, vol)), this.ctx.currentTime + 0.1);
  }

  public start(mood: string) {
    this.init();
    if (!this.ctx) return;
    
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }

    this.stopCurrentNodes();
    this.isActive = true;
    this.currentMood = mood;

    switch (mood) {
      case 'primordial':
        this.startPrimordial();
        break;
      case 'sky_cities':
        this.startSkyCities();
        break;
      case 'sundering':
        this.startSundering();
        break;
      case 'wildwood':
        this.startWildwood();
        break;
      default:
        this.startPrimordial();
        break;
    }
  }

  public stop() {
    this.isActive = false;
    this.stopCurrentNodes();
    if (this.ctx && this.ctx.state === 'running') {
      this.ctx.suspend();
    }
  }

  private stopCurrentNodes() {
    if (this.timerId) {
      window.clearInterval(this.timerId);
      this.timerId = null;
    }

    // Stop and disconnect oscillators
    [this.droneOsc1, this.droneOsc2].forEach(osc => {
      if (osc) {
        try {
          osc.stop();
        } catch (e) {}
        osc.disconnect();
      }
    });
    this.droneOsc1 = null;
    this.droneOsc2 = null;

    // Disconnect wind/noise
    if (this.noiseSource) {
      try {
        this.noiseSource.stop();
      } catch (e) {}
      this.noiseSource.disconnect();
      this.noiseSource = null;
    }

    if (this.windGain) {
      this.windGain.disconnect();
      this.windGain = null;
    }
    if (this.windFilter) {
      this.windFilter.disconnect();
      this.windFilter = null;
    }

    if (this.rainGain) {
      this.rainGain.disconnect();
      this.rainGain = null;
    }
    if (this.rainFilter) {
      this.rainFilter.disconnect();
      this.rainFilter = null;
    }
  }

  // Native thread-level noise source, extremely lightweight and click-free
  private createNoiseSource(): AudioBufferSourceNode | null {
    if (!this.ctx) return null;
    try {
      const bufferSize = 2 * this.ctx.sampleRate;
      const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        output[i] = Math.random() * 2 - 1;
      }
      const source = this.ctx.createBufferSource();
      source.buffer = noiseBuffer;
      source.loop = true;
      return source;
    } catch (e) {
      return null;
    }
  }

  // 1. PRIMORDIAL: Distant cosmic chimes on a completely silent background (No low drones)
  private startPrimordial() {
    if (!this.ctx || !this.masterGain) return;

    // Random star chime generator
    this.timerId = window.setInterval(() => {
      if (!this.ctx || !this.isActive) return;
      // Trigger a soft chime at high, non-hum frequencies
      const freqs = [523.25, 659.25, 783.99, 987.77, 1046.50]; // High beautiful notes (C5, E5, G5, B5, C6)
      const randomFreq = freqs[Math.floor(Math.random() * freqs.length)];
      if (Math.random() > 0.4) {
        this.triggerSparkle(randomFreq);
      }
    }, 4000);
  }

  private triggerSparkle(freq: number) {
    if (!this.ctx || !this.masterGain) return;
    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(freq, this.ctx.currentTime);
      filter.Q.setValueAtTime(15, this.ctx.currentTime);

      gain.gain.setValueAtTime(0, this.ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.015, this.ctx.currentTime + 0.1); // Ultra soft
      gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 3.5);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);

      osc.start();
      osc.stop(this.ctx.currentTime + 3.6);

      setTimeout(() => {
        try {
          osc.disconnect();
          gain.disconnect();
          filter.disconnect();
        } catch (e) {}
      }, 4000);
    } catch (e) {}
  }

  // 2. SKY CITIES: Soft high sky-wind breeze & high crystal flute notes
  private startSkyCities() {
    if (!this.ctx || !this.masterGain) return;

    // Sky-wind breeze (high register only, no low rumble)
    this.noiseSource = this.createNoiseSource();
    if (this.noiseSource) {
      this.windFilter = this.ctx.createBiquadFilter();
      this.windFilter.type = 'bandpass';
      this.windFilter.frequency.setValueAtTime(800, this.ctx.currentTime); // High wind
      this.windFilter.Q.setValueAtTime(2.0, this.ctx.currentTime);

      this.windGain = this.ctx.createGain();
      this.windGain.gain.setValueAtTime(0.01, this.ctx.currentTime); // Whisper quiet

      this.noiseSource.connect(this.windFilter);
      this.windFilter.connect(this.windGain);
      this.windGain.connect(this.masterGain);
      this.noiseSource.start();
    }

    // Trigger high-register flute drops
    this.timerId = window.setInterval(() => {
      if (!this.ctx || !this.isActive) return;
      const notes = [587.33, 698.46, 880.00, 1174.66]; // D5, F5, A5, D6
      const randomNote = notes[Math.floor(Math.random() * notes.length)];
      if (Math.random() > 0.5) {
        this.triggerFlute(randomNote, 2.5);
      }
    }, 5000);
  }

  private triggerFlute(freq: number, duration: number) {
    if (!this.ctx || !this.masterGain) return;
    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

      gain.gain.setValueAtTime(0, this.ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.012, this.ctx.currentTime + 0.5); // Soft sylvan flute attack
      gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + duration);

      osc.connect(gain);
      gain.connect(this.masterGain);

      osc.start();
      osc.stop(this.ctx.currentTime + duration + 0.1);

      setTimeout(() => {
        try {
          osc.disconnect();
          gain.disconnect();
        } catch (e) {}
      }, (duration + 0.5) * 1000);
    } catch (e) {}
  }

  // 3. SUNDERING: High lava droplets & slow ambient high chords (Zero sub-rumble)
  private startSundering() {
    if (!this.ctx || !this.masterGain) return;

    this.timerId = window.setInterval(() => {
      if (!this.ctx || !this.isActive) return;
      const notes = [329.63, 392.00, 493.88]; // E4, G4, B4 (mid frequencies, non-humming)
      const randomNote = notes[Math.floor(Math.random() * notes.length)];
      if (Math.random() > 0.3) {
        this.triggerShatter(randomNote);
      }
    }, 4500);
  }

  private triggerShatter(freq: number) {
    if (!this.ctx || !this.masterGain) return;
    try {
      const osc = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(freq, this.ctx.currentTime);
      filter.Q.setValueAtTime(8, this.ctx.currentTime);

      gain.gain.setValueAtTime(0, this.ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.015, this.ctx.currentTime + 0.2);
      gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 2.0);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);

      osc.start();
      osc.stop(this.ctx.currentTime + 2.2);

      setTimeout(() => {
        try {
          osc.disconnect();
          filter.disconnect();
          gain.disconnect();
        } catch (e) {}
      }, 2500);
    } catch (e) {}
  }

  // 4. WILDWOOD: Organic high leafy breeze & magical sylvan cricket sparks
  private startWildwood() {
    if (!this.ctx || !this.masterGain) return;

    // Leaves rustling breeze
    this.noiseSource = this.createNoiseSource();
    if (this.noiseSource) {
      this.rainFilter = this.ctx.createBiquadFilter();
      this.rainFilter.type = 'bandpass';
      this.rainFilter.frequency.setValueAtTime(1200, this.ctx.currentTime); // High rustle
      this.rainFilter.Q.setValueAtTime(1.0, this.ctx.currentTime);

      this.rainGain = this.ctx.createGain();
      this.rainGain.gain.setValueAtTime(0.008, this.ctx.currentTime); // Extremely delicate

      this.noiseSource.connect(this.rainFilter);
      this.rainFilter.connect(this.rainGain);
      this.rainGain.connect(this.masterGain);
      this.noiseSource.start();
    }

    // Gentle sylvan bell cricket beeps
    this.timerId = window.setInterval(() => {
      if (!this.ctx || !this.isActive) return;
      const notes = [880.00, 987.77, 1174.66, 1318.51]; // A5, B5, D6, E6
      const randomNote = notes[Math.floor(Math.random() * notes.length)];
      if (Math.random() > 0.4) {
        this.triggerSparkle(randomNote);
      }
    }, 3500);
  }
}

// Single active instance
export const soundscape = new AudioEngine();
