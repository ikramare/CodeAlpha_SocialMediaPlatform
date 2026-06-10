package com.codealpha.socialmedia.config;

import com.codealpha.socialmedia.entities.Comment;
import com.codealpha.socialmedia.entities.Post;
import com.codealpha.socialmedia.entities.User;
import com.codealpha.socialmedia.repositories.CommentRepository;
import com.codealpha.socialmedia.repositories.PostRepository;
import com.codealpha.socialmedia.repositories.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {

    private final UserRepository userRepository;
    private final PostRepository postRepository;
    private final CommentRepository commentRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        if (userRepository.count() > 0) return;

        // Création des utilisateurs
        User alice = User.builder()
                .username("alice")
                .email("alice@example.com")
                .password(passwordEncoder.encode("password123"))
                .build();

        User bob = User.builder()
                .username("bob")
                .email("bob@example.com")
                .password(passwordEncoder.encode("password123"))
                .build();

        userRepository.saveAll(List.of(alice, bob));

        // Création des posts
        Post post1 = Post.builder()
                .content("Bonjour tout le monde ! C'est ma première publication sur cette nouvelle plateforme. 🚀")
                .author(alice)
                .build();

        Post post2 = Post.builder()
                .content("Quelqu'un a des recommandations pour apprendre React et Spring Boot ?")
                .author(bob)
                .build();

        postRepository.saveAll(List.of(post1, post2));

        // Création des commentaires
        Comment comment1 = Comment.builder()
                .content("Bienvenue Alice !")
                .author(bob)
                .post(post1)
                .build();

        Comment comment2 = Comment.builder()
                .content("Je te conseille la documentation officielle et quelques tutoriels sur YouTube !")
                .author(alice)
                .post(post2)
                .build();

        commentRepository.saveAll(List.of(comment1, comment2));

        System.out.println("✅ Données de démonstration initialisées avec succès !");
    }
}
