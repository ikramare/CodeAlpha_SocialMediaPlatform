package com.codealpha.socialmedia.services;

import com.codealpha.socialmedia.entities.Like;
import com.codealpha.socialmedia.entities.Post;
import com.codealpha.socialmedia.entities.User;
import com.codealpha.socialmedia.repositories.LikeRepository;
import com.codealpha.socialmedia.repositories.PostRepository;
import com.codealpha.socialmedia.repositories.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class LikeService {
    private final LikeRepository likeRepository;
    private final PostRepository postRepository;
    private final UserRepository userRepository;

    public void toggleLike(Long postId) {
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        User author = userRepository.findByUsername(username).orElseThrow();
        Post post = postRepository.findById(postId).orElseThrow();

        likeRepository.findByAuthorIdAndPostId(author.getId(), post.getId())
                .ifPresentOrElse(
                        likeRepository::delete,
                        () -> likeRepository.save(Like.builder().author(author).post(post).build())
                );
    }
}
