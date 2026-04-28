package com.huecmc.service;

import com.huecmc.dto.auth.AuthResponse;
import com.huecmc.dto.auth.LoginRequest;
import com.huecmc.entity.NhanVien;
import com.huecmc.repository.NhanVienRepository;
import com.huecmc.security.CustomUserDetails;
import com.huecmc.security.JwtUtils;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor
public class AuthService {

    private static final int MAX_FAILED_ATTEMPTS = 5;
    private static final int LOCK_DURATION_MINUTES = 15;

    private final AuthenticationManager authenticationManager;
    private final JwtUtils jwtUtils;
    private final NhanVienRepository nhanVienRepository;

    public AuthResponse authenticate(LoginRequest loginRequest) {
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        loginRequest.getUsername(),
                        loginRequest.getPassword()
                )
        );

        SecurityContextHolder.getContext().setAuthentication(authentication);
        CustomUserDetails userDetails = (CustomUserDetails) authentication.getPrincipal();
        NhanVien nhanVien = userDetails.getNhanVien();

        // Reset failed login attempts on success
        resetFailedAttempts(nhanVien);

        String jwt = jwtUtils.generateToken(userDetails);

        return AuthResponse.builder()
                .token(jwt)
                .username(nhanVien.getUsername())
                .fullName(nhanVien.getHoTen())
                .role(nhanVien.getRole())
                .build();
    }

    private void resetFailedAttempts(NhanVien nhanVien) {
        if (nhanVien.getFailedAttempts() > 0) {
            nhanVien.setFailedAttempts(0);
            nhanVien.setLockUntil(null);
            nhanVienRepository.save(nhanVien);
        }
    }

    public void handleFailedLogin(String username) {
        nhanVienRepository.findByUsername(username).ifPresent(nhanVien -> {
            int attempts = nhanVien.getFailedAttempts() + 1;
            nhanVien.setFailedAttempts(attempts);
            
            if (attempts >= MAX_FAILED_ATTEMPTS) {
                nhanVien.setLockUntil(LocalDateTime.now().plusMinutes(LOCK_DURATION_MINUTES));
            }
            nhanVienRepository.save(nhanVien);
        });
    }
}
