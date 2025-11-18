package com.example.hostelhub.hostelhub.service;

import com.example.hostelhub.hostelhub.model.PG;
import com.example.hostelhub.hostelhub.model.Room;
import com.example.hostelhub.hostelhub.repository.PGRepository;
import com.example.hostelhub.hostelhub.repository.RoomRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class RoomService {
    private final RoomRepository roomRepository;
    private final PGRepository pgRepository;

    public RoomService(RoomRepository roomRepository, PGRepository pgRepository) {
        this.roomRepository = roomRepository;
        this.pgRepository = pgRepository;
    }

    public Room saveRoom(Room room) {
        return roomRepository.save(room);
    }

    public List<Room> getAllRooms() {
        return roomRepository.findAll();
    }

    public Room getRoomById(Long id) {
        return roomRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Room not found with id " + id));
    }

    public Room saveRoomWithPg(Room room, Long pgId) {
        PG pg = pgRepository.findById(pgId)
                .orElseThrow(() -> new RuntimeException("PG not found with id " + pgId));
        room.setPg(pg); // link room to PG
        return roomRepository.save(room); // save room
    }

    public Room updateRoom(Long id, Room roomDetails) {
        Room room = getRoomById(id);
        room.setRoomNumber(roomDetails.getRoomNumber());
        room.setType(roomDetails.getType());
        room.setRent(roomDetails.getRent());
        room.setOccupied(roomDetails.isOccupied());
        // if you want to change PG via update, add logic here (e.g., accept pgId)
        return roomRepository.save(room);
    }

    public void deleteRoom(Long id) {
        // optional: checks before delete (tenants/payment/complaints)
        roomRepository.deleteById(id);
    }
}
