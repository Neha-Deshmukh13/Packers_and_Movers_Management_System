package com.packersmovers.backend.service;

import com.packersmovers.backend.entity.Feedback;
import com.packersmovers.backend.repository.FeedbackRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.Random;

@Service
public class FeedbackService {

    private final FeedbackRepository feedbackRepository;

    public FeedbackService(FeedbackRepository feedbackRepository) {
        this.feedbackRepository = feedbackRepository;
    }

    public List<Feedback> getAllFeedback() {
        return feedbackRepository.findAll();
    }

    public List<Feedback> getFeedbackByCustomer(String customerId) {
        return feedbackRepository.findByCustomerId(customerId);
    }

    public Feedback submitFeedback(String customerId, Feedback feedback) {
        if (feedback.getId() == null || feedback.getId().isBlank()) {
            feedback.setId("fb-" + (100 + new Random().nextInt(900)));
        }
        feedback.setCustomerId(customerId);
        if (feedback.getDate() == null) {
            feedback.setDate(LocalDate.now().toString());
        }
        return feedbackRepository.save(feedback);
    }
}
