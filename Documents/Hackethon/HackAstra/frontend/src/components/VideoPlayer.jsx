import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { 
  Play, Pause, Volume2, VolumeX, Maximize, Check, 
  AlertCircle, Download, Share2, Eye 
} from 'lucide-react';

const VideoPlayer = ({ 
  videoUrl, 
  title, 
  onProgressUpdate, 
  initialProgress = 0,
  onComplete,
  mentorName = 'Mentor',
  uploadedDate = null
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(initialProgress);
  const [duration, setDuration] = useState(0);
  const [watchedSeconds, setWatchedSeconds] = useState(initialProgress || 0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [videoType, setVideoType] = useState('');
  const [error, setError] = useState(null);
  const playerRef = useRef(null);
  const videoRef = useRef(null);
  const containerRef = useRef(null);
  const intervalRef = useRef(null);

  // Detect video type from URL
  useEffect(() => {
    if (!videoUrl) {
      setError('No video URL provided');
      return;
    }

    let type = 'unknown';
    
    // YouTube detection with validation
    if (videoUrl.includes('youtube.com') || videoUrl.includes('youtu.be') || isValidYouTubeUrl(videoUrl)) {
      if (isValidYouTubeUrl(videoUrl)) {
        type = 'youtube';
      } else {
        setError('Invalid YouTube URL format');
        return;
      }
    } 
    // Vimeo detection
    else if (videoUrl.includes('vimeo.com')) {
      const vimeoId = extractVimeoId(videoUrl);
      if (vimeoId && /^\d+$/.test(vimeoId)) {
        type = 'vimeo';
      } else {
        setError('Invalid Vimeo URL format');
        return;
      }
    } 
    // Direct video file detection
    else if (videoUrl.match(/\.(mp4|webm|ogg|mov|m4v)(\?.*)?$/i)) {
      type = 'html5';
    } 
    // Generic embed URL
    else if (videoUrl.includes('/embed/') || videoUrl.includes('iframe')) {
      type = 'iframe';
    }
    // Try to validate if it's a working URL
    else {
      try {
        new URL(videoUrl);
        type = 'iframe'; // Assume it's an embeddable URL
      } catch {
        setError('Invalid video URL format');
        return;
      }
    }
    
    setVideoType(type);
    setError(null);
  }, [videoUrl]);

  // Extract YouTube video ID
  const extractYouTubeId = (url) => {
    if (!url) return null;
    
    // If it's already just an ID (11 characters, no special chars)
    if (url.length === 11 && /^[a-zA-Z0-9_-]+$/.test(url)) {
      return url;
    }
    
    const patterns = [
      // Standard YouTube URLs
      /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([a-zA-Z0-9_-]{11})/,
      // YouTube shorts
      /youtube\.com\/shorts\/([a-zA-Z0-9_-]{11})/,
      // YouTube mobile
      /m\.youtube\.com\/watch\?v=([a-zA-Z0-9_-]{11})/,
      // Just the ID
      /^([a-zA-Z0-9_-]{11})$/
    ];
    
    for (const pattern of patterns) {
      const match = url.match(pattern);
      if (match && match[1]) {
        return match[1];
      }
    }
    
    return null;
  };

  // Validate YouTube URL
  const isValidYouTubeUrl = (url) => {
    const id = extractYouTubeId(url);
    return id && id.length === 11;
  };

  // Extract Vimeo video ID
  const extractVimeoId = (url) => {
    const match = url.match(/(?:vimeo\.com\/)(\d+)/);
    return match ? match[1] : url;
  };

  // Update progress tracking
  useEffect(() => {
    if (isPlaying && duration > 0) {
      intervalRef.current = setInterval(() => {
        setWatchedSeconds(prev => {
          const newSeconds = prev + 1;
          if (onProgressUpdate) {
            const percentComplete = (newSeconds / duration) * 100;
            onProgressUpdate(newSeconds, percentComplete >= 90);
          }
          return newSeconds;
        });
      }, 1000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isPlaying, duration, onProgressUpdate]);

  const formatTime = (seconds) => {
    if (!seconds || isNaN(seconds)) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleVideoTimeUpdate = () => {
    if (videoRef.current) {
      setWatchedSeconds(videoRef.current.currentTime);
      const percentComplete = (videoRef.current.currentTime / videoRef.current.duration) * 100;
      if (onProgressUpdate) {
        onProgressUpdate(videoRef.current.currentTime, percentComplete >= 90);
      }
    }
  };

  const handleVideoLoadedMetadata = () => {
    if (videoRef.current) {
      setDuration(videoRef.current.duration);
    }
  };

  const toggleFullscreen = () => {
    if (containerRef.current) {
      if (!isFullscreen) {
        if (containerRef.current.requestFullscreen) {
          containerRef.current.requestFullscreen();
        } else if (containerRef.current.webkitRequestFullscreen) {
          containerRef.current.webkitRequestFullscreen();
        }
      } else {
        if (document.exitFullscreen) {
          document.exitFullscreen();
        }
      }
      setIsFullscreen(!isFullscreen);
    }
  };

  if (error) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="relative w-full"
      >
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-6">
          <div className="flex items-center gap-3 text-red-700 dark:text-red-400">
            <AlertCircle className="w-5 h-5" />
            <span>{error}</span>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      className="w-full"
    >
      {/* Video Header */}
      <div className="mb-4 flex items-center justify-between flex-wrap gap-2">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            {title}
          </h3>
          <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 mt-1 flex-wrap">
            <span className="flex items-center gap-1">
              <Eye className="w-4 h-4" />
              {mentorName}
            </span>
            {uploadedDate && (
              <span>•</span>
            )}
            {uploadedDate && (
              <span>{new Date(uploadedDate).toLocaleDateString()}</span>
            )}
            {videoType && (
              <>
                <span>•</span>
                <span className="bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 px-2 py-0.5 rounded text-xs">
                  {videoType.toUpperCase()}
                </span>
              </>
            )}
          </div>
        </div>
        {watchedSeconds > 0 && (
          <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
            <span>{formatTime(watchedSeconds)} watched</span>
            {watchedSeconds >= duration * 0.9 && (
              <Check className="w-4 h-4 text-success-600" />
            )}
          </div>
        )}
      </div>

      {/* Video Player Container */}
      <div 
        ref={containerRef}
        className="relative bg-black rounded-xl overflow-hidden shadow-soft-lg aspect-video group"
      >
        {videoType === 'youtube' && (
          <iframe
            className="w-full h-full"
            src={`https://www.youtube.com/embed/${extractYouTubeId(videoUrl)}?enablejsapi=1&rel=0`}
            title={title}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            onLoad={() => setDuration(600)} // Default duration
          />
        )}
        
        {videoType === 'vimeo' && (
          <iframe
            className="w-full h-full"
            src={`https://player.vimeo.com/video/${extractVimeoId(videoUrl)}`}
            title={title}
            frameBorder="0"
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
            onLoad={() => setDuration(600)} // Default duration
          />
        )}
        
        {videoType === 'html5' && (
          <video
            ref={videoRef}
            className="w-full h-full"
            controls
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            onTimeUpdate={handleVideoTimeUpdate}
            onLoadedMetadata={handleVideoLoadedMetadata}
            onVolumeChange={(e) => setIsMuted(e.target.volume === 0)}
          >
            <source src={videoUrl} />
            Your browser does not support the video tag.
          </video>
        )}
        
        {videoType === 'iframe' && (
          <iframe
            className="w-full h-full"
            src={videoUrl}
            title={title}
            frameBorder="0"
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
          />
        )}
        
        {videoType === 'unknown' && (
          <div className="w-full h-full flex items-center justify-center bg-gray-800">
            <div className="text-center">
              <AlertCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-400 mb-2">Unable to determine video type</p>
              <p className="text-gray-500 text-sm">Video URL: {videoUrl}</p>
            </div>
          </div>
        )}

        {/* Control Overlay for Fullscreen Button */}
        <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={toggleFullscreen}
            className="p-2 bg-black/50 hover:bg-black/70 rounded-lg text-white transition-colors"
            title="Fullscreen"
          >
            <Maximize className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Progress Bar */}
      {videoType === 'html5' && (
        <div className="mt-4">
          <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400 mb-2">
            <span>Watch Progress</span>
            <span>{duration > 0 ? Math.round((watchedSeconds / duration) * 100) : 0}%</span>
          </div>
          <div className="progress-bar h-2">
            <motion.div
              initial={{ width: `${initialProgress || 0}%` }}
              animate={{ width: `${duration > 0 ? (watchedSeconds / duration) * 100 : 0}%` }}
              className="progress-fill"
            />
          </div>
        </div>
      )}

      {/* Video Info Card */}
      <div className="mt-4 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
            {videoType === 'html5' ? (
              <span>Duration: {formatTime(duration)}</span>
            ) : (
              <span>Click play to start watching</span>
            )}
          </div>
          <div className="flex items-center gap-2">
            {watchedSeconds >= duration * 0.9 && (
              <span className="badge-success text-xs">
                ✓ Video Completed
              </span>
            )}
            {videoType === 'html5' && (
              <button className="text-sm text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300 flex items-center gap-1">
                <Download className="w-4 h-4" />
                Save
              </button>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default VideoPlayer;
