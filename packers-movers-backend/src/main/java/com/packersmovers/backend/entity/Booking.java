package com.packersmovers.backend.entity;

import jakarta.persistence.*;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "bookings")
public class Booking {

    @Id
    private String id; // e.g., "BK-10245"

    private String customerId;
    private String providerId;
    private String serviceId;
    private String fromAddress;
    private String toAddress;
    private String date;
    private Double amount;
    private String status; // "Pending", "Confirmed", "Completed", "Cancelled"
    private String paymentStatus; // "Pending", "Paid"
    private String paymentMethod;
    private String shipmentStatus; // "Not Started", "Packed", "In Transit", "Delivered"
    private String cancelReason;

    @OneToMany(cascade = CascadeType.ALL, fetch = FetchType.EAGER, orphanRemoval = true)
    @JoinColumn(name = "booking_id")
    private List<TrackingStep> trackingSteps = new ArrayList<>();

    public Booking() {
    }

    public Booking(String id, String customerId, String providerId, String serviceId, String fromAddress, String toAddress, String date, Double amount, String status, String paymentStatus, String shipmentStatus) {
        this.id = id;
        this.customerId = customerId;
        this.providerId = providerId;
        this.serviceId = serviceId;
        this.fromAddress = fromAddress;
        this.toAddress = toAddress;
        this.date = date;
        this.amount = amount;
        this.status = status;
        this.paymentStatus = paymentStatus;
        this.shipmentStatus = shipmentStatus;
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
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

    public String getServiceId() {
        return serviceId;
    }

    public void setServiceId(String serviceId) {
        this.serviceId = serviceId;
    }

    public String getFromAddress() {
        return fromAddress;
    }

    public void setFromAddress(String fromAddress) {
        this.fromAddress = fromAddress;
    }

    public String getToAddress() {
        return toAddress;
    }

    public void setToAddress(String toAddress) {
        this.toAddress = toAddress;
    }

    public String getDate() {
        return date;
    }

    public void setDate(String date) {
        this.date = date;
    }

    public Double getAmount() {
        return amount;
    }

    public void setAmount(Double amount) {
        this.amount = amount;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public String getPaymentStatus() {
        return paymentStatus;
    }

    public void setPaymentStatus(String paymentStatus) {
        this.paymentStatus = paymentStatus;
    }

    public String getPaymentMethod() {
        return paymentMethod;
    }

    public void setPaymentMethod(String paymentMethod) {
        this.paymentMethod = paymentMethod;
    }

    public String getShipmentStatus() {
        return shipmentStatus;
    }

    public void setShipmentStatus(String shipmentStatus) {
        this.shipmentStatus = shipmentStatus;
    }

    public String getCancelReason() {
        return cancelReason;
    }

    public void setCancelReason(String cancelReason) {
        this.cancelReason = cancelReason;
    }

    public List<TrackingStep> getTrackingSteps() {
        return trackingSteps;
    }

    public void setTrackingSteps(List<TrackingStep> trackingSteps) {
        this.trackingSteps = trackingSteps;
    }
}
