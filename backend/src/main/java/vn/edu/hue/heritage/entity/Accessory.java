package vn.edu.hue.heritage.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;

@Entity
@Table(name = "accessories")
@Getter
@Setter
public class Accessory extends BaseEntity {

    @Column(nullable = false)
    private String name;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(name = "base_rental_price", nullable = false)
    private BigDecimal baseRentalPrice;

    @Column(name = "replacement_value", nullable = false)
    private BigDecimal replacementValue;

    @Column(name = "total_qty", nullable = false)
    private Integer totalQty = 0;

    @Column(name = "available_qty", nullable = false)
    private Integer availableQty = 0;
}
