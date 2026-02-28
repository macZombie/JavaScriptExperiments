// run_kiki_node.js
// Minimal Node runner that provides tiny DOM stubs so kiki.js can run in Node.

const fs = require('fs');
const path = require('path');

const elements = {};
function createElementStub(id){
  const el = {
    id: id || '',
    innerHTML: '',
    children: [],
    appendChild(child){ this.children.push(child); },
    style: {},
    setAttribute: function(){},
    get value(){ return this._value || ''; },
    set value(v){ this._value = v; }
  };
  if(id) elements[id] = el;
  return el;
}

global.document = {
  getElementById: function(id){
    if(!elements[id]) return createElementStub(id);
    return elements[id];
  },
  createElement: function(tag){
    if(tag === 'img'){
      const img = {
        _src: '',
        style: {},
        onload: null,
        onerror: null,
      };
      Object.defineProperty(img, 'src', {
        set(val){
          this._src = val;
          try{
            const resolved = path.isAbsolute(val) ? val : path.resolve(process.cwd(), val);
            if(fs.existsSync(resolved)){
              if(typeof this.onload === 'function') this.onload();
            } else {
              if(typeof this.onerror === 'function') this.onerror(new Error('file not found: ' + resolved));
            }
          } catch(err){
            if(typeof this.onerror === 'function') this.onerror(err);
          }
        },
        get(){ return this._src; }
      });
      return img;
    }
    // generic element
    return { innerHTML: '', style: {}, appendChild(){}, onload:null, onerror:null };
  }
};

global.window = {};

do {
  // ensure some named elements exist that kiki.js expects
  createElementStub('myID');
  createElementStub('textPanel');
  createElementStub('bmpDisplay');
  createElementStub('textInput');
  createElementStub('bmpInput');
} while(false);

console.log('Runner: starting kiki.js');
require('./kiki.js');
console.log('Runner: finished');
