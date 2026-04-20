package vn.edu.hue.heritage.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;

@Entity
@Table(name = "costume_models")
@Getter
@Setter
public class CostumeModel extends BaseEntity {

    @Column(nullable = false)
    private String name;

    @Column(nullable = false)
    private String category; // Áo Tấc, Nhật Bình, etc.

    @Column(name = "base_deposit_amount", nullable = false)
    private BigDecimal baseDepositAmount;

    @Column(name = "base_rental_price", nullable = false)
    private BigDecimal baseRentalPrice;

    @Column(name = "replacement_value", nullable = false)
    private BigDecimal replacementValue;

    @Column(columnDefinition = "TEXT")
    private String description;
}
