const bgm = new Audio("sound/whimsical.mp3")
function playBGM () {
  bgm.loop = true
  bgm.play()
} 
nn.on('load', playBGM)

function changeVolume () {
  let y = window.scrollY / 5000
  bgm.volume = y
}

nn.on('load', changeVolume)
nn.on('scroll', changeVolume)