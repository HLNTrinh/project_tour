package com.tour.booking.controller;

import com.tour.booking.document.Tour;
import com.tour.booking.repository.TourRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.NoSuchElementException;

@RestController
@RequestMapping("/api/tours")
@RequiredArgsConstructor
public class TourController {

    private final TourRepository tourRepository;

    @GetMapping
    public List<Tour> list(
            @RequestParam(required = false) String q,
            @RequestParam(required = false) String dest,
            @RequestParam(required = false) String category,
            @RequestParam(required = false) Boolean featured
    ) {
        return tourRepository.findAll().stream()
                .filter(t -> featured == null || t.isFeatured() == featured)
                .filter(t -> dest == null || dest.isBlank() || (t.getDestKey() + " " + t.getLocation()).toLowerCase().contains(dest.toLowerCase()))
                .filter(t -> category == null || category.isBlank() || category.equalsIgnoreCase(t.getCategory()))
                .filter(t -> q == null || q.isBlank() || (t.getTitle() + " " + t.getLocation() + " " + t.getId()).toLowerCase().contains(q.toLowerCase()))
                .toList();
    }

    @GetMapping("/{id}")
    public Tour getOne(@PathVariable String id) {
        return tourRepository.findById(id)
                .orElseThrow(() -> new NoSuchElementException("Không tìm thấy tour " + id));
    }

    @PostMapping
    public Tour create(@RequestBody Tour tour) {
        if (tour.getId() == null || tour.getId().isBlank()) {
            tour.setId("VT-" + System.currentTimeMillis());
        }
        return tourRepository.save(tour);
    }

    @PutMapping("/{id}")
    public Tour update(@PathVariable String id, @RequestBody Tour tour) {
        tour.setId(id);
        return tourRepository.save(tour);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable String id) {
        tourRepository.deleteById(id);
    }
}
