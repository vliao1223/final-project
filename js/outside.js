const bgm = new Audio("sound/whimsical.mp3")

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
nn.on('load', changeVolume)
nn.on('scroll', changeVolume)