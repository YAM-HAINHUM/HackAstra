import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Trash2, Edit2, Eye, EyeOff, Check, AlertCircle, Link as LinkIcon, Upload } from 'lucide-react';

const AddVideoModal = ({ isOpen, onClose, onAdd, lessonId }) => {
  const [formData, setFormData] = useState({
    title: '',
    url: '',
    order: 1,
    duration: 0
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [urlPreview, setUrlPreview] = useState(null);

  // Validate and preview URL
  const validateUrl = (url) => {
    if (!url.trim()) {
      setUrlPreview(null);
      return;
    }

    let preview = { type: 'unknown', valid: false, message: '' };
    
    try {
      // YouTube validation
      if (url.includes('youtube.com') || url.includes('youtu.be') || /^[a-zA-Z0-9_-]{11}$/.test(url)) {
        const ytId = extractYouTubeId(url);
        if (ytId && ytId.length === 11) {
          preview = {
            type: 'youtube',
            valid: true,
            message: `✅ Valid YouTube video (ID: ${ytId})`,
            thumbnail: `https://img.youtube.com/vi/${ytId}/mqdefault.jpg`
          };
        } else {
          preview = { type: 'youtube', valid: false, message: '❌ Invalid YouTube URL format' };
        }
      }
      // Vimeo validation
      else if (url.includes('vimeo.com')) {
        const vimeoId = url.match(/vimeo\.com\/(\d+)/);
        if (vimeoId && vimeoId[1]) {
          preview = {
            type: 'vimeo',
            valid: true,
            message: `✅ Valid Vimeo video (ID: ${vimeoId[1]})`
          };
        } else {
          preview = { type: 'vimeo', valid: false, message: '❌ Invalid Vimeo URL format' };
        }
      }
      // Direct video file
      else if (url.match(/\.(mp4|webm|ogg|mov|m4v)(\?.*)?$/i)) {
        const extension = url.match(/\.(mp4|webm|ogg|mov|m4v)/i)[1].toUpperCase();
        preview = {
          type: 'html5',
          valid: true,
          message: `✅ Valid ${extension} video file`
        };
      }
      // Generic URL
      else {
        new URL(url); // This will throw if invalid
        preview = {
          type: 'iframe',
          valid: true,
          message: '✅ Valid URL - will attempt to embed'
        };
      }
    } catch {
      preview = { type: 'unknown', valid: false, message: '❌ Invalid URL format' };
    }
    
    setUrlPreview(preview);
  };

  // Extract YouTube ID helper
  const extractYouTubeId = (url) => {
    if (!url) return null;
    
    if (url.length === 11 && /^[a-zA-Z0-9_-]+$/.test(url)) {
      return url;
    }
    
    const patterns = [
      /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([a-zA-Z0-9_-]{11})/,
      /youtube\.com\/shorts\/([a-zA-Z0-9_-]{11})/,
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

  const handleUrlChange = (e) => {
    const url = e.target.value;
    setFormData({ ...formData, url });
    validateUrl(url);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.title.trim()) {
      setError('Video title is required');
      return;
    }
    
    if (!formData.url.trim()) {
      setError('Video URL is required');
      return;
    }

    if (urlPreview && !urlPreview.valid) {
      setError('Please provide a valid video URL');
      return;
    }

    setLoading(true);
    try {
      await onAdd({
        title: formData.title.trim(),
        url: formData.url.trim(),
        order: parseInt(formData.order),
        duration: parseInt(formData.duration) || 0
      });
      
      setFormData({ title: '', url: '', order: 1, duration: 0 });
      setUrlPreview(null);
      setError('');
      onClose();
    } catch (err) {
      setError(err.message || 'Failed to add video');
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="bg-white dark:bg-gray-800 rounded-xl max-w-md w-full p-6 shadow-xl"
        >
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Add New Video
          </h3>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Title Input */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Video Title *
              </label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="e.g., Introduction to React"
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>

            {/* URL Input */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Video URL *
              </label>
              <div className="relative">
                <LinkIcon className="absolute left-3 top-2.5 w-5 h-5 text-gray-400" />
                <input
                  type="url"
                  value={formData.url}
                  onChange={handleUrlChange}
                  placeholder="https://youtube.com/watch?v=... or direct video URL"
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>
              
              {/* URL Preview */}
              {urlPreview && (
                <div className={`mt-2 p-3 rounded-lg border ${
                  urlPreview.valid 
                    ? 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800' 
                    : 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800'
                }`}>
                  <div className="flex items-start gap-3">
                    {urlPreview.thumbnail && (
                      <img 
                        src={urlPreview.thumbnail} 
                        alt="Video thumbnail" 
                        className="w-16 h-12 object-cover rounded flex-shrink-0"
                        onError={(e) => e.target.style.display = 'none'}
                      />
                    )}
                    <div className="flex-1">
                      <p className={`text-sm font-medium ${
                        urlPreview.valid 
                          ? 'text-green-700 dark:text-green-400' 
                          : 'text-red-700 dark:text-red-400'
                      }`}>
                        {urlPreview.message}
                      </p>
                      {urlPreview.type && (
                        <span className={`inline-block mt-1 px-2 py-0.5 text-xs rounded ${
                          urlPreview.type === 'youtube' ? 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400' :
                          urlPreview.type === 'vimeo' ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400' :
                          urlPreview.type === 'html5' ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400' :
                          'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-400'
                        }`}>
                          {urlPreview.type.toUpperCase()}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              )}
              
              <div className="mt-2 space-y-1">
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  📺 <strong>YouTube:</strong> https://youtube.com/watch?v=VIDEO_ID or just VIDEO_ID
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  📹 <strong>Vimeo:</strong> https://vimeo.com/VIDEO_ID
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  🎥 <strong>Direct:</strong> https://example.com/video.mp4
                </p>
              </div>
            </div>

            {/* Order Input */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Video Order
              </label>
              <input
                type="number"
                min="1"
                value={formData.order}
                onChange={(e) => setFormData({ ...formData, order: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>

            {/* Duration Input */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Duration (minutes)
              </label>
              <input
                type="number"
                min="0"
                value={formData.duration}
                onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                placeholder="0"
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>

            {/* Error Message */}
            {error && (
              <div className="p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg flex items-center gap-2 text-red-700 dark:text-red-400 text-sm">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex gap-3 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className="flex-1 px-4 py-2 bg-primary-600 hover:bg-primary-700 disabled:bg-primary-400 text-white rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Adding...
                  </>
                ) : (
                  <>
                    <Plus className="w-4 h-4" />
                    Add Video
                  </>
                )}
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

const VideoManagement = ({ 
  videos = [], 
  onAddVideo, 
  onDeleteVideo, 
  onUpdateVideo,
  isMentor = false,
  lessonId
}) => {
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [showStats, setShowStats] = useState({});

  const handleAddVideo = async (videoData) => {
    if (onAddVideo) {
      await onAddVideo(videoData);
    }
  };

  const sortedVideos = [...videos].sort((a, b) => (a.order || 0) - (b.order || 0));

  return (
    <div className="space-y-4">
      {/* Header with Add Button */}
      <div className="flex items-center justify-between gap-4">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
          Videos ({videos.length})
        </h3>
        {isMentor && (
          <button
            onClick={() => setModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-medium transition-colors"
          >
            <Plus className="w-4 h-4" />
            Add Video
          </button>
        )}
      </div>

      {/* Videos List */}
      {videos.length === 0 ? (
        <div className="text-center py-8 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
          <p className="text-gray-600 dark:text-gray-400">
            {isMentor ? 'No videos added yet. Click "Add Video" to get started.' : 'No videos available for this lesson.'}
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {sortedVideos.map((video, idx) => (
            <motion.div
              key={video._id || idx}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="p-4 bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 rounded-lg hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  {/* Video Order Badge */}
                  <div className="flex items-center gap-3 mb-2">
                    <span className="inline-flex items-center justify-center w-8 h-8 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-400 rounded-lg font-semibold text-sm">
                      {idx + 1}
                    </span>
                    <h4 className="font-semibold text-gray-900 dark:text-white truncate">
                      {video.title}
                    </h4>
                  </div>

                  {/* Video Details */}
                  <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 flex-wrap ml-11">
                    {video.duration && (
                      <>
                        <span>Duration: {video.duration} min</span>
                        <span>•</span>
                      </>
                    )}
                    <span className="truncate" title={video.url}>
                      {video.url.includes('youtube') && '📺 YouTube'}
                      {video.url.includes('vimeo') && '📹 Vimeo'}
                      {video.url.match(/\.(mp4|webm)$/i) && '🎥 Video File'}
                      {!video.url.includes('youtube') && !video.url.includes('vimeo') && !video.url.match(/\.(mp4|webm)$/i) && `🔗 ${video.url.substring(0, 30)}...`}
                    </span>
                  </div>

                  {/* View Count */}
                  {video.viewCount !== undefined && (
                    <div className="mt-2 flex items-center gap-2 text-xs text-gray-500 dark:text-gray-500">
                      <Eye className="w-3 h-3" />
                      <span>{video.viewCount} views</span>
                    </div>
                  )}
                </div>

                {/* Action Buttons */}
                {isMentor && (
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <button
                      onClick={() => setShowStats({ ...showStats, [video._id || idx]: !showStats[video._id || idx] })}
                      className="p-2 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-lg transition-colors text-gray-600 dark:text-gray-400"
                      title="View statistics"
                    >
                      {showStats[video._id || idx] ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                    <button
                      onClick={() => setEditingId(video._id)}
                      className="p-2 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-lg transition-colors text-gray-600 dark:text-gray-400"
                      title="Edit video"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => onDeleteVideo && onDeleteVideo(video._id || idx)}
                      className="p-2 hover:bg-red-100 dark:hover:bg-red-900/20 rounded-lg transition-colors text-red-600 dark:text-red-400"
                      title="Delete video"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>

              {/* Stats Section */}
              <AnimatePresence>
                {showStats[video._id || idx] && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-3 pt-3 border-t border-gray-300 dark:border-gray-700"
                  >
                    <div className="grid grid-cols-3 gap-2 text-sm">
                      <div className="bg-white dark:bg-gray-800 p-2 rounded">
                        <p className="text-gray-500 dark:text-gray-400 text-xs">Started</p>
                        <p className="font-semibold text-gray-900 dark:text-white">{Math.floor(Math.random() * 100)}</p>
                      </div>
                      <div className="bg-white dark:bg-gray-800 p-2 rounded">
                        <p className="text-gray-500 dark:text-gray-400 text-xs">Completed</p>
                        <p className="font-semibold text-gray-900 dark:text-white">{Math.floor(Math.random() * 50)}</p>
                      </div>
                      <div className="bg-white dark:bg-gray-800 p-2 rounded">
                        <p className="text-gray-500 dark:text-gray-400 text-xs">Avg. Time</p>
                        <p className="font-semibold text-gray-900 dark:text-white">{Math.floor(Math.random() * 20)}m</p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      )}

      {/* Add Video Modal */}
      <AddVideoModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onAdd={handleAddVideo}
        lessonId={lessonId}
      />
    </div>
  );
};

export default VideoManagement;
