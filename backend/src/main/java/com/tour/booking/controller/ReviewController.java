package com.tour.booking.controller;

import com.tour.booking.document.Review;
import com.tour.booking.repository.ReviewRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.NoSuchElementException;

@RestController
@RequestMapping("/api/reviews")
@RequiredArgsConstructor
public class ReviewController {

    private final ReviewRepository reviewRepository;

    @GetMapping
    public List<Review> list(@RequestParam(required = false) String tourId) {
        if (tourId != null && !tourId.isBlank()) {
            return reviewRepository.findByTourId(tourId);
        }
        return reviewRepository.findAll();
    }

    @PostMapping
    public Review create(@RequestBody Review review) {
        if (review.getId() == null || review.getId().isBlank()) {
            review.setId("R-" + System.currentTimeMillis());
        }
        if (review.getDate() == null || review.getDate().isBlank()) {
            review.setDate(LocalDate.now().format(DateTimeFormatter.ofPattern("dd/MM/yyyy")));
        }
        review.setVisible(true);
        return reviewRepository.save(review);
    }

    @PatchMapping("/{id}/visibility")
    public Review toggleVisibility(@PathVariable String id) {
        Review r = reviewRepository.findById(id)
                .orElseThrow(() -> new NoSuchElementException("Không tìm thấy đánh giá " + id));
        r.setVisible(!r.isVisible());
        return reviewRepository.save(r);
    }
}
