/// <reference types="vite/client" />
import 'react'

declare global {
    interface Window {
        electronAPI: {
            selectFiles: () => Promise<string[]>
        }
    }
}

declare module 'react' {
    interface CSSProperties {
        WebkitAppRegion?: 'drag' | 'no-drag'
    }
}
