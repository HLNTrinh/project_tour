package com.tour.booking.controller;

import com.tour.booking.document.User;
import com.tour.booking.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.NoSuchElementException;

@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
public class UserController {

    private final UserRepository userRepository;

    @GetMapping
    public List<User> list() {
        return userRepository.findAll();
    }

    @GetMapping("/{id}")
    public User getOne(@PathVariable String id) {
        return userRepository.findById(id)
                .orElseThrow(() -> new NoSuchElementException("Không tìm thấy người dùng " + id));
    }

    @SuppressWarnings("unchecked")
    @PutMapping("/{id}")
    public User update(@PathVariable String id, @RequestBody Map<String, Object> body) {
        User u = userRepository.findById(id)
                .orElseThrow(() -> new NoSuchElementException("Không tìm thấy người dùng " + id));

        if (body.containsKey("name")) u.setName(String.valueOf(body.get("name")));
        if (body.containsKey("phone")) u.setPhone(String.valueOf(body.get("phone")));
        if (body.containsKey("birthday")) u.setBirthday(String.valueOf(body.get("birthday")));
        if (body.containsKey("address")) u.setAddress(String.valueOf(body.get("address")));
        if (body.containsKey("favorites") && body.get("favorites") instanceof List<?> favs) {
            u.setFavorites(favs.stream().map(String::valueOf).toList());
        }
        return userRepository.save(u);
    }

    @PatchMapping("/{id}/status")
    public User toggleStatus(@PathVariable String id) {
        User u = userRepository.findById(id)
                .orElseThrow(() -> new NoSuchElementException("Không tìm thấy người dùng " + id));
        u.setStatus("Hoạt động".equals(u.getStatus()) ? "Đã khóa" : "Hoạt động");
        return userRepository.save(u);
    }
}
