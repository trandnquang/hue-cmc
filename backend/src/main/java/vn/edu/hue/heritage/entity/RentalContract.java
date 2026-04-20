package vn.edu.hue.heritage.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "rental_contracts")
@Getter
@Setter
public class RentalContract extends BaseEntity {

    @Column(name = "contract_code", unique = true, nullable = false)
    private String contractCode;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "customer_id", nullable = false)
    private Customer customer;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "created_by_id", nullable = false)
    private User createdBy;

    @Column(name = "expected_return_date", nullable = false)
    private LocalDateTime expectedReturnDate;

    @Column(name = "actual_return_time")
    private LocalDateTime actualReturnTime;

    @Column(name = "deposit_amount", nullable = false)
    private BigDecimal depositAmount;

    @Column(name = "total_rental_fee", nullable = false)
    private BigDecimal totalRentalFee;

    @Column(nullable = false)
    private String status; // PENDING, ACTIVE, COMPLETED, OVERDUE

    @OneToMany(mappedBy = "contract", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<ContractDetail> details = new ArrayList<>();
}
