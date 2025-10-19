'use client'
import { cn } from '../lib/utils'
import { useState, useEffect, useRef } from 'react'
import { Mic, MicOff, Volume2, VolumeX, Power, Zap, Brain, Shield, Settings, Activity } from 'lucide-react'

export type JarvisVoiceAIProps = {
    className?: string
    onCommand?: (command: string) => void
    onStatusChange?: (status: string) => void
}

export function JarvisVoiceAI({ className, onCommand, onStatusChange }: JarvisVoiceAIProps) {
    const [isListening, setIsListening] = useState(false)
    const [isSpeaking, setIsSpeaking] = useState(false)
    const [isActive, setIsActive] = useState(true)
    const [currentCommand, setCurrentCommand] = useState('')
    const [jarvisResponse, setJarvisResponse] = useState('JARVIS online and ready, sir.')
    const [audioLevel, setAudioLevel] = useState(0)
    const [systemStatus, setSystemStatus] = useState('Standby')
    
    const recognition = useRef<any>(null)
    const synthesis = useRef<any>(null)

    useEffect(() => {
        // Initialize Speech Recognition
        if (typeof window !== 'undefined' && 'webkitSpeechRecognition' in window) {
            const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition
            recognition.current = new SpeechRecognition()
            recognition.current.continuous = true
            recognition.current.interimResults = true
            recognition.current.lang = 'en-US'

            recognition.current.onstart = () => {
                setSystemStatus('Listening')
                onStatusChange?.('listening')
            }

            recognition.current.onresult = (event: any) => {
                const transcript = Array.from(event.results)
                    .map((result: any) => result[0])
                    .map((result: any) => result.transcript)
                    .join('')

                setCurrentCommand(transcript)
                
                if (event.results[event.results.length - 1].isFinal) {
                    handleVoiceCommand(transcript)
                }
            }

            recognition.current.onerror = () => {
                setIsListening(false)
                setSystemStatus('Error')
            }

            recognition.current.onend = () => {
                setIsListening(false)
                setSystemStatus('Standby')
            }
        }

        // Initialize Speech Synthesis
        if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
            synthesis.current = window.speechSynthesis
        }

        // Simulate audio level animation
        const audioInterval = setInterval(() => {
            if (isListening) {
                setAudioLevel(Math.random() * 100)
            } else {
                setAudioLevel(0)
            }
        }, 100)

        return () => clearInterval(audioInterval)
    }, [isListening, onStatusChange])

    const handleVoiceCommand = (command: string) => {
        const lowerCommand = command.toLowerCase()
        let response = ''

        // JARVIS command processing
        if (lowerCommand.includes('open youtube') || lowerCommand.includes('play music')) {
            response = 'Opening YouTube for you, sir. Playing your preferred music selection.'
            window.open('https://youtube.com', '_blank')
        } else if (lowerCommand.includes('weather')) {
            response = 'Current weather is 28 degrees and sunny, sir. Quite pleasant today.'
        } else if (lowerCommand.includes('time')) {
            const time = new Date().toLocaleTimeString()
            response = `The current time is ${time}, sir.`
        } else if (lowerCommand.includes('news') || lowerCommand.includes('tech news')) {
            response = 'Here are today\'s top stories - AI advancements continue, and new tech innovations are trending.'
        } else if (lowerCommand.includes('search')) {
            const query = lowerCommand.replace('search', '').trim()
            response = `Searching for ${query}, sir. Results incoming.`
            window.open(`https://google.com/search?q=${encodeURIComponent(query)}`, '_blank')
        } else if (lowerCommand.includes('good night') || lowerCommand.includes('shutdown')) {
            response = 'Good night, sir. Entering standby mode.'
            setIsActive(false)
        } else if (lowerCommand.includes('wake up') || lowerCommand.includes('activate')) {
            response = 'JARVIS online and ready, sir.'
            setIsActive(true)
        } else {
            response = 'Understood, sir. Processing your request now.'
        }

        setJarvisResponse(response)
        speakResponse(response)
        onCommand?.(command)
    }

    const speakResponse = (text: string) => {
        if (synthesis.current && isActive) {
            setIsSpeaking(true)
            setSystemStatus('Responding')
            
            const utterance = new SpeechSynthesisUtterance(text)
            utterance.rate = 0.9
            utterance.pitch = 0.8
            utterance.volume = 0.8
            
            utterance.onend = () => {
                setIsSpeaking(false)
                setSystemStatus('Standby')
            }
            
            synthesis.current.speak(utterance)
        }
    }

    const toggleListening = () => {
        if (!isActive) return

        if (isListening) {
            recognition.current?.stop()
            setIsListening(false)
        } else {
            recognition.current?.start()
            setIsListening(true)
        }
    }

    const toggleMute = () => {
        if (synthesis.current) {
            if (isSpeaking) {
                synthesis.current.cancel()
                setIsSpeaking(false)
            }
        }
    }

    const togglePower = () => {
        setIsActive(!isActive)
        if (isActive) {
            recognition.current?.stop()
            synthesis.current?.cancel()
            setIsListening(false)
            setIsSpeaking(false)
            setSystemStatus('Offline')
        } else {
            setSystemStatus('Standby')
            setJarvisResponse('JARVIS systems online. How may I assist you, sir?')
        }
    }

    return (
        <div className={cn('relative min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 text-white overflow-hidden', className)}>
            {/* Background Grid */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.1)_1px,transparent_1px)] bg-[size:50px_50px]" />
            
            {/* Central JARVIS Interface */}
            <div className="relative z-10 flex flex-col items-center justify-center min-h-screen p-8">
                {/* Status Header */}
                <div className="text-center mb-12">
                    <div className="flex items-center justify-center gap-3 mb-4">
                        <Zap className={cn("w-8 h-8", isActive ? "text-blue-400" : "text-gray-600")} />
                        <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                            J.A.R.V.I.S
                        </h1>
                        <Brain className={cn("w-8 h-8", isActive ? "text-blue-400" : "text-gray-600")} />
                    </div>
                    <p className="text-lg text-blue-300 mb-2">Just A Rather Very Intelligent System</p>
                    <div className="flex items-center justify-center gap-2">
                        <Activity className={cn("w-4 h-4", isActive ? "text-green-400" : "text-red-400")} />
                        <span className={cn("text-sm", isActive ? "text-green-400" : "text-red-400")}>
                            Status: {systemStatus}
                        </span>
                    </div>
                </div>

                {/* Main Voice Interface */}
                <div className="relative mb-12">
                    {/* Audio Visualization */}
                    <div className="absolute inset-0 flex items-center justify-center">
                        {[...Array(8)].map((_, i) => (
                            <div
                                key={i}
                                className="w-1 bg-blue-400 mx-1 rounded-full transition-all duration-150"
                                style={{
                                    height: isListening ? `${20 + (audioLevel * 0.8) + (i * 5)}px` : '20px',
                                    opacity: isListening ? 0.8 : 0.3
                                }}
                            />
                        ))}
                    </div>
                    
                    {/* Central Control Button */}
                    <button
                        onClick={toggleListening}
                        disabled={!isActive}
                        className={cn(
                            "relative z-10 w-32 h-32 rounded-full border-4 transition-all duration-300",
                            isListening 
                                ? "border-red-400 bg-red-500/20 shadow-lg shadow-red-500/25" 
                                : isActive
                                    ? "border-blue-400 bg-blue-500/20 shadow-lg shadow-blue-500/25 hover:bg-blue-500/30"
                                    : "border-gray-600 bg-gray-500/20"
                        )}
                    >
                        {isListening ? (
                            <MicOff className="w-12 h-12 text-red-400 mx-auto" />
                        ) : (
                            <Mic className={cn("w-12 h-12 mx-auto", isActive ? "text-blue-400" : "text-gray-600")} />
                        )}
                    </button>
                </div>

                {/* Command Display */}
                <div className="text-center mb-8 min-h-[120px] max-w-4xl">
                    {currentCommand && (
                        <div className="mb-4 p-4 bg-blue-900/30 rounded-lg border border-blue-700/30">
                            <p className="text-blue-300 text-sm mb-1">Voice Input:</p>
                            <p className="text-white">&quot;{currentCommand}&quot;</p>
                        </div>
                    )}
                    
                    <div className="p-6 bg-slate-900/50 rounded-xl border border-slate-700/50">
                        <div className="flex items-center gap-2 mb-3">
                            <Shield className="w-5 h-5 text-blue-400" />
                            <span className="text-blue-400 font-semibold">JARVIS Response:</span>
                        </div>
                        <p className={cn(
                            "text-lg leading-relaxed",
                            isSpeaking ? "text-cyan-300" : "text-white"
                        )}>
                            {jarvisResponse}
                        </p>
                    </div>
                </div>

                {/* Control Panel */}
                <div className="flex items-center gap-6">
                    <button
                        onClick={toggleMute}
                        className={cn(
                            "p-3 rounded-full border transition-all duration-300",
                            isSpeaking
                                ? "border-orange-400 bg-orange-500/20 text-orange-400 hover:bg-orange-500/30"
                                : "border-slate-600 bg-slate-700/20 text-slate-400 hover:bg-slate-700/30"
                        )}
                        title="Mute/Unmute"
                    >
                        {isSpeaking ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
                    </button>

                    <button
                        onClick={togglePower}
                        className={cn(
                            "p-4 rounded-full border-2 transition-all duration-300",
                            isActive
                                ? "border-green-400 bg-green-500/20 text-green-400 hover:bg-green-500/30"
                                : "border-red-400 bg-red-500/20 text-red-400 hover:bg-red-500/30"
                        )}
                        title="Power On/Off"
                    >
                        <Power className="w-6 h-6" />
                    </button>

                    <button
                        className="p-3 rounded-full border border-slate-600 bg-slate-700/20 text-slate-400 hover:bg-slate-700/30 transition-all duration-300"
                        title="Settings"
                    >
                        <Settings className="w-5 h-5" />
                    </button>
                </div>

                {/* Feature List */}
                <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl text-center">
                    <div className="p-6 bg-slate-800/30 rounded-lg border border-slate-700/30">
                        <h3 className="text-blue-400 font-semibold mb-3">Voice Commands</h3>
                        <p className="text-sm text-slate-300">Natural speech recognition with instant response processing</p>
                    </div>
                    <div className="p-6 bg-slate-800/30 rounded-lg border border-slate-700/30">
                        <h3 className="text-blue-400 font-semibold mb-3">Task Execution</h3>
                        <p className="text-sm text-slate-300">Open apps, search web, get weather, news and time updates</p>
                    </div>
                    <div className="p-6 bg-slate-800/30 rounded-lg border border-slate-700/30">
                        <h3 className="text-blue-400 font-semibold mb-3">Intelligent Response</h3>
                        <p className="text-sm text-slate-300">Context-aware conversations with personality and memory</p>
                    </div>
                </div>

                {/* Instructions */}
                <div className="mt-12 text-center text-slate-400 text-sm max-w-3xl">
                    <p className="mb-2">
                        <strong className="text-blue-400">Voice Commands:</strong> &quot;Hey JARVIS, open YouTube&quot; • &quot;What&apos;s the weather?&quot; • &quot;Search for AI news&quot; • &quot;What time is it?&quot;
                    </p>
                    <p>
                        Click the microphone to start listening. JARVIS will respond with voice and execute commands automatically.
                    </p>
                </div>
            </div>

            {/* Ambient Animation */}
            <div className="absolute inset-0 pointer-events-none">
                {[...Array(20)].map((_, i) => (
                    <div
                        key={i}
                        className="absolute w-1 h-1 bg-blue-400/30 rounded-full animate-pulse"
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                            animationDelay: `${Math.random() * 2}s`,
                            animationDuration: `${2 + Math.random() * 2}s`
                        }}
                    />
                ))}
            </div>
        </div>
    )
}