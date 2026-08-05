package com.smarthome.device.service;

import com.smarthome.device.entity.Device;
import com.smarthome.device.repository.DeviceRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class DeviceService {

    @Autowired
    private DeviceRepository deviceRepository;

    public List<Device> getAllDevices() {
        return deviceRepository.findAll();
    }

    public List<Device> getDevicesByRoom(String roomId) {
        return deviceRepository.findByRoomId(roomId);
    }

    public Device createDevice(Device device) {
        if(device.getStatus() == null) device.setStatus("OFF");
        return deviceRepository.save(device);
    }

    public Optional<Device> getDeviceById(String id) {
        return deviceRepository.findById(id);
    }

    public Device updateDeviceStatus(String id, String status) {
        Optional<Device> optDevice = deviceRepository.findById(id);
        if(optDevice.isPresent()) {
            Device device = optDevice.get();
            device.setStatus(status);
            return deviceRepository.save(device);
        }
        throw new RuntimeException("Device not found");
    }

    public void deleteDevice(String id) {
        deviceRepository.deleteById(id);
    }
}
