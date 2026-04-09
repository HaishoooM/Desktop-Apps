import { useState, useRef, useEffect, useMemo, useCallback } from 'react'
import { Playlist } from './components/Playlist'
import { PlayerControls } from './components/PlayerControls'
import './index.css'

function App() {
  const [tracks, setTracks] = useState<string[]>([])
  const [currentInfo, setCurrentInfo] = useState<{ index: number, src: string } | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [volume, setVolume] = useState(1)
  const [progress, setProgress] = useState(0)
  const [duration, setDuration] = useState(0)
  const audioRef = useRef<HTMLAudioElement>(null)
  const dragRef = useRef<HTMLDivElement>(null)

  const handleAddFiles = useCallback(async () => {
    try {
      const files = await window.electronAPI.selectFiles()
      if (files && files.length > 0) {
        setTracks(prev => {
          const newTracks = [...prev]
          files.forEach(f => {
            if (!newTracks.includes(f)) newTracks.push(f)
          })
          return newTracks
        })
      }
    } catch (e) {
      console.error('Failed to load files', e)
    }
  }, [])

  const playTrack = useCallback((index: number) => {
    if (index < 0 || index >= tracks.length) return
    // Encode the path to ensure it passes through the URL safely
    const src = `media://${encodeURIComponent(tracks[index])}`
    setCurrentInfo({ index, src })
    setIsPlaying(true)
  }, [tracks])

  const handleNext = () => {
    if (!currentInfo && tracks.length > 0) playTrack(0)
    else if (currentInfo && currentInfo.index < tracks.length - 1) {
      playTrack(currentInfo.index + 1)
    }
  }

  const handlePrev = () => {
    if (!currentInfo) return
    if (currentInfo.index > 0) {
      playTrack(currentInfo.index - 1)
    }
  }

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) audioRef.current.play().catch(e => console.warn("Play error:", e))
      else audioRef.current.pause()
    }
  }, [isPlaying])

  useEffect(() => {
    if (currentInfo && audioRef.current) {
      audioRef.current.src = currentInfo.src
      audioRef.current.volume = volume
      if (isPlaying) audioRef.current.play().catch(e => console.warn("Play error:", e))
    }
  }, [currentInfo])

  const handleVolumeChange = (newVolume: number) => {
    setVolume(newVolume)
    if (audioRef.current) {
      audioRef.current.volume = newVolume
    }
  }

  const handleSeek = (time: number) => {
    if (audioRef.current) {
      audioRef.current.currentTime = time
      setProgress(time)
    }
  }

  const onTimeUpdate = () => {
    if (audioRef.current) {
      setProgress(audioRef.current.currentTime)
    }
  }

  const onLoadedMetadata = () => {
    if (audioRef.current) {
      setDuration(audioRef.current.duration)
    }
  }

  // Apply drag region via DOM to avoid inline style warning AND css validation warning
  useEffect(() => {
    if (dragRef.current) {
      (dragRef.current.style as any).webkitAppRegion = 'drag'
    }
  }, [])

  const currentTrackName = useMemo(() => {
    return currentInfo ? tracks[currentInfo.index]?.split(/[/\\]/).pop() : undefined
  }, [currentInfo, tracks])


  return (
    <div className="app-container">
      <div className="title-drag">
        <div ref={dragRef} className="drag-tab">
          ⋮⋮
        </div>
      </div>

      <div className="main-content">
        <Playlist
          tracks={tracks}
          currentIndex={currentInfo?.index ?? -1}
          onPlay={playTrack}
          onAdd={handleAddFiles}
        />

        <div className="visualizer-area">
          {currentInfo ? (
            <div className="now-playing-container">
              <div className="album-art-placeholder">
                🎵
              </div>
              <h1 className="track-title">{currentTrackName}</h1>
              <p className="track-status">Now Playing</p>
            </div>
          ) : (
            <div className="no-track-msg">
              Select files to begin playback
            </div>
          )}
        </div>
      </div>

      <PlayerControls
        isPlaying={isPlaying}
        onPlayPause={() => setIsPlaying(!isPlaying)}
        onNext={handleNext}
        onPrev={handlePrev}
        currentTrackName={currentTrackName}
        volume={volume}
        onVolumeChange={handleVolumeChange}
        currentTime={progress}
        duration={duration}
        onSeek={handleSeek}
      />

      <audio
        ref={audioRef}
        onEnded={handleNext}
        onPause={() => setIsPlaying(false)}
        onPlay={() => setIsPlaying(true)}
        onTimeUpdate={onTimeUpdate}
        onLoadedMetadata={onLoadedMetadata}
      />
    </div>
  )
}
export default App
