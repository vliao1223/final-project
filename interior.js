function rain (count = 20) {
  for (let i = 0; i < count; i++) {
    let x = nn.randomFloat(0, 100)
    let delay = nn.randomFloat(0, 2)
    let duration = nn.randomFloat(0.6, 1)

    nn.create('div')
      .css({
        position: 'absolute',
        left: x + '%',
        top: '0',
        width: '0.1vmin',
        height: '1vmin',
        background: '#005f73',
        animation: `slide-in ${duration}s linear ${delay}s infinite`,
        'animation-fill-mode': 'backwards'
      })
      .addTo('.sky')
  }
}

const script = {
  1: "Hello there, traveler!",
  2: "Welcome to my little corner of the web.",
  3: "I've got to head out now. Take your time and look around.",
}


let state = {
  index: 0,
  light: 0,
}


async function talk () {
  state.index += 1
  if (state.index > 3) {
    return
  }
  nn.get('h1.speech')
    .content(script[state.index])
  nn.get('.person')
    .css('animation', 'shake 0.2s ease-in-out 5')
  await nn.sleep(1000)
  nn.get('.person').css('animation', 'none')
}

let meowing = false
async function meow () {
  if (meowing) {
    return
  }
  meowing = true
  nn.get('.zzz').content("")
  nn.create('p')
    .content('Meow')
    .set('class', 'zzz')
    .set('id', 'meow')
    .addTo('body')
  await nn.sleep(3000)
  nn.get('#meow').remove()
  nn.get('.zzz').content("Z")
  meowing = false
}

const fireplace_bgm = new Audio("fireplace.mp3")
fireplace_bgm.play()

nn.get('.cat')
  .on('click', meow)

nn.on('keydown', talk)
nn.on('load', () => rain(50))
