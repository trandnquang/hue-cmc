package vn.edu.hue.heritage.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

@Entity
@Table(name = "costume_items")
@Getter
@Setter
public class CostumeItem extends BaseEntity {

    @Column(unique = true, nullable = false)
    private String barcode;

    @Column(nullable = false)
    private String size;

    @Column(nullable = false)
    private String color;

    @Column(name = "condition_status", nullable = false)
    private String conditionStatus; // NEW, GOOD, FAIR, POOR, DAMAGED

    @Column(name = "status", nullable = false)
    private String status = "AVAILABLE"; // AVAILABLE, RENTED, PENDING_INSPECTION, LAUNDRY, MAINTENANCE, RETIRED

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "model_id", nullable = false)
    private CostumeModel model;
}
