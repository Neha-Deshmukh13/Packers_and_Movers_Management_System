package com.packersmovers.backend.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "services")
public class MovingService {

    @Id
    private String id; // e.g., "svc-1"

    private String providerId;
    private String categoryId;
    private String name;
    
    @Column(length = 1000)
    private String description;

    private Double price;
    private Double rating;
    private Integer reviews;
    private String duration;

    public MovingService() {
    }

    public MovingService(String id, String providerId, String categoryId, String name, String description, Double price, Double rating, Integer reviews, String duration) {
        this.id = id;
        this.providerId = providerId;
        this.categoryId = categoryId;
        this.name = name;
        this.description = description;
        this.price = price;
        this.rating = rating;
        this.reviews = reviews;
        this.duration = duration;
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getProviderId() {
        return providerId;
    }

    public void setProviderId(String providerId) {
        this.providerId = providerId;
    }

    public String getCategoryId() {
        return categoryId;
    }

    public void setCategoryId(String categoryId) {
        this.categoryId = categoryId;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public Double getPrice() {
        return price;
    }

    public void setPrice(Double price) {
        this.price = price;
    }

    public Double getRating() {
        return rating;
    }

    public void setRating(Double rating) {
        this.rating = rating;
    }

    public Integer getReviews() {
        return reviews;
    }

    public void setReviews(Integer reviews) {
        this.reviews = reviews;
    }

    public String getDuration() {
        return duration;
    }

    public void setDuration(String duration) {
        this.duration = duration;
    }
}
