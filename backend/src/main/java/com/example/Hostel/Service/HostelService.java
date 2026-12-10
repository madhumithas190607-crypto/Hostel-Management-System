package com.example.Hostel.Service;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

import com.example.Hostel.Modal.Hostel;
import com.example.Hostel.Repository.HostelRepository;

@Service
public class HostelService {

    private final HostelRepository hostelRepo;

    public HostelService(HostelRepository hostelRepo) {
        this.hostelRepo = hostelRepo;
    }

    public List<Hostel> getAllHostels() {
        return hostelRepo.findAll();
    }

    public Optional<Hostel> getHostelById(Long id) {
        return hostelRepo.findById(id);
    }

    public Hostel addHostel(Hostel hostel) {
        return hostelRepo.save(hostel);
    }

    public Optional<Hostel> updateHostel(Long id, Hostel newData) {
        return hostelRepo.findById(id).map(existing -> {
            existing.setRoomNo(newData.getRoomNo());
            existing.setBlock(newData.getBlock());
            existing.setCapacity(newData.getCapacity());
            existing.setRoomType(newData.getRoomType());

            return hostelRepo.save(existing);
        });
    }

    public boolean deleteHostel(Long id) {
        if (!hostelRepo.existsById(id)) {
            return false;
        }

        hostelRepo.deleteById(id);
        return true;
    }
}