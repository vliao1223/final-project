const bgm = new Audio("whimsical.mp3")
let started = false

function playBGM () {
  if (started) {
    return
  }
  
  bgm.loop = true
  bgm.volume = 0
  bgm.play()
}

function changeVolume () {
  let y = window.scrollY / 5000
  bgm.volume = y
}

nn.on('load', playBGM)
nn.on('keydown', playBGM)
nn.on('click', playBGM)
nn.on('mousemove', playBGM)
nn.on('scroll', changeVolume)