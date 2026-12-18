package com.tour.booking.controller;

import com.tour.booking.document.Destination;
import com.tour.booking.repository.DestinationRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/destinations")
@RequiredArgsConstructor
public class DestinationController {

    private final DestinationRepository destinationRepository;

    @GetMapping
    public List<Destination> list(@RequestParam(required = false) String region) {
        if (region != null && !region.isBlank() && !"Tất cả".equals(region)) {
            return destinationRepository.findByRegion(region);
        }
        return destinationRepository.findAll();
    }

    @PostMapping
    public Destination create(@RequestBody Destination dest) {
        if (dest.getId() == null || dest.getId().isBlank()) {
            dest.setId("dest-" + System.currentTimeMillis());
        }
        return destinationRepository.save(dest);
    }

    @PutMapping("/{id}")
    public Destination update(@PathVariable String id, @RequestBody Destination dest) {
        dest.setId(id);
        return destinationRepository.save(dest);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable String id) {
        destinationRepository.deleteById(id);
    }
}
