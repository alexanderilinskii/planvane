// A silent mono sink. Transfer PCM to the recognizer in small batches.
class LocalInput extends AudioWorkletProcessor {
  constructor(){
    super()
    this.buffer=new Float32Array(2048)
    this.used=0
    this.port.onmessage=()=>{this.flush();this.port.postMessage(null)}
  }
  flush(){
    if(!this.used)return
    const chunk=this.buffer.slice(0,this.used)
    this.port.postMessage(chunk,[chunk.buffer])
    this.used=0
  }
  process(inputs){
    const mono=inputs[0][0]
    if(mono)for(const v of mono){
      this.buffer[this.used++]=v*32768
      if(this.used===this.buffer.length)this.flush()
    }
    return true
  }
}
registerProcessor('planvane-input',LocalInput)
