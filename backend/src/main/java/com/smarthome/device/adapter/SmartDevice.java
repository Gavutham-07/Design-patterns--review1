package com.smarthome.device.adapter;

public interface SmartDevice {
    String getId();
    String getType();
    void turnOn();
    void turnOff();
    boolean isOn();
    String getStatus();
}
