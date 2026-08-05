package com.packersmovers.backend.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "tracking_steps")
public class TrackingStep {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String label;
    private boolean done;
    private String time;

    public TrackingStep() {
    }

    public TrackingStep(String label, boolean done, String time) {
        this.label = label;
        this.done = done;
        this.time = time;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getLabel() {
        return label;
    }

    public void setLabel(String label) {
        this.label = label;
    }

    public boolean isDone() {
        return done;
    }

    public void setDone(boolean done) {
        this.done = done;
    }

    public String getTime() {
        return time;
    }

    public void setTime(String time) {
        this.time = time;
    }
}
