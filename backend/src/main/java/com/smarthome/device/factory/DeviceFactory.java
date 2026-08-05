package com.smarthome.device.factory;
import com.smarthome.device.adapter.SmartDevice;
import com.smarthome.device.entity.Light;

public class DeviceFactory {
    public static SmartDevice createDevice(String type, String id) {
        if ("LIGHT".equalsIgnoreCase(type)) {
            return new Light(id);
        }
        throw new IllegalArgumentException("Unknown device type: " + type);
    }
}
