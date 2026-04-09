import React, { memo } from 'react'

interface PlayerControlsProps {
    isPlaying: boolean
    onPlayPause: () => void
    onNext: () => void
    onPrev: () => void
    currentTrackName?: string
    volume: number
    onVolumeChange: (vol: number) => void
    currentTime: number
    duration: number
    onSeek: (time: number) => void
}

const formatTime = (time: number) => {
    if (!time || isNaN(time)) return '0:00'
    const minutes = Math.floor(time / 60)
    const seconds = Math.floor(time % 60)
    return `${minutes}:${seconds.toString().padStart(2, '0')}`
}

export const PlayerControls: React.FC<PlayerControlsProps> = memo(({
    isPlaying, onPlayPause, onNext, onPrev, currentTrackName,
    volume, onVolumeChange, currentTime, duration, onSeek
}) => {
    return (
        <div className="controls-bar">
            {/* Track Info */}
            <div className="track-info-container">
                <div className="track-name-display">
                    {currentTrackName || 'No Track Selected'}
                </div>
                <div className="time-display">
                    {formatTime(currentTime)} / {formatTime(duration)}
                </div>
            </div>

            <div className="center-controls">
                {/* Controls */}
                <div className="buttons-container">
                    <button onClick={onPrev} className="control-btn">⏮</button>

                    <button
                        onClick={onPlayPause}
                        className="play-pause-btn"
                    >
                        {isPlaying ? '⏸' : '▶'}
                    </button>

                    <button onClick={onNext} className="control-btn">⏭</button>
                </div>

                {/* Progress Bar */}
                <div className="progress-container">
                    <input
                        type="range"
                        min="0"
                        max={duration || 0}
                        value={currentTime}
                        onChange={(e) => onSeek(Number(e.target.value))}
                        className="progress-slider"
                        aria-label="Track progress"
                    />
                </div>
            </div>

            {/* Volume */}
            <div className="volume-container">
                <span className="volume-icon" aria-hidden="true">🔊</span>
                <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.01"
                    value={volume}
                    onChange={(e) => onVolumeChange(Number(e.target.value))}
                    className="volume-slider"
                    aria-label="Volume control"
                />
            </div>
        </div>
    )
})
