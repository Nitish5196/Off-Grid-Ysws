const stars = document.querySelector('.stars')
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')

for (let i = 0; i < 36; i++) {
  const star = document.createElement('i')
  star.style.left = Math.random() * 100 + '%'
  star.style.top = Math.random() * 100 + '%'
  star.style.animationDelay = -Math.random() * 6 + 's'
  stars.append(star)
}

function setupLight(button) {
  let hovering = false
  let glowing = false
  let timer

  function update() {
    const focused = button.matches(':focus-visible')
    button.classList.toggle('on', hovering || focused || glowing)
  }

  function glow(duration) {
    clearTimeout(timer)
    glowing = true
    update()
    timer = setTimeout(() => {
      glowing = false
      update()
    }, duration)
  }

  button.onpointerenter = event => {
    hovering = event.pointerType === 'mouse'
    update()
  }
  button.onpointerleave = () => {
    hovering = false
    update()
  }
  button.onfocus = update
  button.onblur = update
  button.onclick = () => glow(button.classList.contains('sky') ? 2300 : 1000)

  function flicker() {
    if (!document.hidden && !reducedMotion.matches && !glowing) {
      glow(90 + Math.random() * 120)
    }
    setTimeout(flicker, 1400 + Math.random() * 2000)
  }

  if (button.classList.contains('lamp')) {
    setTimeout(flicker, button.classList.contains('right') ? 350 : 1100)
  }
}

document.querySelectorAll('.lamp, .sky').forEach(setupLight)
