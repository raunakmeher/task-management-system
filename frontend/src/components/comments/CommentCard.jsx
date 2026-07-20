function formatDateTime(value) {
  if (!value) return "";
  return new Date(value).toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

function CommentCard({ comment }) {
  const userName = comment.userName || "Unknown User";
  const avatarLetter = userName.charAt(0).toUpperCase();

  return (
    <article
      className="rounded-xl border p-4 shadow-sm"
      style={{ borderColor: "#BEB5A9", backgroundColor: "#FFFFFF" }}
    >
      <div className="flex items-start gap-3">
        <div
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-semibold"
          style={{ backgroundColor: "#E1D4C2", color: "#291C0E" }}
          aria-hidden="true"
        >
          {avatarLetter}
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold" style={{ color: "#291C0E" }}>
            {userName}
          </p>
          <p className="text-xs" style={{ color: "#6E473B" }}>
            {formatDateTime(comment.createdAt)}
          </p>
          <p className="mt-2 whitespace-pre-wrap break-words text-sm" style={{ color: "#291C0E" }}>
            {comment.comment}
          </p>
        </div>
      </div>
    </article>
  );
}

export default CommentCard;
