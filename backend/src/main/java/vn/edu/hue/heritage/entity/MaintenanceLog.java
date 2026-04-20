package vn.edu.hue.heritage.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "maintenance_logs")
@Getter
@Setter
public class MaintenanceLog extends BaseEntity {

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "item_id", nullable = false)
    private CostumeItem item;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "handled_by_id", nullable = false)
    private User handledBy;

    @Column(name = "reported_date", nullable = false)
    private LocalDateTime reportedDate;

    @Column(nullable = false)
    private BigDecimal cost;

    @Column(nullable = false)
    private String status; // REPAIRING, DONE

    @Column(columnDefinition = "TEXT")
    private String description;
}
