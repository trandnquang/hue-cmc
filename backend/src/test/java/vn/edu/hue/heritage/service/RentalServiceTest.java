package vn.edu.hue.heritage.service;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.junit.jupiter.MockitoExtension;
import vn.edu.hue.heritage.entity.RentalContract;

import java.math.BigDecimal;
import java.time.LocalDateTime;

import static org.junit.jupiter.api.Assertions.assertEquals;

@ExtendWith(MockitoExtension.class)
public class RentalServiceTest {

    @InjectMocks
    private RentalService rentalService;

    @Test
    void testCalculateRefund_Overdue1Day() {
        RentalContract contract = new RentalContract();
        contract.setExpectedReturnDate(LocalDateTime.now().minusDays(1));
        contract.setActualReturnTime(LocalDateTime.now());
        contract.setDepositAmount(BigDecimal.valueOf(1000000));
        contract.setTotalRentalFee(BigDecimal.valueOf(500000));
        
        BigDecimal refund = rentalService.calculateRefund(contract);
        
        // Late by 1 day -> 10% penalty of 500k = 50k
        // Refund = 1000k - 50k = 950k
        assertEquals(0, BigDecimal.valueOf(950000).compareTo(refund));
    }

    @Test
    void testCalculateRefund_Overdue2Days() {
        RentalContract contract = new RentalContract();
        contract.setExpectedReturnDate(LocalDateTime.now().minusDays(2));
        contract.setActualReturnTime(LocalDateTime.now());
        contract.setDepositAmount(BigDecimal.valueOf(1000000));
        contract.setTotalRentalFee(BigDecimal.valueOf(500000));
        
        BigDecimal refund = rentalService.calculateRefund(contract);
        
        // Late by 2 days -> 25% penalty of 500k = 125k
        // Refund = 1000k - 125k = 875k
        assertEquals(0, BigDecimal.valueOf(875000).compareTo(refund));
    }

    @Test
    void testCalculateRefund_Overdue3Days() {
        RentalContract contract = new RentalContract();
        contract.setExpectedReturnDate(LocalDateTime.now().minusDays(3));
        contract.setActualReturnTime(LocalDateTime.now());
        contract.setDepositAmount(BigDecimal.valueOf(1000000));
        contract.setTotalRentalFee(BigDecimal.valueOf(500000));
        
        BigDecimal refund = rentalService.calculateRefund(contract);
        
        // Late by 3 days -> 50% penalty of 500k = 250k
        // Refund = 1000k - 250k = 750k
        assertEquals(0, BigDecimal.valueOf(750000).compareTo(refund));
    }
}
