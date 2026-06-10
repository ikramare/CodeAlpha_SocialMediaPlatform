package com.codealpha.socialmedia.repositories;

import com.codealpha.socialmedia.entities.Like;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface LikeRepository extends JpaRepository<Like, Long> {
    Optional<Like> findByAuthorIdAndPostId(Long authorId, Long postId);
    long countByPostId(Long postId);
}
