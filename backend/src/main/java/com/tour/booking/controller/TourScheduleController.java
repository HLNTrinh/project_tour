package com.tour.booking.controller;

import com.tour.booking.document.TourSchedule;
import com.tour.booking.repository.TourScheduleRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/schedules")
@RequiredArgsConstructor
public class TourScheduleController {

    private final TourScheduleRepository tourScheduleRepository;

    @GetMapping
    public List<TourSchedule> list(@RequestParam(required = false) String tourId) {
        if (tourId != null && !tourId.isBlank()) {
            return tourScheduleRepository.findByTourId(tourId);
        }
        return tourScheduleRepository.findAll();
    }

    @PostMapping
    public TourSchedule create(@RequestBody TourSchedule schedule) {
        if (schedule.getId() == null || schedule.getId().isBlank()) {
            schedule.setId("SCH-" + System.currentTimeMillis());
        }
        return tourScheduleRepository.save(schedule);
    }
}
