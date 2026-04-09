import React, { memo } from 'react'

interface PlaylistProps {
    tracks: string[]
    currentIndex: number
    onPlay: (index: number) => void
    onAdd: () => void
}

export const Playlist: React.FC<PlaylistProps> = memo(({ tracks, currentIndex, onPlay, onAdd }) => {
    return (
        <div className="playlist-sidebar">
            <div className="playlist-header">
                <h2 className="playlist-title">Library</h2>
                <button className="add-files-btn" onClick={onAdd}>
                    Add Files +
                </button>
            </div>

            <div className="playlist-content">
                {tracks.length === 0 ? (
                    <div className="empty-playlist-msg">
                        No tracks loaded
                    </div>
                ) : (
                    <ul className="playlist-list">
                        {tracks.map((track, i) => {
                            const filename = track.split(/[/\\]/).pop();
                            const isActive = i === currentIndex;
                            return (
                                <li key={i}
                                    onClick={() => onPlay(i)}
                                    className={`playlist-item ${isActive ? 'active' : ''}`}
                                >
                                    {filename}
                                </li>
                            )
                        })}
                    </ul>
                )}
            </div>
        </div>
    )
})
