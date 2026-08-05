// Pattern: Factory Method (Creational)
// Purpose: Centralizes device creation, decoupling clients from concrete classes

package com.smarthome.device.factory;

import com.smarthome.device.SmartDevice;
import com.smarthome.device.LightDevice;
import com.smarthome.device.ThermostatDevice;
import org.springframework.stereotype.Component;

import java.util.HashMap;
import java.util.Map;
import java.util.UUID;
import java.util.function.BiFunction;

@Component
public class DeviceFactory {
    
    // Registry mapping device type strings to creation functions
    private final Map<String, BiFunction<String, String, SmartDevice>> deviceRegistry;
    
    public DeviceFactory() {
        this.deviceRegistry = new HashMap<>();
        // Register default device types
        registerDevice("LIGHT", LightDevice::new);
        registerDevice("THERMOSTAT", ThermostatDevice::new);
    }
    
    /**
     * Factory Method: Creates a device based on type without exposing 
     * concrete class instantiation to clients.
     */
    public SmartDevice createDevice(String type, String name, String roomId) {
        BiFunction<String, String, SmartDevice> constructor = deviceRegistry.get(type.toUpperCase());
        if (constructor == null) {
            throw new IllegalArgumentException("Unknown device type: " + type);
        }
        String deviceId = UUID.randomUUID().toString();
        SmartDevice device = constructor.apply(name, roomId);
        // Note: In full implementation, deviceId would be set via constructor or setter
        return device;
    }
    
    /**
     * Allows registration of new device types at runtime.
     * Supports Open/Closed Principle: extend without modifying.
     */
    public void registerDevice(String type, BiFunction<String, String, SmartDevice> constructor) {
        deviceRegistry.put(type.toUpperCase(), constructor);
    }
}
