package com.packersmovers.backend.controller;

import com.packersmovers.backend.entity.Feedback;
import com.packersmovers.backend.service.FeedbackService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/feedback")
public class FeedbackController {

    private final FeedbackService feedbackService;

    public FeedbackController(FeedbackService feedbackService) {
        this.feedbackService = feedbackService;
    }

    @GetMapping
    public ResponseEntity<List<Feedback>> getFeedback(@RequestParam(required = false) String customerId) {
        if (customerId != null && !customerId.isBlank()) {
            return ResponseEntity.ok(feedbackService.getFeedbackByCustomer(customerId));
        }
        return ResponseEntity.ok(feedbackService.getAllFeedback());
    }

    @PostMapping
    public ResponseEntity<Feedback> submitFeedback(
            @RequestParam String customerId,
            @RequestBody Feedback feedback) {
        return ResponseEntity.ok(feedbackService.submitFeedback(customerId, feedback));
    }
}
