package com.example.Hostel.Repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.Hostel.Modal.Hostel;

public interface HostelRepository extends JpaRepository<Hostel, Long> {

}