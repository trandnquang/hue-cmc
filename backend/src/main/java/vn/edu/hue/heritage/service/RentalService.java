package vn.edu.hue.heritage.service;

import org.springframework.stereotype.Service;
import vn.edu.hue.heritage.entity.RentalContract;

import java.math.BigDecimal;
import java.time.Duration;

@Service
public class RentalService {

    public BigDecimal calculateRefund(RentalContract contract) {
        if (contract.getActualReturnTime() == null || contract.getExpectedReturnDate() == null) {
            return contract.getDepositAmount();
        }

        BigDecimal penalty = BigDecimal.ZERO;

        if (contract.getActualReturnTime().isAfter(contract.getExpectedReturnDate())) {
            long daysLate = Duration.between(contract.getExpectedReturnDate(), contract.getActualReturnTime()).toDays();
            if (daysLate == 0) {
                daysLate = 1;
            }
            
            BigDecimal penaltyRate;
            if (daysLate == 1) {
                penaltyRate = new BigDecimal("0.10");
            } else if (daysLate == 2) {
                penaltyRate = new BigDecimal("0.25");
            } else {
                penaltyRate = new BigDecimal("0.50");
            }
            
            penalty = contract.getTotalRentalFee().multiply(penaltyRate);
        }

        return contract.getDepositAmount().subtract(penalty);
    }
}
