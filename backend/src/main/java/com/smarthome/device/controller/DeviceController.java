package com.smarthome.device.controller;

import com.smarthome.device.entity.Device;
import com.smarthome.device.service.DeviceService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/devices")
@CrossOrigin(origins = "*", maxAge = 3600)
public class DeviceController {

    @Autowired
    private DeviceService deviceService;

    @GetMapping
    public List<Device> getAllDevices() {
        return deviceService.getAllDevices();
    }
    
    @GetMapping("/room/{roomId}")
    public List<Device> getDevicesByRoom(@PathVariable String roomId) {
        return deviceService.getDevicesByRoom(roomId);
    }

    @PostMapping
    public Device createDevice(@RequestBody Device device) {
        return deviceService.createDevice(device);
    }

    @PutMapping("/{id}/state")
    public ResponseEntity<Device> updateDeviceState(@PathVariable String id, @RequestParam String status) {
        try {
            Device updated = deviceService.updateDeviceStatus(id, status);
            return ResponseEntity.ok(updated);
        } catch(RuntimeException ex) {
            return ResponseEntity.notFound().build();
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteDevice(@PathVariable String id) {
        deviceService.deleteDevice(id);
        return ResponseEntity.ok().build();
    }
}
