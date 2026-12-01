const bgm = new Audio("whimsical.mp3")
function playBGM () {
  bgm.loop = true
  bgm.volume = 0
  bgm.play()
}

function changeVolume () {
  let y = window.scrollY / 5000
  bgm.volume = y
}

nn.on('load', playBGM)
nn.on('scroll', changeVolume)