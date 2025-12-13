const EventEmitter = {
  _events: {},
  on(event, handler) {
    if (!this._events[event]) this._events[event] = [];
    this._events[event].push(handler);
  },
  off(event, handler) {
    if (!this._events[event]) return;
    this._events[event] = this._events[event].filter(h => h !== handler);
  },
  emit(event, ...args) {
    if (!this._events[event]) return;
    this._events[event].forEach(h => h(...args));
  }
};



class GameEngine {
  constructor() {
    // Միքս ենք անում՝ պատճենելով EventEmitter մեթոդները
    Object.assign(this, EventEmitter);
    this._events = {}; // Ուղղում, որպեսզի յուրաքանչյուրը ունենա իր events
  }

  start() {
    console.log("GameEngine started!");
    this.emit("start");
  }

  run() {
    let count = 0;
    const interval = setInterval(() => {
      count++;
      this.emit("update", count);
      if (count >= 5) clearInterval(interval);
    }, 1000);
  }
}

// Ստուգում
const game = new GameEngine();

game.on("start", () => console.log("Listener: Game started!"));
game.on("update", (frame) => console.log(`Listener: Update #${frame}`));

game.run();