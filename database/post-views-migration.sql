-- Durable unique view counts for IKS posts (photos, videos, notices and PDFs).
-- Safe to run repeatedly.
CREATE TABLE IF NOT EXISTS post_views (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    post_id BIGINT UNSIGNED NOT NULL,
    viewer_key_hash CHAR(64) NOT NULL,
    user_id BIGINT UNSIGNED NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    UNIQUE KEY uq_post_viewer (post_id, viewer_key_hash),
    INDEX idx_post_views_post (post_id),
    CONSTRAINT fk_post_views_post FOREIGN KEY (post_id)
        REFERENCES posts(id) ON DELETE CASCADE,
    CONSTRAINT fk_post_views_user FOREIGN KEY (user_id)
        REFERENCES users(id) ON DELETE SET NULL
);
