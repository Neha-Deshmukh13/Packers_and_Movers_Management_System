package com.packersmovers.backend.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "disputes")
public class Dispute {

    @Id
    private String id; // e.g., "DSP-501"

    private String bookingId;
    private String customerId;
    private String providerId;
    private String subject;

    @Column(length = 1000)
    private String description;

    private String status; // "Open", "Under Review", "Resolved"
    private String date;

    public Dispute() {
    }

    public Dispute(String id, String bookingId, String customerId, String providerId, String subject, String description, String status, String date) {
        this.id = id;
        this.bookingId = bookingId;
        this.customerId = customerId;
        this.providerId = providerId;
        this.subject = subject;
        this.description = description;
        this.status = status;
        this.date = date;
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getBookingId() {
        return bookingId;
    }

    public void setBookingId(String bookingId) {
        this.bookingId = bookingId;
    }

    public String getCustomerId() {
        return customerId;
    }

    public void setCustomerId(String customerId) {
        this.customerId = customerId;
    }

    public String getProviderId() {
        return providerId;
    }

    public void setProviderId(String providerId) {
        this.providerId = providerId;
    }

    public String getSubject() {
        return subject;
    }

    public void setSubject(String subject) {
        this.subject = subject;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public String getDate() {
        return date;
    }

    public void setDate(String date) {
        this.date = date;
    }
}
