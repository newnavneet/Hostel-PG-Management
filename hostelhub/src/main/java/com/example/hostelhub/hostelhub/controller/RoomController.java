package com.example.hostelhub.hostelhub.controller;

import com.example.hostelhub.hostelhub.model.Room;
import com.example.hostelhub.hostelhub.service.RoomService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/rooms")
@CrossOrigin
public class RoomController {
    private final RoomService roomService;

    public RoomController(RoomService roomService) {
        this.roomService = roomService;
    }

    // Create room and attach to a PG -> /api/rooms?pgId=1
    @PostMapping
    public ResponseEntity<Room> addRoom(@RequestBody Room room,
                                        @RequestParam(required = false) Long pgId) {
        Room saved;
        if (pgId != null) {
            saved = roomService.saveRoomWithPg(room, pgId);
        } else {
            saved = roomService.saveRoom(room);
        }
        return ResponseEntity.status(201).body(saved);
    }

    // Get all rooms
    @GetMapping
    public ResponseEntity<List<Room>> getAllRooms() {
        return ResponseEntity.ok(roomService.getAllRooms());
    }

    // Get single room by id
    @GetMapping("/{id}")
    public ResponseEntity<Room> getRoomById(@PathVariable Long id) {
        Room room = roomService.getRoomById(id);
        return ResponseEntity.ok(room);
    }

    // Update room
    @PutMapping("/{id}")
    public ResponseEntity<Room> updateRoom(@PathVariable Long id, @RequestBody Room room) {
        Room updated = roomService.updateRoom(id, room);
        return ResponseEntity.ok(updated);
    }

    // Delete room
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteRoom(@PathVariable Long id) {
        roomService.deleteRoom(id);
        return ResponseEntity.ok().body("Room deleted");
    }
}
