export function startGame(container: HTMLElement): void {
    const canvas = document.createElement('canvas')
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight
    canvas.style.position = 'fixed'
    canvas.style.inset = '0'
    canvas.style.width = '100%'
    canvas.style.height = '100%'
    container.appendChild(canvas)

    const ctx = canvas.getContext('2d')
    // in case browser doesnt support getContext/ canvas, in practice doesnt matter
    if (!ctx) {
        throw new Error('Canvas 2D is not supported in this browser')
    }

    ctx.fillStyle = '#87ceeb'
    ctx.fillRect(0, 0, canvas.width, canvas.height)

}