const EventEmitter = require('events');

class MyEmitter extends EventEmitter {
  greet(name) {
    this.emit('greet', name);
  }
  exit(code) {
    this.emit('exit', code);
  }
}

const app = new MyEmitter();
app.on('greet', name => console.log(`Hello, ${name}!`));
app.on('exit', code => console.log(`Exit event received. Code: ${code}`));

app.greet('Student');
app.exit(0);
