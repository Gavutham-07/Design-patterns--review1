package com.smarthome.context.engine;

public interface SensorObserver {
    void onSensorEvent(String sensorType, Object value);
}
