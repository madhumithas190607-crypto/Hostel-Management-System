package com.example.Hostel.Controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.Hostel.Modal.Hostel;
import com.example.Hostel.Service.HostelService;

@CrossOrigin(origins = "http://localhost:5174")
@RestController
@RequestMapping("/api")
public class HostelController {

    private final HostelService hostelservice;

    public HostelController(HostelService hostelservice) {
        this.hostelservice = hostelservice;
    }

    @GetMapping("/hostels")
    public ResponseEntity<List<Hostel>> getAllHostels() {
        return ResponseEntity.ok(hostelservice.getAllHostels());
    }

    @GetMapping("/hostels/{id}")
    public ResponseEntity<Hostel> getHostelById(@PathVariable Long id) {
        return hostelservice.getHostelById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/health")
public ResponseEntity<String> healthCheck() {
    return ResponseEntity.ok("Hostel Backend is running!");
      }

    @PostMapping("/hostels")
    public ResponseEntity<Hostel> addHostel(@RequestBody Hostel hostel) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(hostelservice.addHostel(hostel));
    }

    @PutMapping("/hostels/{id}")
    public ResponseEntity<Hostel> updateHostel(
            @PathVariable Long id, @RequestBody Hostel hostel) {
        return hostelservice.updateHostel(id, hostel)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/hostels/{id}")
    public ResponseEntity<String> deleteHostel(@PathVariable Long id) {
        if (hostelservice.deleteHostel(id)) {
            return ResponseEntity.ok("Hostel room deleted");
        }
        return ResponseEntity.notFound().build();
    }
}