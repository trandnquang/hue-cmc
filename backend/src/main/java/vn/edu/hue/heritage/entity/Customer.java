package vn.edu.hue.heritage.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.Setter;

@Entity
@Table(name = "customers")
@Getter
@Setter
public class Customer extends BaseEntity {

    @Column(name = "full_name", nullable = false)
    private String fullName;

    @Column(unique = true, nullable = false)
    private String phone;

    @Column(name = "vneid_number", unique = true, length = 20)
    private String vneidNumber; // Scanned from VNeID QR/Chip

    @Column(columnDefinition = "TEXT")
    private String address;
}
