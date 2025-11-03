import React, { memo } from "react";
import ReactMarkdown from "react-markdown";
import "./Message.css";

const Message = memo(({ msg }) => {
  const isUser = msg.sender === "user";
  const isBot = msg.sender === "bot";

  return (
    <div
      className={`message ${msg.sender}`}
      role="article"
      aria-label={`${msg.sender} message`}
    >
      {/* Avatar Section */}
      <div className="message-avatar" aria-hidden="true">
        {isUser ? "👤" : "🤖"}
      </div>

      {/* Message Text Section */}
      <div className="message-content">
        {isBot ? (
          <div className="bot-message">
            <ReactMarkdown
              components={{
                // ✅ Code block styling
                code({ node, inline, className, children, ...props }) {
                  return inline ? (
                    <code className={className} {...props}>
                      {children}
                    </code>
                  ) : (
                    <pre className="markdown-code-block">
                      <code className={className} {...props}>
                        {children}
                      </code>
                    </pre>
                  );
                },

                // ✅ Links open in new tab
                a({ node, children, href, ...props }) {
                  return (
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      {...props}
                    >
                      {children}
                    </a>
                  );
                },

                // ✅ Image handling
                img({ node, src, alt, ...props }) {
                  return (
                    <img
                      src={src}
                      alt={alt || "Image"}
                      loading="lazy"
                      style={{
                        maxWidth: "100%",
                        borderRadius: "8px",
                        marginTop: "8px",
                      }}
                      {...props}
                    />
                  );
                },

                // ✅ Enhanced blockquote
                blockquote({ node, children, ...props }) {
                  return (
                    <blockquote
                      style={{
                        borderLeft: "4px solid #ccc",
                        paddingLeft: "10px",
                        color: "#555",
                        fontStyle: "italic",
                      }}
                      {...props}
                    >
                      {children}
                    </blockquote>
                  );
                },
              }}
            >
              {msg.text}
            </ReactMarkdown>
          </div>
        ) : (
          <p className="user-message-text">{msg.text}</p>
        )}
      </div>

      {/* Optional Timestamp */}
      {msg.timestamp && (
        <div className="message-timestamp">
          {new Date(msg.timestamp).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </div>
      )}
    </div>
  );
});

Message.displayName = "Message";

export default Message;
