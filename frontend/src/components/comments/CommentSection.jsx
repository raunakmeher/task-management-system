import { Paperclip, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { addComment, getCommentsByTaskId } from "../../services/commentService";
import CommentCard from "./CommentCard";

const MAX_COMMENT_LENGTH = 500;

function CommentSkeleton() {
  return (
    <div
      className="rounded-xl border p-4 shadow-sm"
      style={{ borderColor: "#BEB5A9", backgroundColor: "#FFFFFF" }}
    >
      <div className="flex animate-pulse items-start gap-3">
        <div className="h-8 w-8 rounded-full" style={{ backgroundColor: "#E1D4C2" }} />
        <div className="flex-1 space-y-2">
          <div className="h-3 w-32 rounded" style={{ backgroundColor: "#E1D4C2" }} />
          <div className="h-3 w-40 rounded" style={{ backgroundColor: "#E1D4C2" }} />
          <div className="h-3 w-full rounded" style={{ backgroundColor: "#E1D4C2" }} />
          <div className="h-3 w-3/4 rounded" style={{ backgroundColor: "#E1D4C2" }} />
        </div>
      </div>
    </div>
  );
}

function CommentSection({ taskId }) {
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [newComment, setNewComment] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const newestCommentRef = useRef(null);
  const fileInputRef = useRef(null);

  const trimmedComment = newComment.trim();
  const remainingChars = MAX_COMMENT_LENGTH - newComment.length;

  const sortedComments = useMemo(
    () =>
      [...comments].sort(
        (a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(),
      ),
    [comments],
  );

  const fetchComments = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await getCommentsByTaskId(taskId);
      setComments(response || []);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load comments.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!taskId) return;
    fetchComments();
  }, [taskId]);

  useEffect(() => {
    if (newestCommentRef.current) {
      newestCommentRef.current.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }, [sortedComments.length]);

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!trimmedComment) {
      setSubmitError("Comment cannot be empty.");
      return;
    }

    if (trimmedComment.length > MAX_COMMENT_LENGTH) {
      setSubmitError("Comment cannot exceed 500 characters.");
      return;
    }

    setSubmitting(true);
    setSubmitError("");
    try {
      await addComment({ taskId, comment: trimmedComment, file: selectedFile });
      setNewComment("");
      setSelectedFile(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
      await fetchComments();
    } catch (err) {
      setSubmitError(err.response?.data?.message || "Unable to add comment.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      className="mt-4 rounded-xl border p-4 shadow-sm"
      style={{ borderColor: "#BEB5A9", backgroundColor: "#FFFFFF" }}
    >
      <h3 className="text-sm font-semibold" style={{ color: "#291C0E" }}>
        Comments
      </h3>

      <div className="mt-4 max-h-72 space-y-3 overflow-y-auto pr-1">
        {loading ? (
          <>
            <CommentSkeleton />
            <CommentSkeleton />
            <CommentSkeleton />
          </>
        ) : error ? (
          <p className="text-sm" style={{ color: "#6E473B" }}>
            Unable to load comments.
          </p>
        ) : sortedComments.length === 0 ? (
          <p className="whitespace-pre-line text-sm" style={{ color: "#6E473B" }}>
            {"No comments yet.\nBe the first person to comment."}
          </p>
        ) : (
          sortedComments.map((comment, index) => (
            <div key={comment.id} ref={index === sortedComments.length - 1 ? newestCommentRef : null}>
              <CommentCard comment={comment} />
            </div>
          ))
        )}
      </div>

      <form onSubmit={handleSubmit} className="mt-4 border-t pt-4" style={{ borderColor: "#BEB5A9" }}>
        <label htmlFor={`comment-input-${taskId}`} className="sr-only">
          Write a comment
        </label>
        <textarea
          id={`comment-input-${taskId}`}
          className="tf-input min-h-24 resize-y"
          placeholder="Write a comment..."
          value={newComment}
          onChange={(event) => {
            if (event.target.value.length <= MAX_COMMENT_LENGTH) {
              setNewComment(event.target.value);
              if (submitError) {
                setSubmitError("");
              }
            }
          }}
          maxLength={MAX_COMMENT_LENGTH}
        />

        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2">
            <input
              ref={fileInputRef}
              id={`comment-file-${taskId}`}
              type="file"
              className="sr-only"
              onChange={(event) => {
                setSelectedFile(event.target.files?.[0] || null);
                setSubmitError("");
              }}
            />
            <label
              htmlFor={`comment-file-${taskId}`}
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-xs font-medium transition hover:opacity-80"
              style={{
                borderColor: "#BEB5A9",
                backgroundColor: "#FAF7F2",
                color: "#291C0E",
              }}
            >
              <Paperclip size={15} />
              Attach file
            </label>
            {selectedFile ? (
              <div
                className="inline-flex min-w-0 items-center gap-2 rounded-lg border px-2 py-1.5 text-xs"
                style={{ borderColor: "#BEB5A9", color: "#6E473B" }}
              >
                <span className="max-w-40 truncate">{selectedFile.name}</span>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedFile(null);
                    if (fileInputRef.current) {
                      fileInputRef.current.value = "";
                    }
                  }}
                  className="rounded p-0.5"
                  style={{ color: "#6E473B" }}
                  aria-label="Remove selected attachment"
                >
                  <X size={13} />
                </button>
              </div>
            ) : null}
          </div>
          <p className="text-xs" style={{ color: remainingChars < 50 ? "#6E473B" : "#A78D78" }}>
            {remainingChars} characters remaining
          </p>
        </div>

        <div className="mt-3 flex justify-end">
          <button type="submit" className="tf-btn-primary" disabled={!trimmedComment || submitting}>
            {submitting ? "Adding..." : "Add Comment"}
          </button>
        </div>

        {submitError ? (
          <p className="mt-2 text-xs" style={{ color: "#6E473B" }}>
            {submitError}
          </p>
        ) : null}
      </form>
    </section>
  );
}

export default CommentSection;
