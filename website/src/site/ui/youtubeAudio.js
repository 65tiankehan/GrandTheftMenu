// The background track as an "audio element" fed by YouTube's player, which sits outside the window:
// play, pause and volume in, play state out. Nothing is loaded from YouTube before the first play().
let api
function loadApi() {
  if (!api) {
    api = new Promise((resolve, reject) => {
      if (window.YT?.Player) {
        resolve(window.YT)
        return
      }
      window.onYouTubeIframeAPIReady = () => resolve(window.YT)
      const script = document.createElement('script')
      script.src = 'https://www.youtube.com/iframe_api'
      script.onerror = () => {
        api = null
        script.remove()
        reject(new Error('YouTube API blocked'))
      }
      document.head.append(script)
    })
  }
  return api
}

export function createYouTubeAudio(videoId, onPlaying) {
  let player = null
  let host = null
  let loading = false
  let wanted = false
  let volume = 1
  let dead = false

  function load() {
    if (loading) return
    loading = true
    loadApi().then((YT) => {
      if (dead) return
      host = document.createElement('div')
      host.className = 'music-source'
      host.inert = true
      host.setAttribute('aria-hidden', 'true')
      const mount = document.createElement('div')
      host.append(mount)
      document.body.append(host)
      new YT.Player(mount, {
        host: 'https://www.youtube-nocookie.com',
        videoId,
        width: '200',
        height: '200',
        playerVars: { autoplay: 1, loop: 1, playlist: videoId, playsinline: 1, controls: 0, disablekb: 1 },
        events: {
          onReady: (event) => {
            player = event.target
            player.setVolume(Math.round(volume * 100))
            if (wanted) player.playVideo()
            else player.pauseVideo()
          },
          onStateChange: (event) => onPlaying(event.data === 1),
          onError: () => onPlaying(false),
        },
      })
    }).catch(() => {
      loading = false
      onPlaying(false)
    })
  }

  return {
    play() {
      wanted = true
      if (player) player.playVideo()
      else load()
    },
    pause() {
      wanted = false
      player?.pauseVideo()
    },
    set volume(value) {
      volume = value
      player?.setVolume(Math.round(value * 100))
    },
    destroy() {
      dead = true
      player?.destroy()
      host?.remove()
    },
  }
}
