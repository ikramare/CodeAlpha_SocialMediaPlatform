package com.codealpha.socialmedia.services;

import com.codealpha.socialmedia.dto.PostResponse;
import com.codealpha.socialmedia.entities.Post;
import com.codealpha.socialmedia.entities.User;
import com.codealpha.socialmedia.repositories.LikeRepository;
import com.codealpha.socialmedia.repositories.PostRepository;
import com.codealpha.socialmedia.repositories.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class PostService {
    private final PostRepository postRepository;
    private final UserRepository userRepository;
    private final LikeRepository likeRepository;

    public PostResponse createPost(String content) {
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        User author = userRepository.findByUsername(username).orElseThrow();
        
        Post post = Post.builder()
                .content(content)
                .author(author)
                .build();
        
        post = postRepository.save(post);
        return mapToResponse(post, author);
    }

    public List<PostResponse> getAllPosts() {
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        User currentUser = userRepository.findByUsername(username).orElse(null);
        
        return postRepository.findAllByOrderByCreatedAtDesc()
                .stream()
                .map(post -> mapToResponse(post, currentUser))
                .collect(Collectors.toList());
    }

    public List<PostResponse> getMyPosts() {
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        User currentUser = userRepository.findByUsername(username).orElseThrow();
        
        return currentUser.getPosts().stream()
                .sorted((p1, p2) -> p2.getCreatedAt().compareTo(p1.getCreatedAt()))
                .map(post -> mapToResponse(post, currentUser))
                .collect(Collectors.toList());
    }

    private PostResponse mapToResponse(Post post, User currentUser) {
        boolean likedByCurrentUser = false;
        if (currentUser != null) {
            likedByCurrentUser = likeRepository.findByAuthorIdAndPostId(currentUser.getId(), post.getId()).isPresent();
        }
        
        return PostResponse.builder()
                .id(post.getId())
                .content(post.getContent())
                .authorName(post.getAuthor().getUsername())
                .createdAt(post.getCreatedAt())
                .likeCount(likeRepository.countByPostId(post.getId()))
                .likedByCurrentUser(likedByCurrentUser)
                .build();
    }
}
