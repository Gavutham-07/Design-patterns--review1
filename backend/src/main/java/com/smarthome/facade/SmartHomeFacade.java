package com.smarthome.facade;
import com.smarthome.context.engine.ContextEngine;
import com.smarthome.device.factory.DeviceFactory;
import com.smarthome.device.adapter.SmartDevice;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class SmartHomeFacade {
    @Autowired
    private ContextEngine contextEngine;

    public SmartDevice provisionDevice(String type, String id) {
        return DeviceFactory.createDevice(type, id);
    }

    public void triggerSensorEvent(String sensorType, Object value) {
        contextEngine.onSensorEvent(sensorType, value);
    }
}
