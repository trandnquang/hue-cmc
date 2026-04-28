package com.huecmc.security;

import com.huecmc.entity.NhanVien;
import lombok.AllArgsConstructor;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;

import java.util.Collection;
import java.util.Collections;

@AllArgsConstructor
public class CustomUserDetails implements UserDetails {

    private final NhanVien nhanVien;

    @Override
    public Collection<? extends GrantedAuthority> getAuthorities() {
        return Collections.singletonList(new SimpleGrantedAuthority("ROLE_" + nhanVien.getRole().name()));
    }

    @Override
    public String getPassword() {
        return nhanVien.getPasswordHash();
    }

    @Override
    public String getUsername() {
        return nhanVien.getUsername();
    }

    @Override
    public boolean isAccountNonExpired() {
        return true;
    }

    @Override
    public boolean isAccountNonLocked() {
        return nhanVien.getLockUntil() == null || nhanVien.getLockUntil().isBefore(java.time.LocalDateTime.now());
    }

    @Override
    public boolean isCredentialsNonExpired() {
        return true;
    }

    @Override
    public boolean isEnabled() {
        return nhanVien.isActive() && !nhanVien.isDeleted();
    }

    public NhanVien getNhanVien() {
        return nhanVien;
    }
}
