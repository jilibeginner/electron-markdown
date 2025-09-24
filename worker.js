self.onmessage = (event) => {
  console.log('event', event)
  const port = event.ports[0]
  if (port) {
    setInterval(() => {
      const randomData = Math.random()
      port.postMessage(randomData)
    }, 1000)
  }
}
