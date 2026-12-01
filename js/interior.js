const bgm = new Audio("sound/fireplace.mp3")
function playBGM () {
  bgm.loop = true
  bgm.play()
} 
nn.on('load', playBGM)

function rain (count = 50) {
  for (let i = 0; i < count; i+=1) {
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
  1: "Well, well! What have we here? A traveler at my doorstep!",
  2: "Welcome, dear friend. It's not often I get visitors out here in the woods.",
  3: "Feel free to wander and make yourself at home."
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
  nn.get('p.speech')
    .content(script[state.index])
  nn.get('.person')
    .css('animation', 'shake 0.2s ease-in-out 5')
  await nn.sleep(1000)
  nn.get('.person').css('animation', 'none')
}

const meow_sfx = new Audio("sound/meow.mp3")
meow_sfx.volume = 0.5
let meowing = false
async function meow () {
  if (meowing) {
    return
  }
  meowing = true
  nn.get('.zzz').content("")
  meow_sfx.play()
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

nn.get('.cat').on('click', meow)
nn.on('keydown', talk)
nn.on('load', () => rain())
