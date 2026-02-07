import { useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, Send, CheckCircle, Clock } from 'lucide-react';

const AssignmentSection = ({ assignment, onSubmit, previousSubmission }) => {
  const [answers, setAnswers] = useState(
    previousSubmission?.answers || Array(assignment?.questions?.length || 0).fill('')
  );
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!assignment || !assignment.questions || assignment.questions.length === 0) {
    return null;
  }

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      await onSubmit(answers);
    } finally {
      setIsSubmitting(false);
    }
  };

  const isComplete = previousSubmission && previousSubmission.submittedAt;
  const allAnswered = answers.every(a => a && a.trim().length > 0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="card mt-6"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-accent-100 dark:bg-accent-900/30 rounded-xl">
            <FileText className="w-6 h-6 text-accent-600 dark:text-accent-400" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white">
              {assignment.title || 'Assignment'}
            </h3>
            {assignment.description && (
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                {assignment.description}
              </p>
            )}
          </div>
        </div>
        {isComplete && (
          <div className="badge-success">
            <CheckCircle className="w-4 h-4 mr-1" />
            Submitted
          </div>
        )}
      </div>

      {/* Due Date */}
      {assignment.dueDate && (
        <div className="mb-6 flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
          <Clock className="w-4 h-4" />
          <span>
            Due: {new Date(assignment.dueDate).toLocaleDateString('en-US', {
              month: 'long',
              day: 'numeric',
              year: 'numeric'
            })}
          </span>
        </div>
      )}

      {/* Questions */}
      <div className="space-y-6">
        {assignment.questions.map((question, idx) => (
          <div key={idx} className="space-y-3">
            <label className="block">
              <span className="text-gray-900 dark:text-white font-medium">
                {idx + 1}. {question}
              </span>
              <textarea
                value={answers[idx]}
                onChange={(e) => {
                  const newAnswers = [...answers];
                  newAnswers[idx] = e.target.value;
                  setAnswers(newAnswers);
                }}
                disabled={isComplete}
                rows={4}
                className="input-field mt-2 resize-none disabled:opacity-60 disabled:cursor-not-allowed"
                placeholder="Type your answer here..."
              />
            </label>
          </div>
        ))}
      </div>

      {/* Feedback */}
      {previousSubmission?.feedback && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="mt-6 p-4 bg-primary-50 dark:bg-primary-900/20 rounded-xl border border-primary-200 dark:border-primary-800"
        >
          <p className="text-sm font-medium text-primary-900 dark:text-primary-100 mb-2">
            Mentor Feedback:
          </p>
          <p className="text-gray-700 dark:text-gray-300">
            {previousSubmission.feedback}
          </p>
        </motion.div>
      )}

      {/* Submit Button */}
      {!isComplete && (
        <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleSubmit}
            disabled={!allAnswered || isSubmitting}
            className="btn-accent w-full flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Submitting...
              </>
            ) : (
              <>
                <Send className="w-5 h-5" />
                Submit Assignment
              </>
            )}
          </motion.button>
          {!allAnswered && (
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-2 text-center">
              Please answer all questions to submit
            </p>
          )}
        </div>
      )}
    </motion.div>
  );
};

export default AssignmentSection;
