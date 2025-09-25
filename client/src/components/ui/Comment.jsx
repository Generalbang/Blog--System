/* eslint-disable react/prop-types */
import { useState, useEffect } from "react";
import axios from "axios";
import FormInput from "./FormInput";
import Button from "./Button";
import { GlobalState } from "../../context/Context";

function CommentForm({ articleID, onCommentAdded }) {
  const { authToken, authState } = GlobalState();

  const [comment, setComment] = useState({
    content: "",
    article: articleID,
    author: authState.user?._id || "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  // Update author when authState changes
  useEffect(() => {
    if (authState.user?._id) {
      setComment((prev) => ({
        ...prev,
        author: authState.user._id,
      }));
    }
  }, [authState.user]);

  const inputChange = (e) => {
    const { name, value } = e.target;
    setComment({
      ...comment,
      [name]: value,
    });
    if (error) setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Check if user is authenticated
    if (!authState.isAuthenticated || !authState.user?._id) {
      setError("Please log in to post a comment");
      return;
    }

    if (!comment.content.trim()) {
      setError("Please enter a comment");
      return;
    }

    setIsSubmitting(true);
    try {
      const commentData = {
        content: comment.content.trim(),
        article: articleID,
        author: authState.user._id,
      };

      console.log("Posting comment:", commentData);

      const response = await axios.post(
        "http://127.0.0.1:8000/api/v1/comment/",
        commentData,
        {
          headers: { auth_token: authToken },
        }
      );

      console.log("Comment posted successfully:", response.data);

      // Reset form
      setComment({
        content: "",
        article: articleID,
        author: authState.user._id,
      });

      // Clear any errors
      setError("");

      // Notify parent component
      if (onCommentAdded) {
        onCommentAdded(response.data.data.doc);
      }
    } catch (error) {
      console.error("Error posting comment:", error);
      if (error.response?.status === 401) {
        setError("Please log in to post a comment");
      } else {
        setError("Failed to post comment. Please try again.");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className='glass rounded-2xl p-6 animate-fade-in-up'>
      <div className='flex items-center gap-3 mb-6'>
        <div className='w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center'>
          <svg
            className='w-5 h-5 text-white'
            fill='none'
            stroke='currentColor'
            viewBox='0 0 24 24'
          >
            <path
              strokeLinecap='round'
              strokeLinejoin='round'
              strokeWidth={2}
              d='M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z'
            />
          </svg>
        </div>
        <div>
          <h3 className='font-semibold text-gray-800 dark:text-white'>
            Share Your Thoughts
          </h3>
          <p className='text-sm text-gray-600 dark:text-gray-400'>
            Join the conversation
          </p>
        </div>
      </div>

      {error && (
        <div className='mb-4 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl'>
          <p className='text-red-700 dark:text-red-300 text-sm'>{error}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className='space-y-4'>
        <FormInput
          label=''
          name='content'
          type='textarea'
          value={comment.content}
          onChange={inputChange}
          placeholder='What are your thoughts on this article?'
          required
        />

        <div className='flex justify-end'>
          <Button
            name={isSubmitting ? "Posting..." : "Post Comment"}
            variant='primary'
            size='md'
            handleSubmit={handleSubmit}
            disabled={isSubmitting}
            className='min-w-[140px]'
          />
        </div>
      </form>
    </div>
  );
}

function CommentDisplay({ comment }) {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className='glass rounded-2xl p-6 animate-fade-in-up hover:shadow-lg transition-all duration-300'>
      <div className='flex items-start gap-4'>
        {/* Avatar */}
        <div className='flex-shrink-0'>
          <div className='w-12 h-12 bg-gradient-to-br from-green-400 to-blue-500 rounded-full flex items-center justify-center'>
            <svg
              className='w-6 h-6 text-white'
              fill='none'
              stroke='currentColor'
              viewBox='0 0 24 24'
            >
              <path
                strokeLinecap='round'
                strokeLinejoin='round'
                strokeWidth={2}
                d='M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z'
              />
            </svg>
          </div>
        </div>

        {/* Comment Content */}
        <div className='flex-1 min-w-0'>
          <div className='flex items-center justify-between mb-2'>
            <div>
              <h4 className='font-semibold text-gray-800 dark:text-white'>
                {comment?.author?.name || "Anonymous"}
              </h4>
              <p className='text-sm text-gray-500 dark:text-gray-400'>
                {formatDate(comment?.createdAt || comment?.timestamp)}
              </p>
            </div>

            {/* Like Button */}
            <button className='flex items-center gap-1 px-3 py-1 bg-gray-100 dark:bg-gray-800 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors duration-200'>
              <svg
                className='w-4 h-4 text-gray-600 dark:text-gray-400'
                fill='none'
                stroke='currentColor'
                viewBox='0 0 24 24'
              >
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  strokeWidth={2}
                  d='M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z'
                />
              </svg>
              <span className='text-sm text-gray-600 dark:text-gray-400'>
                {comment?.likes || 0}
              </span>
            </button>
          </div>

          {/* Comment Text */}
          <div className='prose prose-sm max-w-none'>
            <p className='text-gray-700 dark:text-gray-300 leading-relaxed'>
              {comment?.content}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export { CommentForm, CommentDisplay };

export default Comment;
