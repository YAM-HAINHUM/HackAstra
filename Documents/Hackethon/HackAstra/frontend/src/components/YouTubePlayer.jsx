import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, Volume2, VolumeX, Maximize, Check } from 'lucide-react';

const YouTubePlayer = ({ 
  videoId, 
  title, 
  onProgressUpdate, 
  initialProgress = 0,
  onComplete 
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(initialProgress);
  const [duration, setDuration] = useState(0);
  const [watchedSeconds, setWatchedSeconds] = useState(0);
  const playerRef = useRef(null);
  const intervalRef = useRef(null);

  // Extract video ID from YouTube URL if full URL is provided
  const extractVideoId = (url) => {
    if (!url) return null;
    
    // If it's already just an ID, return it
    if (url.length === 11 && !url.includes('/') && !url.includes('?')) {
      return url;
    }
    
    // Extract from various YouTube URL formats
    const patterns = [
      /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\n?#]+)/,
      /^([a-zA-Z0-9_-]{11})$/
    ];
    
    for (const pattern of patterns) {
      const match = url.match(pattern);
      if (match && match[1]) {
        return match[1];
      }
    }
    
    return url;
  };

  const actualVideoId = extractVideoId(videoId);

  useEffect(() => {
    // Load YouTube IFrame API
    if (!window.YT) {
      const tag = document.createElement('script');
      tag.src = 'https://www.youtube.com/iframe_api';
      const firstScriptTag = document.getElementsByTagName('script')[0];
      firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (isPlaying) {
      intervalRef.current = setInterval(() => {
        setWatchedSeconds(prev => {
          const newSeconds = prev + 1;
          if (onProgressUpdate && duration > 0) {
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
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const embedUrl = `https://www.youtube.com/embed/${actualVideoId}?enablejsapi=1&rel=0`;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      className="relative w-full"
    >
      {/* Video Title */}
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
          {title}
        </h3>
        {watchedSeconds > 0 && (
          <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
            <span>{formatTime(watchedSeconds)} watched</span>
            {onComplete && watchedSeconds >= duration * 0.9 && (
              <Check className="w-4 h-4 text-success-600" />
            )}
          </div>
        )}
      </div>

      {/* Video Player */}
      <div className="relative bg-black rounded-xl overflow-hidden shadow-soft-lg aspect-video">
        <iframe
          ref={playerRef}
          className="w-full h-full"
          src={embedUrl}
          title={title}
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          onLoad={(e) => {
            // Simulate duration (YouTube IFrame API would give actual duration)
            // For demo purposes, estimate based on typical video length
            setDuration(600); // 10 minutes default
          }}
        />
      </div>

      {/* Progress Bar */}
      <div className="mt-4">
        <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400 mb-2">
          <span>Watch Progress</span>
          <span>{Math.round((watchedSeconds / duration) * 100)}%</span>
        </div>
        <div className="progress-bar h-2">
          <motion.div
            initial={{ width: `${initialProgress}%` }}
            animate={{ width: `${(watchedSeconds / duration) * 100}%` }}
            className="progress-fill"
          />
        </div>
      </div>

      {/* Video Info */}
      <div className="mt-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-600 dark:text-gray-400">
            Click play to start watching
          </span>
          {watchedSeconds >= duration * 0.9 && (
            <span className="badge-success text-xs">
              ✓ Video Completed
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default YouTubePlayer;
