import {
  File,
  FileArchive,
  FileSpreadsheet,
  FileText,
  Paperclip,
} from "lucide-react";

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

function getAttachmentUrl(attachmentUrl) {
  if (!attachmentUrl || attachmentUrl.startsWith("http")) {
    return attachmentUrl;
  }

  return `http://localhost:8080${attachmentUrl.startsWith("/") ? "" : "/"}${attachmentUrl}`;
}

function AttachmentIcon({ attachmentType }) {
  if (attachmentType === "application/pdf") {
    return <FileText size={18} />;
  }

  if (
    attachmentType?.includes("word") ||
    attachmentType?.includes("msword") ||
    attachmentType?.includes("officedocument.wordprocessingml")
  ) {
    return <FileText size={18} />;
  }

  if (
    attachmentType?.includes("excel") ||
    attachmentType?.includes("spreadsheet") ||
    attachmentType?.includes("csv")
  ) {
    return <FileSpreadsheet size={18} />;
  }

  if (
    attachmentType?.includes("zip") ||
    attachmentType?.includes("compressed") ||
    attachmentType?.includes("rar")
  ) {
    return <FileArchive size={18} />;
  }

  return <File size={18} />;
}

function CommentCard({ comment }) {
  const userName = comment.userName || "Unknown User";
  const avatarLetter = userName.charAt(0).toUpperCase();
  const attachmentUrl = getAttachmentUrl(comment.attachmentUrl);
  const isImage = comment.attachmentType?.startsWith("image/");
  const opensInNewTab = isImage || comment.attachmentType === "application/pdf";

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
          {comment.attachmentName && attachmentUrl ? (
            <a
              href={attachmentUrl}
              target={opensInNewTab ? "_blank" : undefined}
              rel={opensInNewTab ? "noreferrer" : undefined}
              download={opensInNewTab ? undefined : comment.attachmentName}
              className="mt-3 inline-flex max-w-full items-center gap-2 rounded-lg border px-3 py-2 text-sm transition hover:opacity-80"
              style={{
                borderColor: "#BEB5A9",
                backgroundColor: "#FAF7F2",
                color: "#291C0E",
              }}
              aria-label={`Open attachment ${comment.attachmentName}`}
            >
              {isImage ? (
                <img
                  src={attachmentUrl}
                  alt=""
                  className="h-10 w-10 rounded object-cover"
                />
              ) : (
                <span style={{ color: "#6E473B" }}>
                  <AttachmentIcon attachmentType={comment.attachmentType} />
                </span>
              )}
              <span className="inline-flex min-w-0 items-center gap-1 truncate">
                {!isImage ? <Paperclip size={14} /> : null}
                <span className="truncate">{comment.attachmentName}</span>
              </span>
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}

export default CommentCard;
